/* ------------------------------------------------------------------
   app.js — routing, i18n, rendering, map-style chrome
------------------------------------------------------------------- */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  var body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- UI dictionary ---------- */
  var UI = {
    en: {
      m_profile: 'Profile', m_projects: 'Projects', m_talks: 'Talks', m_maps: 'Map gallery', m_maps_s: 'Maps', m_contact: 'Contact',
      h_profile: 'Who I am, what I work with', h_projects: 'Remote sensing, seismology, GIS & outreach', h_maps: 'Maps and visualizations — ↑ ↓ to browse', h_talks: 'Posters, talks and workshops — tap one to open it', h_contact: 'Say hello',
      k_nav: 'Navigate', k_ok: 'Select', k_back: 'Back',
      layers: 'Layers', l_contours: 'Contour lines', l_grid: 'Graticule', l_swath: 'Satellite swath', basemap: 'Basemap',
      p_topo: 'Topographic', p_thermal: 'Thermal', p_night: 'Night', p_paper: 'Paper (light)',
      toolkit: 'Toolkit', all: 'All', more: 'Read more', less: 'Show less',
      s_projects: 'Projects', s_talks: 'Events', s_lead: 'SINERGIA presidency', s_lead_v: '2023–24',
      c_big1: 'Let’s', c_big2: 'connect',
      c_lead: 'I’m always open to discussing new projects, collaborations, and research opportunities in GIS, AI, and Geosciences.',
      poster: 'Poster', talk: 'Talk', workshop: 'Workshop', open: 'View post',
      skip: 'Skip to content',
      launch: 'Launch live', by: 'Authors:', ctx: 'Context:', refl: 'Reflection:', live: 'live demo', open_tab: 'Open in new tab', loading: 'Loading… if nothing appears, open it in a new tab.',
      sec_path: 'Path', d_more: 'See details', sig_jump: 'Course maps', sig_open: 'Enlarge', sig_prev: 'Previous map', sig_next: 'Next map', d_cert: 'opens certificate on Coursera', shelf_hint: '← → browse · ↑ ↓ change category · Enter launch', d_certs: 'Certificates', d_certs_hint: '· click one to open the PDF', d_verify: 'Verify on Credly', d_miles: 'Milestones', d_path: 'Study path', d_events: 'Events held', m_open: 'Open the project', m_enlarge: 'Enlarge', d_courses: 'courses', sec_honours: 'Honours & awards', sec_reflect: 'My motivation', sec_funding: 'Funding, partners & credits', fund_short: 'Co-funded by the European Union · Erasmus Mundus CDE', g_short: 'Short-term goal', g_long: 'Long-term goal', f_partners: 'Consortium partners', cv_links: 'Full CV', path_exp: 'Experience', path_edu: 'Education', path_lead: 'Leadership',
      sec_target: 'Career target', keywords: 'Keywords', sec_skills: 'Skills map',
      sk_know: 'Knowledge', sk_tech: 'Technical skills', sk_trans: 'Transversal skills', cv_dl: 'Download CV',
      f_title: 'Send me a message', f_name: 'Name', f_email: 'Email', f_msg: 'Message', f_send: 'Send message', f_sending: 'Sending…',
      f_ok: 'Message sent — thank you! I’ll reply soon.', f_err: 'Couldn’t send it from here. You can write to me directly at ',
      portrait_alt: 'Portrait of Johan Ibarra', talk_photo: 'Photo from '
    },
    es: {
      m_profile: 'Perfil', m_projects: 'Proyectos', m_talks: 'Charlas', m_maps: 'Galería de mapas', m_maps_s: 'Mapas', m_contact: 'Contacto',
      h_profile: 'Quién soy y con qué trabajo', h_projects: 'Percepción remota, sismología, SIG y divulgación', h_maps: 'Mapas y visualizaciones — ↑ ↓ para explorar', h_talks: 'Pósters, charlas y talleres — toca una para abrirla', h_contact: 'Escríbeme',
      k_nav: 'Navegar', k_ok: 'Seleccionar', k_back: 'Volver',
      layers: 'Capas', l_contours: 'Curvas de nivel', l_grid: 'Retícula', l_swath: 'Franja satelital', basemap: 'Mapa base',
      p_topo: 'Topográfico', p_thermal: 'Térmico', p_night: 'Nocturno', p_paper: 'Papel (claro)',
      toolkit: 'Herramientas', all: 'Todos', more: 'Leer más', less: 'Ver menos',
      s_projects: 'Proyectos', s_talks: 'Eventos', s_lead: 'Presidencia SINERGIA', s_lead_v: '2023–24',
      c_big1: 'Conectemos', c_big2: '',
      c_lead: 'Siempre estoy abierto a conversar sobre nuevos proyectos, colaboraciones y oportunidades de investigación en SIG, IA y Geociencias.',
      poster: 'Póster', talk: 'Charla', workshop: 'Taller', open: 'Ver publicación',
      skip: 'Ir al contenido',
      launch: 'Ver en vivo', by: 'Autores:', ctx: 'Contexto:', refl: 'Reflexión:', live: 'demo en vivo', open_tab: 'Abrir en pestaña nueva', loading: 'Cargando… si no aparece nada, ábrelo en una pestaña nueva.',
      sec_path: 'Trayectoria', d_more: 'Ver detalle', sig_jump: 'Mapas de cursos', sig_open: 'Ampliar', sig_prev: 'Mapa anterior', sig_next: 'Mapa siguiente', d_cert: 'abre el certificado en Coursera', shelf_hint: '← → explorar · ↑ ↓ cambiar categoría · Enter abrir', d_certs: 'Certificados', d_certs_hint: '· haz clic para abrir el PDF', d_verify: 'Verificar en Credly', d_miles: 'Hitos', d_path: 'Ruta de estudio', d_events: 'Eventos realizados', m_open: 'Abrir el proyecto', m_enlarge: 'Ampliar', d_courses: 'cursos', sec_honours: 'Reconocimientos', sec_reflect: 'Mi motivación', sec_funding: 'Financiación, socios y créditos', fund_short: 'Cofinanciado por la Unión Europea · Erasmus Mundus CDE', g_short: 'Meta a corto plazo', g_long: 'Meta a largo plazo', f_partners: 'Socios del consorcio', cv_links: 'CV completo', path_exp: 'Experiencia', path_edu: 'Formación', path_lead: 'Liderazgo',
      sec_target: 'Objetivo profesional', keywords: 'Palabras clave', sec_skills: 'Mapa de habilidades',
      sk_know: 'Conocimientos', sk_tech: 'Habilidades técnicas', sk_trans: 'Habilidades transversales', cv_dl: 'Descargar CV',
      f_title: 'Envíame un mensaje', f_name: 'Nombre', f_email: 'Correo', f_msg: 'Mensaje', f_send: 'Enviar mensaje', f_sending: 'Enviando…',
      f_ok: '¡Mensaje enviado, gracias! Te respondo pronto.', f_err: 'No pude enviarlo desde aquí. Puedes escribirme directamente a ',
      portrait_alt: 'Retrato de Johan Ibarra', talk_photo: 'Foto de '
    }
  };

  /* German: UI strings + a `de` field added to every {en, es} item from the DE map (js/de.js) */
  UI.de = window.DE_UI;
  (function addGerman(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.en === 'string') { o.de = (window.DE && window.DE[o.en]) || o.en; return; }
    if (Array.isArray(o.en)) { o.de = o.en.map(function (s) { return (window.DE && window.DE[s]) || s; }); return; }
    Object.keys(o).forEach(function (k) { addGerman(o[k]); });
  })(window.PORTFOLIO);

  var lang = (function () {
    try { var s = localStorage.getItem('lang'); if (s === 'en' || s === 'es' || s === 'de') return s; } catch (e) {}
    var n = (navigator.language || 'en').slice(0, 2);
    return n === 'es' ? 'es' : (n === 'de' ? 'de' : 'en');
  })();
  var T = function (k) { return UI[lang][k] || k; };
  var L = function (o) { return typeof o === 'string' ? o : (o ? (o[lang] || o.en || '') : ''); };

  var ROUTES = ['profile', 'projects', 'maps', 'talks', 'contact'];
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var palName = function () { return body.getAttribute('data-palette'); };

  /* ---------- terrain ---------- */
  var terrain = Terrain.init(document.getElementById('terrain'), { seed: 21, palette: 'night' });
  var thumbs = [];      // card thumbnails (rebuilt on re-render)
  /* load assets/<base>.<ext> trying the usual image extensions (jpg, png, jpeg, webp, upper-case variants) */
  function loadAny(img, base, onFail) {
    var exts = ['jpg', 'png', 'jpeg', 'webp', 'JPG', 'PNG', 'JPEG'], k = 0;
    img.onerror = function () { if (k < exts.length) img.src = base + '.' + exts[k++]; else { img.onerror = null; if (onFail) onFail(); } };
    img.onerror();
  }
  var portraitAlt = function () {};
  var persist = [];     // portrait / talk-photo fallbacks (kept)

  /* ---------- rendering ---------- */
  var skillTab = 'know';
  var currentFilter = 'all';

  function renderStatic() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = T(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang;
    $('.skip').textContent = T('skip');
    portraitAlt();

    $('#tagline').innerHTML = D.tagline[lang].map(esc).join('<span class="sep" aria-hidden="true"></span>');

    $('#about').innerHTML = D.about[lang].map(function (p, i) { return '<p' + (i === 0 ? ' class="lead"' : '') + '>' + esc(p) + '</p>'; }).join('');
    $('#hero-actions').innerHTML = D.cvFile ? '<a class="btn" href="' + esc(D.cvFile) + '" download><span>' + esc(T('cv_dl')) + '</span>' + ARROW + '</a>' : '';
    (function () {
      var s = D.dossier, seg = function (n, max) { var h = ''; for (var i = 1; i <= max; i++) h += '<i' + (i <= n ? ' class="on"' : '') + '></i>'; return h; };
      $('#dossier').innerHTML =
        '<article class="snap-card snap-nat"><span class="snap-k">' + esc(L(s.nat.k)) + '</span>' +
          '<div class="flag" role="img" aria-label="' + esc(L(s.nat.v)) + '"><i></i><i></i><i></i></div>' +
          '<strong class="snap-big">' + esc(L(s.nat.v)) + '</strong><span class="snap-coord">' + esc(s.nat.c) + '</span></article>' +
        '<article class="snap-card snap-lang"><span class="snap-k">' + esc(L(s.lang.k)) + '</span>' +
          s.lang.items.map(function (it) { return '<div class="lg-row"><b>' + esc(L(it.n)) + '</b><span class="lg-bar">' + seg(it.lv, 6) + '</span><em>' + esc(L(it.tag)) + '</em></div>'; }).join('') +
          '<div class="lg-scale">' + s.lang.levels.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></article>' +
        '<article class="snap-card snap-aim"><span class="snap-k">' + esc(L(s.aim.k)) + '</span>' +
          '<svg class="tgt" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="16"/><path d="M50 2v26M50 72v26M2 50h26M72 50h26"/><circle class="dot" cx="50" cy="50" r="4"/></svg>' +
          '<strong class="snap-big">' + esc(L(s.aim.v)) + '</strong>' +
          '<ul class="snap-tags">' + s.aim.sub.map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') + '</ul></article>';
    })();

    // path (CV merged into profile)
    var cols = [['path_exp', 'experience'], ['path_edu', 'education'], ['path_lead', 'leadership']];
    $('#path').innerHTML = cols.map(function (c) {
      return '<div class="path-col"><h4>' + esc(T(c[0])) + '</h4><ol>' + D.path[c[1]].map(function (it) {
        var txt = L(it.text);
        return '<li class="path-item">' + logoFor(it.org) + '<span class="when">' + esc(L(it.when)) + '</span><h5>' + (it.link ? '<a class="path-link" href="' + esc(it.link) + '" target="_blank" rel="noopener">' + esc(L(it.title)) + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg><span class="sr"> (' + esc(T('d_cert')) + ')</span></a>' : esc(L(it.title))) + '</h5><p class="org">' + esc(L(it.org)) + '</p>' + (txt ? '<p>' + esc(txt) + '</p>' : '') +
          (it.detail ? '<button type="button" class="more dbtn" data-detail="' + it.detail + '">' + esc(T('d_more')) + '</button>' : '') + '</li>';
      }).join('') + '</ol></div>';
    }).join('');

    // career target (from the Occupational Profile)
    $('#target-title').textContent = L(D.target.title);
    $('#steps').innerHTML = D.target.steps.map(function (s) { return '<li><b>' + esc(L(s.label)) + '</b><span>' + esc(L(s.meta)) + '</span></li>'; }).join('');

    renderSkills();
    $('#toolkit').innerHTML = D.toolkit.map(function (g) {
      return '<section class="tk-group' + (g.main ? ' tk-main' : '') + '"><h4>' + esc(L(g.t)) + '</h4><ul>' +
        g.items.map(function (n) { return typeof n === 'string' ? '<li>' + esc(n) + '</li>' : '<li class="tk-logo" tabindex="0" title="' + esc(n.n) + '">' + (n.logos || [n.logo]).map(function (u) { return '<img referrerpolicy="no-referrer" src="' + esc(u) + '" alt="' + (n.logos ? '' : esc(n.n)) + '" height="26">'; }).join('') + '<span class="tk-name">' + esc(n.n) + '</span></li>'; }).join('') + '</ul></section>';
    }).join('');
    $('#toolkit').addEventListener('click', function (e) {                       // click on a logo: show/hide the tool name
      var li = e.target.closest && e.target.closest('li.tk-logo'), open = $('#toolkit li.tk-logo.on');
      if (open && open !== li) open.classList.remove('on');
      if (li) li.classList.toggle('on');
    });
    document.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('#toolkit'))) { var o = $('#toolkit li.tk-logo.on'); if (o) o.classList.remove('on'); } });
    $('#toolkit').addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('li.tk-logo')) { e.preventDefault(); e.target.click(); } });
    $('#toolkit').addEventListener('error', function (e) {                       // remote logo failed: fall back to the tool name as text
      var im = e.target, li = im.closest && im.closest('li.tk-logo'); if (!li) return; var nm = li.getAttribute('title'); li.className = ''; li.removeAttribute('title'); li.textContent = nm;
    }, true);
    $('#honours').innerHTML = D.honours.map(function (it) {
      var txt = L(it.text);
      return '<li class="path-item">' + logoFor(it.org) + '<span class="when">' + esc(L(it.when)) + '</span><h5>' + esc(L(it.title)) + '</h5><p class="org">' + esc(L(it.org)) + '</p>' + (txt ? '<p>' + esc(txt) + '</p>' : '') + '</li>';
    }).join('');
    $('#reflect').innerHTML = D.reflection.paras.map(function (p) { return '<p>' + esc(L(p)) + '</p>'; }).join('');
    $('#goals').innerHTML = '<div><dt>' + esc(T('g_short')) + '</dt><dd>' + esc(L(D.reflection.short)) + '</dd></div><div><dt>' + esc(T('g_long')) + '</dt><dd>' + esc(L(D.reflection.long)) + '</dd></div>';
    $('#funding').innerHTML = '<img class="eu-logo" src="assets/logos/eu.png" alt="Co-funded by the European Union" width="320" height="67"><p>' + esc(L(D.funding.text)) + ' <a href="' + esc(D.funding.url) + '" target="_blank" rel="noopener">www.master-cde.eu</a></p>' +
      '<ul aria-label="' + esc(T('f_partners')) + '">' + D.funding.partners.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
      '<p class="credits">' + esc(L(D.funding.credits)) + '</p>';
    $('#cv-links').innerHTML = D.cvLinks.map(function (c) {
      return '<a class="btn btn-sm btn-ghost" href="' + esc(c.url) + '" target="_blank" rel="noopener"><span>' + esc(L(c.label)) + '</span>' + ARROW + '</a>';
    }).join('');


    var mail = $('#mail'); mail.href = 'mailto:' + D.email; mail.textContent = D.email;
    $('#linkedin').href = D.linkedin;
    $('.contact-big').classList.toggle('single', lang === 'es');

    renderProjects(currentFilter);
    renderTalks();
    renderMaps();
    updateHint();
  }

  function stat(n, label) { return '<div class="stat"><b class="num" data-count="' + n + '">' + n + '</b><span class="label">' + esc(label) + '</span></div>'; }

  function renderSkills() {
    var tabs = [['know', 'sk_know'], ['tech', 'sk_tech'], ['trans', 'sk_trans']];
    $('#skill-tabs').innerHTML = tabs.map(function (t) {
      return '<button type="button" role="tab" data-skilltab="' + t[0] + '" aria-selected="' + (t[0] === skillTab) + '">' + esc(T(t[1])) + '</button>';
    }).join('');
    $('#clusters').innerHTML = D.skills[skillTab].map(function (c) {
      return '<div class="cluster"><h4>' + esc(L(c.t)) + '</h4><ul>' + c.items.map(function (i) { return '<li>' + esc(L(i)) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }

  function renderProjects(filter) {
    currentFilter = filter;
    var tags = ['all'].concat(Object.keys(D.tags));
    $('#filters').innerHTML = tags.map(function (t) {
      var n = t === 'all' ? D.projects.length : D.projects.filter(function (p) { return p.tag === t; }).length;
      return '<button type="button" data-filter="' + t + '" aria-pressed="' + (t === filter) + '"><span>' + esc(t === 'all' ? T('all') : L(D.tags[t])) + '</span><i>' + n + '</i></button>';
    }).join('');

    thumbs.forEach(function (t) { t.stop(); }); thumbs = [];
    shelf = D.projects.filter(function (p) { return filter === 'all' || p.tag === filter; });
    sel = 0;
    $('#cards').innerHTML = '<div class="shelf" id="shelf" role="listbox" aria-label="' + esc(T('m_projects')) + '">' + shelf.map(function (p, i) {
      return '<button type="button" class="cover" role="option" data-cover="' + i + '" data-tag="' + p.tag + '" aria-selected="false">' +
        '<span class="cover-art"><canvas aria-hidden="true"></canvas></span>' +
        '<span class="cover-top"><b>' + esc(L(D.tags[p.tag])) + '</b>' + (p.year ? '<i>' + p.year + '</i>' : '') + '</span>' +
        (p.dev ? '<span class="cover-flag">' + esc(L(D.tags.dev)) + '</span>' : (p.embed ? '<span class="cover-flag live">' + esc(T('live')) + '</span>' : '')) +
        '<span class="cover-title">' + esc(L(p.title)) + '</span></button>';
    }).join('') + '</div><div class="sheet" id="sheet" aria-live="polite"></div><p class="shelf-hint label">' + esc(T('shelf_hint')) + '</p>';

    $$('#shelf .cover').forEach(function (c, i) {
      var p = shelf[i], th = Terrain.thumb($('canvas', c), D.projects.indexOf(p) + 3, palName);
      thumbs.push(th);
      var im = new Image(); im.alt = ''; im.decoding = 'async';
      im.onload = function () { var art = $('.cover-art', c); art.innerHTML = ''; art.appendChild(im); c.classList.add('has-img'); };
      if (p.cover) im.src = p.cover; else if (p.id) loadAny(im, 'assets/projects/' + p.id);
    });
    requestAnimationFrame(function () { thumbs.forEach(function (t) { t.redraw(); }); });
    selectCover(0, false);
  }

  var shelf = [], sel = 0;
  function selectCover(i, scroll) {
    if (!shelf.length) { $('#sheet').innerHTML = ''; return; }
    sel = (i + shelf.length) % shelf.length;
    var covers = $$('#shelf .cover');
    covers.forEach(function (c, k) {
      var on = k === sel;
      c.classList.toggle('is-sel', on); c.setAttribute('aria-selected', on);
      if (on) thumbs[k].start(); else thumbs[k].stop();
    });
    if (scroll !== false) covers[sel].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    var p = shelf[sel], pi = D.projects.indexOf(p);
    var play = p.embed ? '<button type="button" class="btn" data-embed="' + pi + '"><span>' + esc(T('launch')) + '</span>' + ARROW + '</button>' : '';
    var link = p.link ? '<a class="btn btn-ghost" href="' + esc(p.link.url) + '" target="_blank" rel="noopener"><span>' + esc(L(p.link.label)) + '</span>' + ARROW + '</a>' : '';
    var sheet = $('#sheet');
    sheet.innerHTML = '<div class="sheet-main"><p class="sheet-plat label">' + esc(L(D.tags[p.tag])) + (p.year ? ' · ' + p.year : '') + (L(p.venue) ? ' · ' + esc(L(p.venue)) : '') + '</p>' +
      '<h3>' + esc(L(p.title)) + '</h3><p class="blurb">' + esc(L(p.blurb)) + '</p>' +
      (p.authors ? '<p class="sheet-by"><b>' + esc(T('by')) + '</b> ' + esc(L(p.authors)) + '</p>' : '') + (p.ctx ? '<p class="sheet-by"><b>' + esc(T('ctx')) + '</b> ' + esc(L(p.ctx)) + '</p>' : '') +
      (p.reflect ? '<p class="sheet-reflect"><b>' + esc(T('refl')) + '</b> ' + esc(L(p.reflect)) + '</p>' : '') + '</div>' +
      '<div class="sheet-actions">' + play + link + '</div>';
    sheet.classList.remove('swap'); void sheet.offsetWidth; sheet.classList.add('swap');
  }
  function launchSelected() {
    var p = shelf[sel]; if (!p) return;
    if (p.embed) openEmbed(p); else if (p.link) window.open(p.link.url, '_blank', 'noopener');
  }

  /* institution logos: drop assets/logos/<key>.svg (or .png); items without a file simply show no logo */
  var LOGOS = [[/happyrobot/i, 'happyrobot'], [/esri/i, 'esri'], [/andes/i, 'uniandes'], [/salzburg/i, 'salzburg'], [/bretagne|\\bubs\\b/i, 'ubs'], [/michigan/i, 'michigan'], [/toronto/i, 'toronto'], [/coursera/i, 'coursera'], [/esap/i, 'esap'], [/eage/i, 'eage'], [/aapg/i, 'aapg'], [/alcald|mayor/i, 'bogota']];
  // Remote logo URLs (same hotlinked images the old Esri-hosted portfolio used).
  // Order: local assets/logos/<key>.svg -> .png -> remote URL -> remove.
  var LOGO_URL = {
    uniandes: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfRIDTNfrjF8g03cVMv4cCpDOjTK6jQPgh7A&s',
    esri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDUz6PRD-3jus1fRLhuUXQpkbBftRGUUF1sQ&s',
    michigan: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdBRrf2gsqJUM4KvdnyOJHBI9wIPvqQygyvgO5qgbW-w&s=10',
    coursera: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Coursera_logo_%282020%29.svg/3840px-Coursera_logo_%282020%29.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
    toronto: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/04/Utoronto_coa.svg/1200px-Utoronto_coa.svg.png',
    esap: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5nYpGXikZJhS2N6UZTR5_a3qtxnuWbQ07kg&s',
    eage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5qCl78K03-wRcb8sL8AckuedxFbKJJ71DQg&s',
    aapg: 'https://img.chemie.de/Portal/Organization/65a4f40169bb4_UF_gzLDrG.jpg?tr=n-xl10',
    bogota: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgkQ5KljgTPOxCnmMcA33Tqz-QmXOGr6cblw&s',
    happyrobot: 'https://www.happyrobot.ai/images/redesign/brand/happyrobot-logo-still.webp'
  };
  function logoErr(img) {
    var st = +img.dataset.t || 0, key = img.dataset.k;
    img.dataset.t = st + 1;
    if (st === 0) img.src = 'assets/logos/' + key + '.png';
    else if (st === 1 && LOGO_URL[key]) img.src = LOGO_URL[key];
    else img.remove();
  }
  window.logoErr = logoErr;
  function logoImg(k) {
    return '<img class="org-logo" data-k="' + k + '" src="assets/logos/' + k + '.svg" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="logoErr(this)">';
  }
  function logoFor(org) {
    var s = L(org) || '';
    for (var i = 0; i < LOGOS.length; i++) if (LOGOS[i][0].test(s)) {
      var k = LOGOS[i][1];
      var PAIR = { salzburg: 'ubs', michigan: 'coursera', toronto: 'coursera' }, k2 = PAIR[k];
      if (k2 && LOGOS.some(function (x) { return x[1] === k2 && x[0].test(s); })) return '<span class="org-logos">' + logoImg(k) + logoImg(k2) + '</span>';
      if (k === 'salzburg' && /bretagne|\bubs\b/i.test(s)) return '<span class="org-logos">' + logoImg('salzburg') + logoImg('ubs') + '</span>';
      return logoImg(k);
    }
    return '';
  }

  /* course maps (D.sig.sets) join the gallery as entries with `slides` */
  if (D.sig && !D._sigMerged) {
    D._sigMerged = true;
    D.sig.sets.forEach(function (s, i) {
      D.maps.push({ id: s.id, title: s.title, tool: s.tool || (i < 9 ? 'ArcGIS Pro · SIG · Uniandes' : ''), text: s.text, slides: s.maps, when: s.when, authors: s.authors, ctx: s.ctx, reflect: s.reflect });
    });
  }
  var mSel = 0, mImg = [];
  function slideIdx() { var t = $('#atlas-stage .car-track'); return t ? Math.round(t.scrollLeft / (t.clientWidth || 1)) : 0; }
  function carGo(k) {
    var t = $('#atlas-stage .car-track'); if (!t) return;
    var n = t.children.length; k = (k + n) % n; t.scrollTo({ left: k * t.clientWidth, behavior: 'smooth' });
  }
  function carUpd() {
    var m = D.maps[mSel], st = $('#atlas-stage'); if (!m.slides) return;
    var k = Math.min(slideIdx(), m.slides.length - 1), c = $('.car-cap', st);
    if (c) c.textContent = (k + 1) + '/' + m.slides.length + ' · ' + L(m.slides[k].cap);
    $$('.car-dots button', st).forEach(function (d, j) { d.setAttribute('aria-current', j === k); });
  }
  var MAP_GRP = { 'hidrogeno-ginebra': 'uniandes', 'soc-dona-juana': 'uniandes', 'delfos-dashboard': 'esri', 'experience-builder-ai': 'esri', 'estadios-copa-euro': 'esri', 'dia-mundial-agua': 'esri', 'cartografia-historico-digital': 'esri', 'monteria-flood': 'cde', rs1: 'cde', rs2: 'cde' };
  var MAP_TABS = [['all', null], ['uniandes', 'Uniandes'], ['esri', 'Esri'], ['cde', 'Copernicus CDE']], mFilter = 'all';
  function mapGrp(m) { return MAP_GRP[m.id] || (/^ex\d+$/.test(m.id) ? 'uniandes' : ''); }
  function mapVis(i) { return mFilter === 'all' || mapGrp(D.maps[i]) === mFilter; }
  function visMaps() { var r = []; D.maps.forEach(function (m, i) { if (mapVis(i)) r.push(i); }); return r; }
  function stepMap(d, scroll) {                                                      // next/previous map inside the active filter
    var v = visMaps(); if (!v.length) return; var k = v.indexOf(mSel); if (k < 0) k = d > 0 ? -1 : 0;
    selectMap(v[(k + d + v.length) % v.length], scroll);
  }
  function renderMapTabs() {
    var el = $('#map-filters'); if (!el) return;
    el.innerHTML = MAP_TABS.map(function (t) {
      var n = t[0] === 'all' ? D.maps.length : D.maps.filter(function (m) { return mapGrp(m) === t[0]; }).length;
      return '<button type="button" data-mfilter="' + t[0] + '" aria-pressed="' + (t[0] === mFilter) + '"><span>' + esc(t[1] || T('all')) + '</span><i>' + n + '</i></button>';
    }).join('');
  }
  function setMapFilter(f) {
    mFilter = f; renderMapTabs();
    $$('#atlas-list li').forEach(function (li, i) { li.hidden = !mapVis(i); });
    if (!mapVis(mSel)) { var v = visMaps(); if (v.length) { selectMap(v[0], false); var l = $('#atlas-list'); if (l) l.scrollTop = 0; return; } }
    selectMap(mSel, true);
  }
  function renderMaps() {
    $('#map-grid').innerHTML = '<ul class="atlas-list" id="atlas-list" role="listbox" aria-label="' + esc(T('m_maps')) + '">' + D.maps.map(function (m, i) {
      return '<li' + (mapVis(i) ? '' : ' hidden') + '><button type="button" role="option" data-map="' + i + '" aria-selected="false"><b>' + esc(L(m.title)) + '</b><i>' + esc(m.tool || '') + '</i></button></li>';
    }).join('') + '</ul><div class="atlas-stage" id="atlas-stage"></div>';
    renderMapTabs();
    mImg = [];
    D.maps.forEach(function (m, i) {
      if (m.slides) return;
      var img = new Image(); img.alt = L(m.title); img.decoding = 'async';
      img.onload = function () { mImg[i] = img; if (i === mSel) selectMap(mSel, false); };
      if (m.src) img.src = m.src; else loadAny(img, 'assets/maps/' + m.id);
    });
    selectMap(Math.min(mSel, D.maps.length - 1), false);
  }
  var stageThumb = null;
  function projMeta(src) {
    var o = (src && typeof src === 'object') ? src : {}, p = o.project ? D.projects.filter(function (x) { return x.id === o.project; })[0] : null;
    var au = o.authors || (p && p.authors), cx = o.ctx || (o.authors ? null : p && p.ctx), rf = o.reflect || (p && p.reflect);
    if (!au && !cx && !rf) return '';
    return '<div class="proj-meta">' + (au ? '<p><b>' + esc(T('by')) + '</b> ' + esc(L(au)) + '</p>' : '') + (cx ? '<p><b>' + esc(T('ctx')) + '</b> ' + esc(L(cx)) + '</p>' : '') + (rf ? '<p><b>' + esc(T('refl')) + '</b> ' + esc(L(rf)) + '</p>' : '') + '</div>';
  }
  function selectMap(i, scroll) {
    var n = D.maps.length; if (!n) return;
    mSel = (i + n) % n;
    $$('#atlas-list button').forEach(function (b, k) { b.classList.toggle('is-sel', k === mSel); b.setAttribute('aria-selected', k === mSel); });
    if (scroll !== false) { var cur = $('#atlas-list .is-sel'); if (cur) cur.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    var m = D.maps[mSel], st = $('#atlas-stage');
    if (stageThumb) stageThumb.stop();
    var live = !!m.embed, car = !!m.slides;
    st.innerHTML = '<figure class="mapsheet">' + (live
      ? '<div class="mapsheet-frame is-live"><iframe src="' + esc(m.embed) + '" title="' + esc(L(m.title)) + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>' + (m.link ? '' : '<a class="live-open" href="' + esc(m.embed) + '" target="_blank" rel="noopener">' + esc(T('m_open')) + ' ↗</a>') + '</div>'
      : car ? '<div class="mapsheet-frame is-car" role="group" aria-roledescription="carousel" aria-label="' + esc(L(m.title)) + '"><div class="car-track" tabindex="0">' + m.slides.map(function (sl, k) {
          return '<figure class="car-slide"><button type="button" data-copen="' + k + '" aria-label="' + esc(T('sig_open') + ': ' + L(sl.cap)) + '"><img src="' + esc(sl.src) + '" width="' + sl.w + '" height="' + sl.h + '" alt="' + esc(L(sl.cap)) + '" ' + (k ? 'loading="lazy" ' : '') + 'decoding="async"></button></figure>'; }).join('') + '</div>' +
          (m.slides.length > 1 ? '<button type="button" class="pcar-btn prev" data-cprev aria-label="' + esc(T('sig_prev')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="pcar-btn next" data-cnext aria-label="' + esc(T('sig_next')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>' : '') + '</div>'
      : '<button type="button" class="mapsheet-frame" data-mapopen="' + mSel + '" aria-label="' + esc(L(m.title)) + '"><canvas aria-hidden="true"></canvas>' +
      '<i class="tick tl"></i><i class="tick tr"></i><i class="tick bl"></i><i class="tick br"></i>' +
      '<svg class="north" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 2l7 22-7-5-7 5z"/><text x="12" y="31" text-anchor="middle">N</text></svg></button>') +
      '<figcaption class="mapsheet-block"><div><p class="label">' + esc((m.tool || '') + (m.when ? (m.tool ? ' · ' : '') + L(m.when) : '')) + ' · ' + (visMaps().indexOf(mSel) + 1) + '/' + visMaps().length + '</p><h3>' + esc(L(m.title)) + '</h3><p>' + esc(L(m.text || {})) + '</p>' + projMeta(m) + (car ? '<div class="car-foot"><p class="car-cap" aria-live="polite"></p>' + (m.slides.length > 1 ? '<div class="car-dots">' + m.slides.map(function (x, k) { return '<button type="button" data-cdot="' + k + '" aria-label="' + (k + 1) + ' / ' + m.slides.length + '"></button>'; }).join('') + '</div>' : '') + '</div>' : '') + '</div>' +
      '<div class="sheet-actions">' + (mImg[mSel] && !live && !car ? '<button type="button" class="btn btn-ghost" data-mapopen="' + mSel + '"><span>' + esc(T('m_enlarge')) + '</span>' + ARROW + '</button>' : '') +
      (m.link ? '<a class="btn" href="' + esc(m.link) + '" target="_blank" rel="noopener"><span>' + esc(T('m_open')) + '</span>' + ARROW + '</a>' : '') + '</div></figcaption></figure>';
    var frame = $('.mapsheet-frame', st), cv = $('canvas', frame);
    if (live) { stageThumb = null; return; }
    if (car) { stageThumb = null; var tr = $('.car-track', st); tr.addEventListener('scroll', carUpd, { passive: true }); carUpd(); return; }
    if (mImg[mSel]) { cv.remove(); var im = mImg[mSel].cloneNode(); frame.insertBefore(im, frame.firstChild); stageThumb = null; }
    else { stageThumb = Terrain.thumb(cv, 70 + mSel, palName); requestAnimationFrame(function () { stageThumb.redraw(); stageThumb.start(); }); }
  }
  /* enlarged view of a carousel entry: arrows, keys, swipe and the slide caption stay available */
  var dBig = null;
  function bigSlide(i, k) {
    var m = D.maps[i], n = m.slides.length; k = (k + n) % n; dBig = { i: i, k: k };
    var sl = m.slides[k];
    $('#detail-title').textContent = L(m.title);
    $('#detail-body').innerHTML = '<figure class="sig-big"><div class="big-stage">' +
      '<button type="button" class="big-btn big-prev" data-dprev aria-label="' + esc(T('sig_prev')) + '">&#8249;</button>' +
      '<img src="' + esc(sl.src) + '" alt="' + esc(L(sl.cap)) + '">' +
      '<button type="button" class="big-btn big-next" data-dnext aria-label="' + esc(T('sig_next')) + '">&#8250;</button></div>' +
      '<figcaption><b>' + (k + 1) + '/' + n + '</b> · ' + esc(L(sl.cap)) + '</figcaption></figure>' +
      '<p class="detail-intro">' + (m.tool ? '<b>' + esc(m.tool) + '</b> · ' : '') + esc(L(m.text || {})) + '</p>' + projMeta(m);
    $('#detail-body').scrollTop = 0;
    var t = (i === mSel) ? $('#atlas-stage .car-track') : null; if (t) t.scrollLeft = k * t.clientWidth;
  }
  function bigGo(d) { if (dBig) bigSlide(dBig.i, dBig.k + d); }
  $('#detail').addEventListener('close', function () { dBig = null; });
  (function () { var x0 = null, dd = $('#detail'); dd.addEventListener('touchstart', function (e) { x0 = e.target.closest('.big-stage') ? e.touches[0].clientX : null; }, { passive: true });
    dd.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) bigGo(dx < 0 ? 1 : -1); }); })();
  function openMap(i, k) {
    var m = D.maps[i], img = mImg[i];
    $('#detail-title').textContent = L(m.title);
    if (m.slides) { bigSlide(i, k || 0); if (!ddlg.open) ddlg.showModal(); return; }
    var h = img ? '<figure class="map-big"><img src="' + esc(img.src) + '" alt="' + esc(L(m.title)) + '"></figure>' : '';
    h += '<p class="detail-intro">' + (m.tool ? '<b>' + esc(m.tool) + '</b> · ' : '') + esc(L(m.text || {})) + '</p>';
    if (m.link) h += '<a class="btn btn-sm btn-ghost" href="' + esc(m.link) + '" target="_blank" rel="noopener"><span>' + esc(T('m_open')) + '</span>' + ARROW + '</a>';
    $('#detail-body').innerHTML = h; $('#detail-body').scrollTop = 0; ddlg.showModal();
  }

  function renderTalks() {
    $('#talks-list').innerHTML = D.talks.map(function (t, i) {
      var kinds = [], seen = {};
      t.items.forEach(function (it) { if (!seen[it.kind]) { seen[it.kind] = 1; kinds.push(T(it.kind)); } });
      var items = t.items.map(function (it) {
        return '<li><span class="kind kind-' + it.kind + '">' + esc(T(it.kind)) + '</span><span class="ttl">' + esc(L(it.title)) + '</span></li>';
      }).join('');
      var link = t.link ? '<li class="talk-link"><a class="btn btn-sm btn-ghost" href="' + esc(t.link) + '" target="_blank" rel="noopener"><span>' + esc(T('open')) + '</span>' + ARROW + '</a></li>' : '';
      return '<li class="talk" data-i="' + i + '">' +
        '<h3><button type="button" class="talk-head" aria-expanded="false" aria-controls="tp' + i + '">' +
          '<span><span class="talk-title">' + esc(L(t.event)) + '</span><span class="talk-kinds">' + esc(kinds.join(' · ')) + '</span></span>' +
          '<span class="chev" aria-hidden="true">' + PLUS + '</span></button></h3>' +
        '<div class="talk-panel" id="tp' + i + '" role="region" aria-label="' + esc(L(t.event)) + '" inert><div class="talk-inner"><div class="talk-content">' +
          '<div class="talk-photo"><canvas aria-hidden="true"></canvas></div>' +
          '<div class="talk-body">' + (t.text ? '<p class="talk-text">' + esc(L(t.text)) + '</p>' : '') + projMeta(t) + '<ul class="talk-items">' + items + link + '</ul></div>' +
        '</div></div></div></li>';
    }).join('');
  }

  function initTalkPhoto(li) {
    if (li.getAttribute('data-ready')) return;
    li.setAttribute('data-ready', '1');
    var i = +li.getAttribute('data-i'), t = D.talks[i];
    var box = $('.talk-photo', li), cv = $('canvas', box);
    var th = Terrain.thumb(cv, 40 + i, palName); persist.push(th);
    requestAnimationFrame(function () { th.redraw(); });
    var img = new Image();
    img.alt = T('talk_photo') + L(t.event); img.decoding = 'async';
    img.onload = function () { box.appendChild(img); cv.style.display = 'none'; };
    if (t.photo) img.src = t.photo; else loadAny(img, 'assets/talks/' + t.id);   // missing file => contour tile stays
  }

  /* ---------- animated wordmark (top-left name) ---------- */
  (function () {
    var el = $('.brand-name'); if (!el || el.dataset.split) return;
    var t = el.textContent; el.dataset.split = 1; el.innerHTML = '';
    t.split('').forEach(function (ch, i) {
      var s = document.createElement('span'); s.className = 'bl'; s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i); s.textContent = ch === ' ' ? '\u00a0' : ch; el.appendChild(s);
    });
  })();

  /* ---------- portrait: swipeable photo carousel ---------- */
  (function () {
    var fig = $('#portrait'), car = $('#pcar'), track = $('#pcar-track'), dots = $('#pcar-dots'), cv = $('canvas', fig);
    var prev = $('#pcar-prev'), next = $('#pcar-next'), idx = 0;
    var th = Terrain.thumb(cv, 11, palName); persist.push(th);
    requestAnimationFrame(function () { th.redraw(); });
    var srcs = D.portraits || ['assets/johan-1', 'assets/johan-2', 'assets/johan-3'];
    function slides() { return Array.prototype.slice.call(track.children); }
    function sync() {
      var n = slides().length;
      car.hidden = n === 0; fig.classList.toggle('has-photo', n > 0);
      prev.hidden = next.hidden = dots.hidden = n < 2;
      dots.innerHTML = '';
      for (var k = 0; k < n; k++) (function (k) {
        var d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', (k + 1) + ' / ' + n);
        d.setAttribute('aria-current', k === idx); d.addEventListener('click', function () { go(k); }); dots.appendChild(d);
      })(k);
      portraitAlt();
    }
    function go(k) { var n = slides().length; if (!n) return; k = (k + n) % n; track.scrollTo({ left: k * track.clientWidth, behavior: 'smooth' }); }
    portraitAlt = function () { var s = slides(); s.forEach(function (im, k) { im.alt = T('portrait_alt') + (s.length > 1 ? ' (' + (k + 1) + '/' + s.length + ')' : ''); }); };
    srcs.forEach(function (src) {
      var im = new Image(); im.decoding = 'async'; im.draggable = false;
      im.onload = sync;
      track.appendChild(im);
      if (/\.\w+$/.test(src)) { im.onerror = function () { im.remove(); sync(); }; im.src = src; }
      else loadAny(im, src, function () { im.remove(); sync(); });
    });
    track.addEventListener('scroll', function () {
      var k = Math.round(track.scrollLeft / (track.clientWidth || 1));
      if (k !== idx) { idx = k; $$('button', dots).forEach(function (d, i) { d.setAttribute('aria-current', i === idx); }); }
    }, { passive: true });
    prev.addEventListener('click', function () { go(idx - 1); });
    next.addEventListener('click', function () { go(idx + 1); });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    });
  })();

  /* ---------- router + PES-style menu ---------- */
  var items = $$('.menu-item');
  var active = 0;
  var HINT = { profile: 'h_profile', projects: 'h_projects', maps: 'h_maps', talks: 'h_talks', contact: 'h_contact' };

  function setActive(i, focus) {
    active = (i + items.length) % items.length;
    items.forEach(function (el, k) { el.classList.toggle('is-active', k === active); });
    if (focus) items[active].focus({ preventScroll: true });
    updateHint();
  }
  function updateHint() { $('#menu-hint').textContent = T(HINT[ROUTES[active]]); }

  function route() {
    var m = (location.hash || '').match(/^#\/([a-z]+)/);
    var name = m && ROUTES.indexOf(m[1]) > -1 ? m[1] : 'home';
    body.setAttribute('data-screen', name);
    $$('.screen').forEach(function (s) { s.setAttribute('aria-hidden', s.id === name ? 'false' : 'true'); if (s.id !== name) s.setAttribute('inert', ''); else s.removeAttribute('inert'); });
    $('#home').toggleAttribute('inert', name !== 'home');
    $$('.ribbon a').forEach(function (a) { if (a.getAttribute('data-route') === name) { a.setAttribute('aria-current', 'page'); try { a.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} } else a.removeAttribute('aria-current'); });
    document.title = (name === 'home' ? 'Johan Ibarra' : T('m_' + name) + ' — Johan Ibarra') + ' — Geoscientist · GIS · Remote Sensing';
    if (name === 'home') {
      if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.screen')) setActive(active, true);
    } else {
      setActive(ROUTES.indexOf(name), false);
      var el = document.getElementById(name);
      setTimeout(function () { el.focus({ preventScroll: true }); countUp(el); $('.screen-body', el).scrollTop = 0; }, 60);
    }
  }
  window.addEventListener('hashchange', route);

  items.forEach(function (el, i) {
    el.addEventListener('mouseenter', function () { setActive(i, false); });
    el.addEventListener('focus', function () { setActive(i, false); });
  });

  var dlg = $('#embed');
  document.addEventListener('keydown', function (e) {
    if (dBig && $('#detail').open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); bigGo(e.key === 'ArrowRight' ? 1 : -1); return; }
    if (dlg.open || $('#detail').open) return;                                         // native Esc closes the dialog
    var screen = body.getAttribute('data-screen');
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'Escape') {
      if (!$('#layers').hidden) { toggleLayers(false); return; }
      if (screen !== 'home') location.hash = '#/';
      return;
    }
    if (screen === 'maps') {
      var hasCar = !!D.maps[mSel].slides;
      if (e.key === 'ArrowRight' && hasCar) { e.preventDefault(); carGo(slideIdx() + 1); }
      else if (e.key === 'ArrowLeft' && hasCar) { e.preventDefault(); carGo(slideIdx() - 1); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); stepMap(1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); stepMap(-1); }
      else if (e.key === 'Enter' && document.activeElement === document.body && (mImg[mSel] || hasCar)) { openMap(mSel, hasCar ? slideIdx() : 0); }
      return;
    }
    if (screen === 'projects') {
      var keys = ['all'].concat(Object.keys(D.tags)), fi = keys.indexOf(currentFilter);
      if (e.key === 'ArrowRight') { e.preventDefault(); selectCover(sel + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); selectCover(sel - 1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); renderProjects(keys[(fi + 1) % keys.length]); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); renderProjects(keys[(fi - 1 + keys.length) % keys.length]); }
      else if (e.key === 'Enter' && document.activeElement === document.body) { launchSelected(); }
      return;
    }
    if (screen !== 'home') return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setActive(active + 1, true); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setActive(active - 1, true); }
    else if (e.key === 'Enter' && document.activeElement === document.body) { items[active].click(); }
  });

  /* touch: swipe left/right on the project sheet or map sheet to browse */
  (function () {
    var x0 = null, y0 = 0;
    document.addEventListener('touchstart', function (e) {
      var t = e.target.closest && e.target.closest('#sheet, .mapsheet');
      if (!t || e.touches.length !== 1) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      var screen = body.getAttribute('data-screen'), d = dx < 0 ? 1 : -1;
      if (screen === 'projects') selectCover(sel + d, true);
      else if (screen === 'maps') stepMap(d, true);
    }, { passive: true });
  })();

  function countUp(scope) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('[data-count]', scope).forEach(function (el) {
      var end = +el.getAttribute('data-count'), t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  /* ---------- live embeds ---------- */
  var frame = $('#embed-frame');
  function openEmbed(p) {
    $('#embed-title').textContent = L(p.title);
    $('#embed-open').href = p.embed.url;
    frame.title = p.embed.title || L(p.title);
    frame.src = p.embed.url;
    dlg.showModal();
  }
  dlg.addEventListener('close', function () { frame.src = 'about:blank'; });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('#embed-close').addEventListener('click', function () { dlg.close(); });

  /* ---------- detail panel ---------- */
  var ddlg = $('#detail');
  function openDetail(key) {
    var x = D.details[key]; if (!x) return;
    $('#detail-title').textContent = L(x.title);
    var h = '<p class="detail-intro">' + esc(L(x.intro)) + '</p>';
    if (x.certs && x.certs.length) {
      var per = 25, pages = Math.ceil(x.certs.length / per);
      h += '<p class="label">' + esc(T('d_certs')) + ' <small>' + esc(T('d_certs_hint')) + '</small></p><div class="cert-grid" id="cert-grid" data-page="0">' + x.certs.map(function (c, i) {
        var dt = new Date(c[2] + 'T00:00:00'), ds = dt.toLocaleDateString(lang === 'es' ? 'es-CO' : (lang === 'de' ? 'de-DE' : 'en-GB'), { month: 'short', year: 'numeric' });
        return '<a class="cert' + (c[3] === 'cert' ? ' is-main' : '') + '" data-p="' + Math.floor(i / per) + '"' + (i >= per ? ' hidden' : '') + ' href="assets/academy/pdf/' + esc(c[1]) + '.pdf" target="_blank" rel="noopener" title="' + esc(c[0]) + '"><img src="assets/academy/thumb/' + esc(c[1]) + '.jpg" alt="' + esc(c[0]) + '" loading="lazy"><span>' + esc(c[0]) + '</span><em>' + esc(ds) + '</em></a>';
      }).join('') + '</div>' + (pages > 1 ? '<div class="cert-pager"><button type="button" data-cp="-1" aria-label="prev">‹</button><span id="cert-pg">1 / ' + pages + '</span><button type="button" data-cp="1" aria-label="next">›</button></div>' : '');
    }
    if (x.courses) {
      var n = x.courses.reduce(function (s, c) { return s + c.items.length; }, 0);
      h += '<p class="label">' + n + ' ' + esc(T('d_courses')) + '</p><div class="course-cols">' + x.courses.map(function (c) {
        return '<section><h4>' + esc(typeof c.t === 'string' ? c.t : L(c.t)) + ' <i>' + c.items.length + '</i></h4><ul>' + c.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></section>';
      }).join('') + '</div>';
    }
    if (x.stages && x.stages.length) {
      h += '<p class="label">' + esc(T('d_path')) + '</p><ol class="stages">' + x.stages.map(function (s) {
        return '<li>' + logoImg(s.logo) + '<div><span class="when">' + esc(L(s.when)) + '</span><h5>' + esc(L(s.title)) + '</h5><p>' + esc(L(s.text)) + '</p></div></li>';
      }).join('') + '</ol>';
    }
    if (x.milestones && x.milestones.length) {
      h += '<p class="label">' + esc(x.milesLabel ? L(x.milesLabel) : T('d_miles')) + '</p><ul class="miles">' + x.milestones.map(function (m) {
        var ttl = m.link ? '<a href="' + esc(m.link) + '" target="_blank" rel="noopener">' + esc(L(m.title)) + '</a>' : esc(L(m.title));
        return '<li' + (m.img ? ' class="mile-img"' : '') + '>' + (m.img ? '<a class="mile-badge" href="' + esc(m.link || m.img) + '" target="_blank" rel="noopener"><img src="' + esc(m.img) + '" alt="' + esc(L(m.title)) + '"></a><div>' : '') +
          '<h5>' + ttl + '</h5><p>' + esc(L(m.text)) + '</p>' + (m.verify ? '<p><a class="mile-verify" href="' + esc(m.verify) + '" target="_blank" rel="noopener">' + esc(T('d_verify')) + ' ↗</a></p>' : '') + (m.img ? '</div>' : '') + '</li>';
      }).join('') + '</ul>';
    }
    if (x.timeline && x.timeline.length) {
      if (x.milestones && x.milestones.length) h += '<p class="label">' + esc(T('d_events')) + '</p>';
      h += '<ol class="tl">' + x.timeline.map(function (t) {
        return '<li><span class="when">' + esc(L(t.when)) + '</span><h5>' + esc(L(t.title)) + '</h5>' + (t.text ? '<p>' + esc(L(t.text)) + '</p>' : '') +
          (t.photo ? '<img src="' + esc(t.photo) + '" alt="' + esc(L(t.title)) + '" loading="lazy">' : '') + '</li>';
      }).join('') + '</ol>';
    }
    if (x.gallery && x.gallery.length) {
      h += '<div class="gallery">' + x.gallery.map(function (g) {
        return '<figure><img src="' + esc(g.src) + '" alt="' + esc(L(g.caption || {})) + '" loading="lazy">' + (g.caption ? '<figcaption>' + esc(L(g.caption)) + '</figcaption>' : '') + '</figure>';
      }).join('') + '</div>';
    }
    $('#detail-body').innerHTML = h; $('#detail-body').scrollTop = 0;
    ddlg.showModal();
  }
  ddlg.addEventListener('click', function (e) {                                        // certificate gallery pager (5 × 5 per page)
    var cp = e.target.closest && e.target.closest('[data-cp]'); if (!cp) return;
    var g = $('#cert-grid'), tot = g.querySelectorAll('.cert[data-p]').length, pages = Math.ceil(tot / 25), pg = (+g.getAttribute('data-page') + (+cp.getAttribute('data-cp')) + pages) % pages;
    g.setAttribute('data-page', pg); [].forEach.call(g.querySelectorAll('.cert'), function (a) { a.hidden = +a.getAttribute('data-p') !== pg; });
    $('#cert-pg').textContent = (pg + 1) + ' / ' + pages;
  });
  ddlg.addEventListener('click', function (e) { if (e.target === ddlg) ddlg.close(); });
  $('#detail-close').addEventListener('click', function () { ddlg.close(); });

  /* ---------- delegated UI events ---------- */
  document.addEventListener('click', function (e) {
    var cp = e.target.closest('[data-cprev]'), cn = e.target.closest('[data-cnext]'), cd = e.target.closest('[data-cdot]'), co = e.target.closest('[data-copen]');
    if (e.target.closest('[data-dprev]')) { bigGo(-1); return; }
    if (e.target.closest('[data-dnext]')) { bigGo(1); return; }
    if (cp) { carGo(slideIdx() - 1); return; }
    if (cn) { carGo(slideIdx() + 1); return; }
    if (cd) { carGo(+cd.getAttribute('data-cdot')); return; }
    var mf = e.target.closest && e.target.closest('[data-mfilter]'); if (mf) { setMapFilter(mf.getAttribute('data-mfilter')); return; }
    if (co) { openMap(mSel, +co.getAttribute('data-copen')); return; }
    var f = e.target.closest('[data-filter]');
    if (f) { renderProjects(f.getAttribute('data-filter')); return; }

    var m = e.target.closest('.more:not(.dbtn)');
    if (m) {
      var card = m.closest('.card'), open = card.classList.toggle('open');
      m.setAttribute('aria-expanded', open); m.textContent = open ? T('less') : T('more');
      return;
    }
    var cv = e.target.closest('[data-cover]');
    if (cv) { var ci = +cv.getAttribute('data-cover'); if (ci === sel) launchSelected(); else selectCover(ci); return; }
    var mp = e.target.closest('[data-map]');
    if (mp) { selectMap(+mp.getAttribute('data-map')); return; }
    var mo = e.target.closest('[data-mapopen]');
    if (mo) { if (mImg[+mo.getAttribute('data-mapopen')]) openMap(+mo.getAttribute('data-mapopen')); return; }
    var dt = e.target.closest('[data-detail]');
    if (dt) { openDetail(dt.getAttribute('data-detail')); return; }
    var em = e.target.closest('[data-embed]');
    if (em) { openEmbed(D.projects[+em.getAttribute('data-embed')]); return; }

    var st = e.target.closest('[data-skilltab]');
    if (st) { skillTab = st.getAttribute('data-skilltab'); renderSkills(); return; }

    var th = e.target.closest('.talk-head');
    if (th) {
      var li = th.closest('.talk');
      $$('.talk.open').forEach(function (o) {
        if (o === li) return;
        o.classList.remove('open');
        $('.talk-head', o).setAttribute('aria-expanded', 'false');
        $('.talk-panel', o).setAttribute('inert', '');
      });
      var isOpen = li.classList.toggle('open');
      th.setAttribute('aria-expanded', isOpen);
      var panel = $('.talk-panel', li);
      if (isOpen) { panel.removeAttribute('inert'); initTalkPhoto(li); } else panel.setAttribute('inert', '');
    }
  });

  /* language */
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('lang', lang); } catch (e) {}
      syncLang(); renderStatic(); closeLang(true);
    });
  });
  function syncLang() {
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-lang') === lang); });
    $('#lang-cur').textContent = lang.toUpperCase();
  }
  var langBtn = $('#lang-btn'), langMenu = $('#lang-menu');
  function openLang() {
    langMenu.hidden = false; langBtn.setAttribute('aria-expanded', 'true');
    var cur = $('[data-lang][aria-selected="true"]', langMenu); if (cur) cur.focus();
  }
  function closeLang(refocus) {
    if (langMenu.hidden) return;
    langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); if (refocus) langBtn.focus();
  }
  langBtn.addEventListener('click', function () { if (langMenu.hidden) openLang(); else closeLang(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#lang')) closeLang(); });
  $('#lang').addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !langMenu.hidden) { e.stopPropagation(); closeLang(true); return; }
    var opts = $$('[data-lang]', langMenu), i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); e.stopPropagation();
      if (langMenu.hidden) { openLang(); return; }
      opts[(i + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length].focus();
    }
  });

  /* ---------- map tools ---------- */
  $('#zin').addEventListener('click', function () { terrain.zoomBy(1.35); });
  $('#zout').addEventListener('click', function () { terrain.zoomBy(1 / 1.35); });
  $('#home-btn').addEventListener('click', function () { terrain.resetZoom(); });

  function toggleLayers(open) {
    var p = $('#layers'), b = $('#layers-btn');
    if (open == null) open = p.hidden;
    p.hidden = !open; b.setAttribute('aria-expanded', open);
  }
  $('#layers-btn').addEventListener('click', function () { toggleLayers(); });
  $$('[data-layer]').forEach(function (c) { c.addEventListener('change', function () { terrain.setLayer(c.getAttribute('data-layer'), c.checked); }); });
  $$('[data-palette]', $('#layers')).forEach(function (b) {
    b.addEventListener('click', function () {
      var name = b.getAttribute('data-palette');
      body.setAttribute('data-palette', name); terrain.setPalette(name);
      $$('[data-palette]', $('#layers')).forEach(function (x) { x.setAttribute('aria-checked', x === b); });
      document.querySelector('meta[name="theme-color"]').setAttribute('content', Terrain.palettes[name].bg);
      thumbs.concat(persist).forEach(function (t) { t.redraw(); });
      try { localStorage.setItem('palette', name); } catch (e) {}
    });
  });
  try {
    var sp = localStorage.getItem('palette');
    if (sp && Terrain.palettes[sp]) { var btn = $('[data-palette="' + sp + '"]', $('#layers')); if (btn) btn.click(); }
  } catch (e) {}

  /* ---------- contact form ---------- */
  var form = $('#form'), status = $('#form-status'), sendBtn = $('#send');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements._honey.value) return;                       // bot
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = {
      name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), message: form.elements.message.value.trim(),
      _subject: 'ePortfolio — message from ' + form.elements.name.value.trim(), _template: 'table', _captcha: 'false'
    };
    sendBtn.disabled = true; status.className = 'form-status'; status.textContent = T('f_sending');
    fetch(D.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && String(j.success) === 'true' }; }, function () { return { ok: false }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error('send failed');
        status.className = 'form-status ok'; status.textContent = T('f_ok'); form.reset();
      })
      .catch(function () {
        status.className = 'form-status err';
        status.innerHTML = esc(T('f_err')) + '<a href="mailto:' + esc(D.email) + '">' + esc(D.email) + '</a>';
      })
      .then(function () { sendBtn.disabled = false; });
  });

  /* ---------- coordinate readout + scale bar (ArcGIS-style) ---------- */
  var CENTER = { lat: 4.711, lon: -74.0721 }, DEG_PER_PX = 0.012;
  var cLon = $('#c-lon'), cLat = $('#c-lat'), cElev = $('#c-elev');
  var scaleBar = $('#scale-bar'), scaleTxt = $('#scale-txt');
  var lastScale = '';

  function readout(x, y) {
    var z = terrain.state.zoom, w = innerWidth, h = innerHeight;
    var lon = CENTER.lon + (x - w / 2) * DEG_PER_PX / z;
    var lat = CENTER.lat - (y - h / 2) * DEG_PER_PX / z;
    cLon.textContent = Math.abs(lon).toFixed(4) + '° ' + (lon < 0 ? 'W' : 'E');
    cLat.textContent = Math.abs(lat).toFixed(4) + '° ' + (lat < 0 ? 'S' : 'N');
    var v = terrain.sample(x, y);
    cElev.textContent = Math.max(0, Math.round((v - 0.1) * 5200)).toLocaleString('en-US') + ' m';
  }
  function updateScale() {
    var z = terrain.state.zoom;
    var kmPerPx = DEG_PER_PX * 111320 / z / 1000;
    var target = 110 * kmPerPx;
    var pow = Math.pow(10, Math.floor(Math.log10(target)));
    var n = [1, 2, 5, 10].map(function (m) { return m * pow; }).filter(function (v) { return v <= target; }).pop() || pow;
    var txt = n >= 1 ? Math.round(n) + ' km' : Math.round(n * 1000) + ' m';
    var wpx = Math.round(n / kmPerPx), key = txt + wpx;
    if (key !== lastScale) { scaleBar.style.width = wpx + 'px'; scaleTxt.textContent = txt; lastScale = key; }
  }
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    terrain.setPointer(e.clientX, e.clientY); readout(e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener('pointerleave', function () { terrain.setPointer(null); });
  setInterval(updateScale, 120);
  updateScale(); readout(innerWidth / 2, innerHeight / 2);

  /* ---------- go ---------- */
  syncLang();
  renderStatic();
  setActive(0, false);
  route();
})();
