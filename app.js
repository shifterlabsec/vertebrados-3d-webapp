const asset = (path) => `./assets/images/${path}`;
const model = (name) => `./assets/models/${name}.glb`;

const modes = [
  { id: "exterior", label: "Exterior" },
  { id: "interna", label: "Interna" },
  { id: "adaptaciones", label: "Adaptaciones" },
  { id: "comparador", label: "Comparar" },
  { id: "reto", label: "Reto" },
];

const worlds = [
  {
    id: "fish",
    group: "Mundo 1",
    name: "Peces",
    subject: "Pez óseo",
    subtitle: "Branquias, aletas y flotabilidad en el agua.",
    model: model("pez"),
    icon: asset("brand/world-icon-fish.png"),
    badge: asset("gamification/badge-gills.png"),
    background: asset("backgrounds/fish-world-background.png"),
    card: asset("world_cards/fish-world-card.png"),
    anatomy: asset("anatomy/fish-anatomy-cutaway.png"),
    challengeImage: asset("challenges/fish-buoyancy-challenge.png"),
    challenge: {
      title: "Mantente a flote",
      label: "Vejiga natatoria",
      target: 58,
      low: "El pez pierde flotabilidad y tiende a hundirse.",
      high: "Demasiado gas lo hace subir por encima de la profundidad ideal.",
      success: "Flotabilidad estable: la vejiga natatoria mantiene al pez en su zona.",
    },
    idea: "Los peces respiran oxígeno disuelto en el agua y se mueven empujando el agua con sus aletas.",
    fact: "La columna vertebral interna protege nervios y ayuda a transmitir la fuerza del movimiento ondulante.",
    details: [
      {
        title: "Columna vertebral",
        image: asset("detail_tiles/fish/internal-skeleton.png"),
        summary: "Un eje óseo flexible sostiene el cuerpo y coordina el nado.",
        facts: { Función: "Soporte y movimiento", Visible: "En vista interna", Clave: "Todos los vertebrados la comparten" },
        pos: [41, 49],
      },
      {
        title: "Branquias",
        image: asset("detail_tiles/fish/gill-oxygen-exchange.png"),
        summary: "Extraen oxígeno del agua cuando esta pasa sobre láminas muy irrigadas.",
        facts: { Función: "Intercambio gaseoso", Medio: "Agua", Reto: "Oxígeno disuelto" },
        pos: [30, 56],
      },
      {
        title: "Aleta caudal",
        image: asset("detail_tiles/fish/caudal-fin-propulsion.png"),
        summary: "Empuja el agua hacia atrás para producir avance y cambios de dirección.",
        facts: { Función: "Propulsión", Movimiento: "Ondulación", Comparador: "Ala de ave" },
        pos: [72, 52],
      },
      {
        title: "Vejiga natatoria",
        image: asset("detail_tiles/fish/swim-bladder-buoyancy.png"),
        summary: "Ajusta el volumen de gas para subir, bajar o mantenerse estable.",
        facts: { Función: "Flotabilidad", Control: "Volumen de gas", Reto: "Profundidad" },
        pos: [56, 41],
      },
    ],
  },
  {
    id: "amphibian",
    group: "Mundo 2",
    name: "Anfibios",
    subject: "Rana",
    subtitle: "Una vida entre agua y tierra.",
    model: model("rana"),
    icon: asset("brand/world-icon-amphibian.png"),
    badge: asset("gamification/badge-metamorphosis.png"),
    background: asset("backgrounds/amphibian-world-background.png"),
    card: asset("world_cards/amphibian-world-card.png"),
    anatomy: asset("anatomy/amphibian-anatomy-metamorphosis.png"),
    challengeImage: asset("challenges/amphibian-breathing-challenge.png"),
    challenge: {
      title: "Sobrevive al cambio",
      label: "Humedad ambiental",
      target: 64,
      low: "La piel se seca y baja la respiración cutánea.",
      high: "El ambiente ayuda, pero el exceso limita la vida terrestre.",
      success: "Equilibrio logrado: la rana combina piel húmeda y pulmones.",
    },
    idea: "Los anfibios viven entre dos mundos: agua y tierra.",
    fact: "Durante la metamorfosis cambian su forma, respiración y manera de moverse.",
    details: [
      {
        title: "Piel húmeda",
        image: asset("detail_tiles/amphibian/moist-skin-respiration.png"),
        summary: "La piel permite intercambio de gases si se mantiene húmeda.",
        facts: { Función: "Respiración cutánea", Condición: "Humedad", Riesgo: "Desecación" },
        pos: [43, 47],
      },
      {
        title: "Pulmones simples",
        image: asset("detail_tiles/amphibian/lungs-cutaway.png"),
        summary: "Apoyan la respiración cuando el animal está en tierra.",
        facts: { Función: "Respirar aire", Medio: "Tierra", Comparador: "Pulmones de reptil" },
        pos: [55, 50],
      },
      {
        title: "Corazón de tres cavidades",
        image: asset("detail_tiles/amphibian/three-chamber-heart.png"),
        summary: "Distribuye sangre oxigenada y desoxigenada con cierta mezcla.",
        facts: { Cavidades: "Tres", Sistema: "Circulación doble incompleta", Evolución: "Transición" },
        pos: [51, 61],
      },
      {
        title: "Metamorfosis",
        image: asset("detail_tiles/amphibian/metamorphosis-sequence.png"),
        summary: "Del renacuajo acuático al adulto capaz de explorar tierra firme.",
        facts: { Etapas: "Renacuajo a adulto", Cambio: "Forma y órganos", Reto: "Adaptarse" },
        pos: [70, 40],
      },
    ],
  },
  {
    id: "reptile",
    group: "Mundo 3",
    name: "Reptiles",
    subject: "Lagarto",
    subtitle: "Escamas, pulmones desarrollados y huevo amniota.",
    model: model("lagarto"),
    icon: asset("brand/world-icon-reptile.png"),
    badge: asset("gamification/badge-amniotic-egg.png"),
    background: asset("backgrounds/reptile-world-background.png"),
    card: asset("world_cards/reptile-world-card.png"),
    anatomy: asset("anatomy/reptile-anatomy-amniotic-egg.png"),
    challengeImage: asset("challenges/reptile-temperature-challenge.png"),
    challenge: {
      title: "Activa al reptil",
      label: "Temperatura externa",
      target: 72,
      low: "Con poco calor, el reptil reduce su actividad.",
      high: "El exceso de calor puede obligarlo a buscar sombra.",
      success: "Temperatura óptima: el reptil puede moverse con energía.",
    },
    idea: "Los reptiles dependen del calor externo para regular su cuerpo.",
    fact: "El huevo amniota protege al embrión y permitió alejarse más del agua.",
    details: [
      {
        title: "Escamas secas",
        image: asset("detail_tiles/reptile/scale-skin-closeup.png"),
        summary: "Reducen la pérdida de agua y protegen el cuerpo.",
        facts: { Función: "Protección", Textura: "Seca", Medio: "Tierra" },
        pos: [42, 46],
      },
      {
        title: "Columna flexible",
        image: asset("detail_tiles/reptile/flexible-spine.png"),
        summary: "Permite desplazamientos ondulantes y posturas ágiles.",
        facts: { Función: "Movimiento", Rasgo: "Flexibilidad", Comparador: "Columna de pez" },
        pos: [58, 52],
      },
      {
        title: "Pulmones desarrollados",
        image: asset("detail_tiles/reptile/lungs-cutaway.png"),
        summary: "Respiran aire con pulmones más eficientes que los anfibios.",
        facts: { Función: "Respiración aérea", Ventaja: "Vida terrestre", Energía: "Actividad" },
        pos: [51, 58],
      },
      {
        title: "Huevo amniota",
        image: asset("detail_tiles/reptile/amniotic-egg-cutaway.png"),
        summary: "Capas protectoras rodean al embrión y conservan recursos.",
        facts: { Innovación: "Amnios", Protección: "Capas", Comparador: "Aves" },
        pos: [73, 39],
      },
    ],
  },
  {
    id: "bird",
    group: "Mundo 4",
    name: "Aves",
    subject: "Ave voladora",
    subtitle: "Huesos ligeros, sacos aéreos y alas eficientes.",
    model: model("ave"),
    icon: asset("brand/world-icon-bird.png"),
    badge: asset("gamification/badge-flight.png"),
    background: asset("backgrounds/bird-world-background.png"),
    card: asset("world_cards/bird-world-card.png"),
    anatomy: asset("anatomy/bird-anatomy-flight.png"),
    challengeImage: asset("challenges/bird-takeoff-challenge.png"),
    challenge: {
      title: "Despega",
      label: "Sustentación del ala",
      target: 67,
      low: "Falta sustentación: el vuelo pierde estabilidad.",
      high: "Demasiado ángulo genera resistencia y consume energía.",
      success: "Vuelo estable: alas y respiración trabajan juntas.",
    },
    idea: "Las aves son máquinas de volar extremadamente eficientes.",
    fact: "Los sacos aéreos ayudan a mover aire de forma continua a través de los pulmones.",
    details: [
      {
        title: "Huesos huecos",
        image: asset("detail_tiles/bird/hollow-bone.png"),
        summary: "Mantienen resistencia con menos masa para facilitar el vuelo.",
        facts: { Función: "Ligereza", Estructura: "Cavidades", Ventaja: "Vuelo" },
        pos: [53, 50],
      },
      {
        title: "Sacos aéreos",
        image: asset("detail_tiles/bird/air-sacs-lungs.png"),
        summary: "Aumentan la eficiencia respiratoria durante el esfuerzo.",
        facts: { Función: "Flujo de aire", Sistema: "Respiratorio", Energía: "Alta demanda" },
        pos: [55, 59],
      },
      {
        title: "Alas y plumas",
        image: asset("detail_tiles/bird/feathers-closeup.png"),
        summary: "La forma del ala produce sustentación y las plumas controlan el aire.",
        facts: { Función: "Sustentación", Material: "Plumas", Reto: "Despegue" },
        pos: [40, 38],
      },
      {
        title: "Corazón de cuatro cavidades",
        image: asset("detail_tiles/bird/four-chamber-heart.png"),
        summary: "Separa la sangre oxigenada para sostener actividad intensa.",
        facts: { Cavidades: "Cuatro", Ventaja: "Oxígeno eficiente", Comparador: "Mamíferos" },
        pos: [49, 62],
      },
    ],
  },
  {
    id: "mammal",
    group: "Mundo 5",
    name: "Mamíferos",
    subject: "Mamífero",
    subtitle: "Pelo, diafragma, cerebro desarrollado y cuidado de crías.",
    model: model("mamifero"),
    icon: asset("brand/world-icon-mammal.png"),
    badge: asset("gamification/badge-mammal-warmth.png"),
    background: asset("backgrounds/mammal-world-background.png"),
    card: asset("world_cards/mammal-world-card.png"),
    anatomy: asset("anatomy/mammal-anatomy-thermoregulation.png"),
    challengeImage: asset("challenges/mammal-temperature-challenge.png"),
    challenge: {
      title: "Mantén la temperatura",
      label: "Aislamiento térmico",
      target: 61,
      low: "Pierde calor y necesita gastar más energía.",
      high: "Con demasiado aislamiento puede sobrecalentarse.",
      success: "Temperatura estable: pelo, metabolismo y conducta se equilibran.",
    },
    idea: "Los mamíferos regulan su temperatura y cuidan a sus crías.",
    fact: "El diafragma mejora la ventilación pulmonar y ayuda a sostener un metabolismo activo.",
    details: [
      {
        title: "Pelo aislante",
        image: asset("detail_tiles/mammal/fur-insulation-closeup.png"),
        summary: "Atrapa aire cerca de la piel y reduce la pérdida de calor.",
        facts: { Función: "Aislamiento", Control: "Temperatura", Reto: "Climas" },
        pos: [45, 43],
      },
      {
        title: "Diafragma",
        image: asset("detail_tiles/mammal/lungs-diaphragm.png"),
        summary: "Músculo que permite una respiración potente y rítmica.",
        facts: { Función: "Ventilación", Sistema: "Respiratorio", Comparador: "Aves" },
        pos: [54, 58],
      },
      {
        title: "Cerebro desarrollado",
        image: asset("detail_tiles/mammal/brain-comparison.png"),
        summary: "Favorece aprendizaje, memoria, conducta social y adaptación.",
        facts: { Función: "Procesamiento", Conducta: "Aprendizaje", Ventaja: "Flexibilidad" },
        pos: [40, 32],
      },
      {
        title: "Cuidado de crías",
        image: asset("detail_tiles/mammal/parent-young-nutrition.png"),
        summary: "La nutrición y protección parental aumentan la supervivencia.",
        facts: { Rasgo: "Glándulas mamarias", Enfoque: "Biológico", Resultado: "Cuidado" },
        pos: [67, 68],
      },
    ],
  },
];

const comparisons = [
  ["fish", "amphibian", "Respiración: branquias en agua frente a piel húmeda y pulmones simples."],
  ["reptile", "bird", "Huevo amniota: protección terrestre que las aves heredan y especializan."],
  ["bird", "mammal", "Temperatura corporal: dos rutas eficientes para mantener actividad constante."],
  ["fish", "mammal", "Todos conservan una columna vertebral, aunque viven y se mueven de formas muy distintas."],
];

const state = {
  worldId: "fish",
  detailIndex: 0,
  mode: "exterior",
  comparisonIndex: 0,
  completed: new Set(JSON.parse(localStorage.getItem("vertebrados-progress") || "[]")),
};

const $ = (selector) => document.querySelector(selector);

function currentWorld() {
  return worlds.find((world) => world.id === state.worldId);
}

function renderWorldList() {
  $("#world-list").innerHTML = worlds
    .map(
      (world) => `
        <button class="world-button ${world.id === state.worldId ? "active" : ""}" type="button" data-world="${world.id}">
          <img src="${world.icon}" alt="" />
          <span>
            <strong>${world.name}</strong>
            <span>${world.subtitle}</span>
          </span>
        </button>
      `,
    )
    .join("");
}

function renderModes() {
  $("#mode-switch").innerHTML = modes
    .map(
      (mode) => `
        <button class="${mode.id === state.mode ? "active" : ""}" type="button" role="tab" data-mode="${mode.id}">
          ${mode.label}
        </button>
      `,
    )
    .join("");
}

function renderViewer() {
  const world = currentWorld();
  const viewer = $("#model-viewer");
  $("#viewer-bg").style.backgroundImage = `url("${world.background}")`;
  $("#world-label").textContent = world.group;
  $("#world-title").textContent = `${world.name}: ${world.subject}`;
  $("#world-subtitle").textContent = world.subtitle;
  $("#download-model").href = world.model;
  $("#download-model").download = `${world.id}-vertebrado.glb`;
  viewer.src = world.model;
  viewer.poster = world.anatomy;
  viewer.alt = `Modelo 3D de ${world.subject}`;
  $("#internal-overlay-img").src = world.anatomy;
  $("#internal-overlay-img").alt = `Vista interna de ${world.name}`;
  $("#internal-overlay-title").textContent = world.subject;
  $("#internal-overlay").hidden = state.mode !== "interna";
  renderHotspots();
  renderViewerStatus("Modelo 3D listo: arrastra para rotar, pellizca o usa scroll para acercar.");
}

function renderHotspots() {
  const world = currentWorld();
  $("#hotspots").innerHTML = world.details
    .map((detail, index) => {
      const [left, top] = detail.pos;
      return `<button class="hotspot ${index === state.detailIndex ? "active" : ""}" style="left:${left}%;top:${top}%;" type="button" data-detail="${index}" aria-label="${detail.title}">${index + 1}</button>`;
    })
    .join("");
}

function renderDetails() {
  const world = currentWorld();
  const detail = world.details[state.detailIndex];
  $("#detail-gallery-title").textContent = `${world.name}: rasgos clave`;
  $("#detail-title").textContent = detail.title;
  $("#detail-image").src = detail.image;
  $("#detail-image").alt = detail.title;
  $("#detail-summary").textContent = detail.summary;
  $("#idea-copy").textContent = world.idea;
  $("#fun-fact").textContent = world.fact;
  $("#detail-facts").innerHTML = Object.entries(detail.facts)
    .map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`)
    .join("");
  $("#detail-tiles").innerHTML = world.details
    .map(
      (item, index) => `
        <button class="tile-button ${index === state.detailIndex ? "active" : ""}" type="button" data-detail="${index}">
          <img src="${item.image}" alt="" />
          <strong>${item.title}</strong>
        </button>
      `,
    )
    .join("");
}

function renderChallenge() {
  const world = currentWorld();
  const slider = $("#challenge-slider");
  $("#challenge-title").textContent = world.challenge.title;
  $("#challenge-label").textContent = world.challenge.label;
  $("#challenge-image").src = world.challengeImage;
  $("#challenge-image").alt = world.challenge.title;
  slider.value = world.challenge.target;
  updateChallengeFeedback();
}

function updateChallengeFeedback() {
  const world = currentWorld();
  const value = Number($("#challenge-slider").value);
  const distance = Math.abs(value - world.challenge.target);
  $("#challenge-value").textContent = value;
  if (distance <= 8) {
    $("#challenge-feedback").textContent = world.challenge.success;
    return;
  }
  $("#challenge-feedback").textContent = value < world.challenge.target ? world.challenge.low : world.challenge.high;
}

function renderBadges() {
  $("#badge-row").innerHTML = worlds
    .map(
      (world) => `
        <img class="${state.completed.has(world.id) ? "unlocked" : ""}" src="${world.badge}" alt="Insignia ${world.name}" title="${world.name}" />
      `,
    )
    .join("");
  const percent = Math.round((state.completed.size / worlds.length) * 100);
  $("#progress-percent").textContent = `${percent}%`;
  $("#progress-fill").style.width = `${percent}%`;
  $("#progress-note").textContent =
    percent === 100 ? "Pack completado: ya puedes comparar todos los vertebrados." : `${state.completed.size} de ${worlds.length} mundos registrados.`;
}

function renderComparator() {
  const [leftId, rightId, copy] = comparisons[state.comparisonIndex];
  const left = worlds.find((world) => world.id === leftId);
  const right = worlds.find((world) => world.id === rightId);
  $("#compare-a").innerHTML = compareMarkup(left);
  $("#compare-b").innerHTML = compareMarkup(right);
  $("#compare-copy").textContent = copy;
}

function compareMarkup(world) {
  return `
    <img src="${world.icon}" alt="" />
    <span>
      <strong>${world.name}</strong>
      <span>${world.subject}</span>
    </span>
  `;
}

function renderViewerStatus(message) {
  $("#viewer-status").textContent = message;
}

function renderAll() {
  renderWorldList();
  renderModes();
  renderViewer();
  renderDetails();
  renderChallenge();
  renderBadges();
  renderComparator();
}

function setWorld(worldId) {
  state.worldId = worldId;
  state.detailIndex = 0;
  state.mode = "exterior";
  renderAll();
}

function setMode(mode) {
  state.mode = mode;
  renderModes();
  $("#internal-overlay").hidden = mode !== "interna";
  if (mode === "adaptaciones") $("#details-strip").scrollIntoView({ block: "nearest" });
  if (mode === "comparador") $(".comparator-panel").scrollIntoView({ block: "nearest" });
  if (mode === "reto") $("#challenge-panel").scrollIntoView({ block: "nearest" });
}

async function captureViewer() {
  const viewer = $("#model-viewer");
  try {
    const dataUrl = await viewer.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${state.worldId}-captura-3d.png`;
    link.click();
    renderViewerStatus("Captura creada desde el visor 3D.");
  } catch {
    renderViewerStatus("No se pudo capturar todavía. Espera a que el modelo termine de cargar.");
  }
}

function wireEvents() {
  document.body.addEventListener("click", (event) => {
    const worldButton = event.target.closest("[data-world]");
    if (worldButton) setWorld(worldButton.dataset.world);

    const modeButton = event.target.closest("[data-mode]");
    if (modeButton) setMode(modeButton.dataset.mode);

    const detailButton = event.target.closest("[data-detail]");
    if (detailButton) {
      state.detailIndex = Number(detailButton.dataset.detail);
      renderDetails();
      renderHotspots();
    }

    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action === "rotate") {
      const viewer = $("#model-viewer");
      viewer.toggleAttribute("auto-rotate");
      renderViewerStatus(viewer.hasAttribute("auto-rotate") ? "Rotación automática activada." : "Rotación automática pausada.");
    }
    if (action === "focus") {
      state.mode = "interna";
      renderModes();
      $("#internal-overlay").hidden = false;
      renderViewerStatus("Modo aislado: observa el modelo junto a su vista interna.");
    }
    if (action === "layers") setMode("adaptaciones");
    if (action === "reset") {
      $("#model-viewer").resetTurntableRotation?.();
      $("#model-viewer").cameraOrbit = "45deg 65deg auto";
      renderViewerStatus("Vista restablecida.");
    }
    if (action === "screenshot") captureViewer();
  });

  $("#challenge-slider").addEventListener("input", updateChallengeFeedback);

  $("#complete-challenge").addEventListener("click", () => {
    state.completed.add(state.worldId);
    localStorage.setItem("vertebrados-progress", JSON.stringify([...state.completed]));
    renderBadges();
    renderViewerStatus(`Avance registrado para ${currentWorld().name}.`);
  });

  $("#compare-next").addEventListener("click", () => {
    state.comparisonIndex = (state.comparisonIndex + 1) % comparisons.length;
    renderComparator();
  });

  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({ block: "nearest" });
    });
  });

  const viewer = $("#model-viewer");
  viewer.addEventListener("load", () => renderViewerStatus("Modelo 3D cargado. Puedes rotarlo y acercarlo."));
  viewer.addEventListener("error", () => renderViewerStatus("No se pudo cargar el GLB. Revisa que el archivo exista en assets/models."));
}

wireEvents();
renderAll();
