# Vertebrados en 3D

Web app educativa e interactiva para explorar peces, anfibios, reptiles, aves y mamiferos con modelos 3D, vistas anatomicas, comparador, mini-retos y coleccionables.

## Ejecutar

```bash
npm start
```

Luego abre:

```text
http://127.0.0.1:4173
```

Tambien puedes servir esta carpeta con cualquier servidor estatico.

## Estructura

- `index.html`: interfaz principal.
- `styles.css`: sistema visual moderno y colorido.
- `app.js`: datos educativos e interacciones.
- `assets/images`: imagenes PNG generadas con GPT Image 2.
- `assets/models`: modelos GLB de pez, rana, lagarto, ave y mamifero.
- `vendor/model-viewer.min.js`: visor 3D local.

## Notas

Los textos educativos estan en `app.js`, organizados por mundo. Para reemplazar un modelo, usa el mismo nombre de archivo dentro de `assets/models`.
