# App Hogar · versión instalable

Página que permite instalar App Hogar en la pantalla de inicio del celular o tablet, con ícono propio y sin barra del navegador. Se publica gratis con GitHub Pages. La app y los datos siguen en Google Apps Script; esta página solo la abre.

Dirección: https://jaimisticox.github.io/App_hogar/

## Contenido
| Archivo | Para qué sirve |
|---|---|
| `index.html` | Abre la app (enlace `/exec` en `APP_URL`), aviso para instalar, pantalla sin conexión |
| `manifest.webmanifest` | Nombre, colores e íconos de la app instalada |
| `sw.js` | Guarda esta página para mostrar «Sin conexión» si no hay internet |
| `icons/` | Íconos (192, 512, maskable, iPhone y favicon) |
| `.nojekyll` | Evita que GitHub procese los archivos |

## Publicar
Settings › Pages → Source: **Deploy from a branch** → Branch **main** / **(root)** → Save.

## Instalar
- **Android (Chrome):** abrir el enlace → «Instalar» en el aviso (o menú ⋮ › Instalar app).
- **iPhone/iPad (Safari):** abrir el enlace → Compartir (↑) › **Agregar a inicio**.

## Cómo abre la app
- **Android / computador:** dentro de la app instalada, a pantalla completa. Si en 15 s no carga (por ejemplo, falta iniciar sesión en Google), ofrece «Abrir App Hogar» directo.
- **iPhone/iPad:** abre la app directo (puede verse una barra pequeña de Google arriba). Es normal.
- Parámetros: `?modo=marco`, `?modo=directo`, `?reset=1`, `?app=<enlace>`.

## Requisitos en Apps Script
- `doGet` publica con `XFrameOptionsMode.ALLOWALL` (ya está).
- Index.html (v1.30+) envía el aviso `appHogar: 'listo'` a la página que la contiene.
