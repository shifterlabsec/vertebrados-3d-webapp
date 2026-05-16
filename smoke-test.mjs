import { readFile } from "node:fs/promises";
import path from "node:path";

const root = new URL("./", import.meta.url);
const baseUrl = "http://localhost:4173";

const html = await readFile(new URL("index.html", root), "utf8");
const js = await readFile(new URL("app.js", root), "utf8");

const paths = new Set();
for (const text of [html, js]) {
  for (const match of text.matchAll(/\.\/(assets|vendor)\/[^"')\s]+/g)) {
    if (!match[0].includes("${")) paths.add(match[0].replace(/^\.\//, "/"));
  }
}

for (const match of js.matchAll(/asset\("([^"]+)"\)/g)) {
  paths.add(`/assets/images/${match[1]}`);
}

for (const match of js.matchAll(/model\("([^"]+)"\)/g)) {
  paths.add(`/assets/models/${match[1]}.glb`);
}

const expectedModels = [
  "/assets/models/pez.glb",
  "/assets/models/rana.glb",
  "/assets/models/lagarto.glb",
  "/assets/models/ave.glb",
  "/assets/models/mamifero.glb",
];
expectedModels.forEach((item) => paths.add(item));

let failures = 0;
for (const item of [...paths].sort()) {
  const url = `${baseUrl}${item}`;
  const response = await fetch(url, { method: "HEAD" });
  if (!response.ok) {
    console.error(`FAIL ${response.status} ${item}`);
    failures += 1;
  }
}

const summary = {
  checked: paths.size,
  failures,
  models: expectedModels.length,
};

console.log(JSON.stringify(summary, null, 2));
process.exitCode = failures ? 1 : 0;
