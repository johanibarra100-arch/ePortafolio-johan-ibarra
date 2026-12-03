# Johan Ibarra — ePortfolio

Sitio estático (HTML + CSS + JS, sin dependencias ni build) con estética SIG / percepción remota:
curvas de nivel animadas (marching squares sobre un campo de ruido), retícula, franja satelital en falso color,
menú inspirado en PES 2009/2011, y controles tipo ArcGIS Online (zoom, capas, mapa base, coordenadas y barra de escala).

Tipografías autoalojadas: **Montserrat** (principal) y **Bebas Neue** (contraste). Licencias OFL en `fonts/`.

## Ver en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Editar contenido

Todo el contenido vive en [`js/data.js`](js/data.js) (textos en `{ en, es }`). Para agregar un proyecto o una charla
basta con añadir un objeto a `projects` o `talks`; el sitio se renderiza solo. Si un proyecto no tiene `link`, no muestra botón.

## Publicar en GitHub Pages

Settings → Pages → *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

## Estructura

```
index.html
css/styles.css      diseño, paletas del mapa base, transiciones
js/terrain.js       motor de curvas de nivel (canvas 2D)
js/data.js          contenido bilingüe
js/app.js           rutas (#/profile, #/projects, #/talks, #/contact), menú, i18n, controles
fonts/              Montserrat + Bebas Neue (woff2)
assets/favicon.svg
```

## Accesibilidad

Menú navegable con ↑ ↓ / Enter / Esc, enlaces reales por sección, `prefers-reduced-motion` desactiva la animación,
y las pantallas inactivas quedan `inert`.
