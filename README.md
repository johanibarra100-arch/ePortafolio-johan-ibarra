# Johan Ibarra — ePortfolio

Sitio estático (HTML + CSS + JS, sin dependencias ni build) con estética SIG / percepción remota:
curvas de nivel animadas (marching squares sobre un campo de ruido), retícula, franja satelital en falso color,
menú inspirado en PES 2009/2011, y controles tipo ArcGIS Online (zoom, capas, mapa base, coordenadas y barra de escala).

Tipografías autoalojadas: **Montserrat** (principal), **Bebas Neue** (contraste) e Montserrat 500 pequeña en minúsculas para las anotaciones (variable `--aux` en `css/styles.css`, se cambia en una línea). Licencias OFL en `fonts/`.

## Ver en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Editar contenido

Todo el contenido vive en [`js/data.js`](js/data.js) (textos en `{ en, es }`): perfil, trayectoria (experiencia / formación / liderazgo), objetivo profesional, mapa de habilidades, proyectos y charlas. Para agregar un proyecto o una charla basta con añadir un objeto a `projects` o `talks`; el sitio se renderiza solo. Si un proyecto no tiene `link` o `embed`, no muestra el botón. Para ofrecer tu CV en PDF, guarda el archivo en `assets/` y pon su ruta en `cvFile`.

## Fotos

- **Retrato:** guarda tu foto como `assets/johan.jpg` (recomendado vertical 4:5, ~1000×1250 px). Si no existe, se muestra un recuadro de curvas de nivel con tus iniciales.
- **Charlas:** una foto por evento en `assets/talks/<id>.jpg` (4:3). Los ids están en `js/data.js`:
  `xix-congreso-geologia`, `planeta-esri-barranquilla`, `xvi-semana-tecnica`, `planeta-esri-bogota`, `cue-esri-colombia`, `eage-get-2024`, `energetic-transition-week`.
  También puedes poner `photo: 'ruta.jpg'` en la charla. Sin foto, se muestra un mosaico de curvas de nivel.

## Formulario de contacto

Usa [FormSubmit](https://formsubmit.co) (sin cuenta, sin backend). La **primera vez** que alguien envíe un mensaje, FormSubmit te manda un correo de activación a la dirección configurada en `formEndpoint` (`js/data.js`); confírmalo y desde ahí los mensajes llegan a tu bandeja. Si el envío falla, el formulario muestra tu correo como alternativa.

## Embeds en proyectos

Un proyecto con `embed: { url, title }` en `js/data.js` muestra el botón **Launch live** y abre la app en una ventana modal (con botón "Open in new tab"). Hoy apuntan a apps alojadas en `geoapps.esri.co` (story map del hidrógeno blanco y widget de IA) y a un dashboard de `uecinvestigacion.maps.arcgis.com` (Delfos); si esas URLs dejan de estar disponibles, actualiza el `url`.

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

## Paneles de detalle (Profile)
Los ítems de la trayectoria con `detail` abren un panel (`D.details` en `js/data.js`): Esri Academy (lista de cursos), SINERGIA y Representante estudiantil (línea de tiempo). Para añadir fotos, ponlas en `assets/sinergia/` y agrega `photo: 'assets/sinergia/x.jpg'` a un hito de `timeline`, o entradas a `gallery`.

## Galería de mapas
Sube las imágenes a `assets/maps/<id>.jpg` (ids en `maps` de `js/data.js`) o define `src`. Sin imagen se muestra un mosaico de curvas de nivel. Agrega o quita mapas editando esa lista.

## Idiomas (EN / ES / DE)
El alemán vive en `js/de.js`: `DE` mapea cada texto en inglés de `js/data.js` a su traducción, y `DE_UI` trae la interfaz. Si añades un texto nuevo en `data.js`, agrega su traducción en `DE` (si falta, se muestra el inglés).

## Logos de instituciones
Guarda los logos en `assets/logos/` como `.svg` (o `.png`) con estos nombres: `esri`, `uniandes`, `happyrobot`, `salzburg`, `toronto`, `esap`, `eage`, `aapg`, `bogota`. Aparecen junto a cada experiencia/estudio/reconocimiento cuya institución coincide (ver `LOGOS` en `js/app.js`); si no hay archivo local, se usa la URL externa del portafolio viejo (`LOGO_URL` en `js/app.js`; Salzburg no tiene URL, súbelo como archivo). Orden: `.svg` → `.png` → URL remota → nada. Las URLs de Google (gstatic) pueden caducar; guardar copias locales es lo más estable.
