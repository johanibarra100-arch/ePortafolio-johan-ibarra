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
      m_profile: 'Profile', m_projects: 'Projects', m_talks: 'Talks', m_contact: 'Contact', back: 'Back',
      h_profile: 'Who I am, what I work with', h_projects: 'Remote sensing, seismology, GIS & outreach', h_talks: 'Posters, talks and workshops', h_contact: 'Say hello',
      k_nav: 'Navigate', k_ok: 'Select', k_back: 'Back',
      layers: 'Layers', l_contours: 'Contour lines', l_grid: 'Graticule', l_swath: 'Satellite swath', basemap: 'Basemap',
      p_topo: 'Topographic', p_thermal: 'Thermal', p_night: 'Night',
      toolkit: 'Toolkit', all: 'All', more: 'Read more', less: 'Show less',
      s_projects: 'Projects', s_talks: 'Events', s_lead: 'SINERGIA presidency', s_lead_v: '2023–24',
      c_big1: 'Let’s', c_big2: 'connect', c_cv: 'Current CV',
      c_lead: 'I’m always open to discussing new projects, collaborations, and research opportunities in GIS, AI, and Geosciences.',
      poster: 'Poster', talk: 'Talk', workshop: 'Workshop', open: 'Open post',
      skip: 'Skip to content'
    },
    es: {
      m_profile: 'Perfil', m_projects: 'Proyectos', m_talks: 'Charlas', m_contact: 'Contacto', back: 'Volver',
      h_profile: 'Quién soy y con qué trabajo', h_projects: 'Percepción remota, sismología, SIG y divulgación', h_talks: 'Pósters, charlas y talleres', h_contact: 'Escríbeme',
      k_nav: 'Navegar', k_ok: 'Seleccionar', k_back: 'Volver',
      layers: 'Capas', l_contours: 'Curvas de nivel', l_grid: 'Retícula', l_swath: 'Franja satelital', basemap: 'Mapa base',
      p_topo: 'Topográfico', p_thermal: 'Térmico', p_night: 'Nocturno',
      toolkit: 'Herramientas', all: 'Todos', more: 'Leer más', less: 'Ver menos',
      s_projects: 'Proyectos', s_talks: 'Eventos', s_lead: 'Presidencia SINERGIA', s_lead_v: '2023–24',
      c_big1: 'Conectemos', c_big2: '', c_cv: 'CV actual',
      c_lead: 'Siempre estoy abierto a conversar sobre nuevos proyectos, colaboraciones y oportunidades de investigación en SIG, IA y Geociencias.',
      poster: 'Póster', talk: 'Charla', workshop: 'Taller', open: 'Ver publicación',
      skip: 'Ir al contenido'
    }
  };

  var lang = (function () {
    try { var s = localStorage.getItem('lang'); if (s === 'en' || s === 'es') return s; } catch (e) {}
    return (navigator.language || 'en').slice(0, 2) === 'es' ? 'es' : 'en';
  })();
  var T = function (k) { return UI[lang][k] || k; };
  var L = function (o) { return o ? (o[lang] || o.en) : ''; };

  var ROUTES = ['profile', 'projects', 'talks', 'contact'];
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- terrain ---------- */
  var terrain = Terrain.init(document.getElementById('terrain'), { seed: 21, palette: 'topo' });
  var thumbs = [];

  /* ---------- rendering ---------- */
  function renderStatic() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = T(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang;
    $('.skip').textContent = T('skip');

    $('#tagline').innerHTML = D.tagline[lang].map(esc).join('<span class="sep" aria-hidden="true"></span>');

    $('#about').innerHTML = D.about[lang].map(function (p, i) { return '<p' + (i === 0 ? ' class="lead"' : '') + '>' + esc(p) + '</p>'; }).join('');
    $('#dossier').innerHTML = D.dossier.map(function (r) { return '<div><dt>' + esc(L(r.k)) + '</dt><dd>' + esc(L(r.v)) + '</dd></div>'; }).join('');
    $('#toolkit').innerHTML = D.toolkit.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');

    $('#stats').innerHTML =
      stat(D.projects.length, T('s_projects')) +
      stat(D.talks.length, T('s_talks')) +
      '<div class="stat"><b class="num">' + esc(T('s_lead_v')) + '</b><span class="label">' + esc(T('s_lead')) + '</span></div>';

    // contact
    var mail = $('#mail'); mail.href = 'mailto:' + D.email; mail.textContent = D.email;
    $('#linkedin').href = D.linkedin; $('#cv').href = D.cv;
    var big = $('.contact-big'); if (lang === 'es') big.classList.add('single'); else big.classList.remove('single');

    renderProjects(currentFilter);
    renderTalks();
    updateHint();
  }

  function stat(n, label) { return '<div class="stat"><b class="num" data-count="' + n + '">' + n + '</b><span class="label">' + esc(label) + '</span></div>'; }

  var currentFilter = 'all';
  function renderProjects(filter) {
    currentFilter = filter;
    var tags = ['all'].concat(Object.keys(D.tags));
    $('#filters').innerHTML = tags.map(function (t) {
      return '<button type="button" data-filter="' + t + '" aria-pressed="' + (t === filter) + '">' + esc(t === 'all' ? T('all') : L(D.tags[t])) + '</button>';
    }).join('');

    thumbs.forEach(function (t) { t.stop(); }); thumbs = [];
    var list = D.projects.filter(function (p) { return filter === 'all' || p.tag === filter; });
    $('#cards').innerHTML = list.map(function (p, i) {
      var link = p.link ? '<a class="btn btn-sm" href="' + esc(p.link.url) + '" target="_blank" rel="noopener"><span>' + esc(L(p.link.label)) + '</span>' + ARROW + '</a>' : '';
      return '<article class="card' + (p.featured && filter === 'all' ? ' featured' : '') + '" data-tag="' + p.tag + '">' +
        '<div class="card-media"><canvas aria-hidden="true"></canvas><span class="tag label">' + esc(L(D.tags[p.tag])) + (p.year ? ' · ' + p.year : '') + '</span></div>' +
        '<div class="card-body">' +
          '<p class="venue label">' + esc(L(p.venue)) + '</p>' +
          '<h3>' + esc(L(p.title)) + '</h3>' +
          '<p class="blurb" id="b' + i + '">' + esc(L(p.blurb)) + '</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="more" aria-expanded="false" aria-controls="b' + i + '">' + esc(T('more')) + '</button>' + link +
          '</div>' +
        '</div></article>';
    }).join('');

    $$('#cards .card').forEach(function (card, i) {
      var seed = D.projects.indexOf(list[i]) + 3;
      var th = Terrain.thumb($('canvas', card), seed, function () { return body.getAttribute('data-palette'); });
      thumbs.push(th);
      card.addEventListener('mouseenter', th.start); card.addEventListener('mouseleave', th.stop);
      card.addEventListener('focusin', th.start); card.addEventListener('focusout', th.stop);
    });
    requestAnimationFrame(function () { thumbs.forEach(function (t) { t.redraw(); }); });
  }

  function renderTalks() {
    var KIND = { poster: 'poster', talk: 'talk', workshop: 'workshop' };
    $('#talks-list').innerHTML = D.talks.map(function (t, i) {
      var items = t.items.map(function (it) {
        return '<li><span class="kind kind-' + it.kind + '">' + esc(T(KIND[it.kind])) + '</span><span class="ttl">' + esc(L(it.title)) + '</span></li>';
      }).join('');
      return '<li class="talk"><span class="talk-no" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div class="talk-main"><h3>' + esc(L(t.event)) + '</h3><ul>' + items + '</ul></div>' +
        (t.link ? '<a class="round" href="' + esc(t.link) + '" target="_blank" rel="noopener" aria-label="' + esc(T('open') + ': ' + L(t.event)) + '">' + ARROW + '</a>' : '') +
        '</li>';
    }).join('');
  }

  /* ---------- router + PES-style menu ---------- */
  var items = $$('.menu-item');
  var active = 0;
  var HINT = { profile: 'h_profile', projects: 'h_projects', talks: 'h_talks', contact: 'h_contact' };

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
    document.title = (name === 'home' ? 'Johan Ibarra' : T('m_' + name) + ' — Johan Ibarra') + ' — Geoscientist · GIS · Remote Sensing';
    if (name === 'home') {
      if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.screen')) setActive(active, true);
    } else {
      var idx = ROUTES.indexOf(name); setActive(idx, false);
      var el = document.getElementById(name);
      setTimeout(function () { el.focus({ preventScroll: true }); countUp(el); $('.screen-body', el).scrollTop = 0; }, 60);
    }
  }
  window.addEventListener('hashchange', route);

  items.forEach(function (el, i) {
    el.addEventListener('mouseenter', function () { setActive(i, false); });
    el.addEventListener('focus', function () { setActive(i, false); });
  });

  document.addEventListener('keydown', function (e) {
    var screen = body.getAttribute('data-screen');
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'Escape') {
      if (!$('#layers').hidden) { toggleLayers(false); return; }
      if (screen !== 'home') { location.hash = '#/'; }
      return;
    }
    if (screen !== 'home') return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setActive(active + 1, true); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setActive(active - 1, true); }
    else if (e.key === 'Enter' && document.activeElement === document.body) { items[active].click(); }
  });

  /* count-up for the stats when the profile opens */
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

  /* ---------- delegated UI events ---------- */
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-filter]');
    if (f) { renderProjects(f.getAttribute('data-filter')); return; }
    var m = e.target.closest('.more');
    if (m) {
      var card = m.closest('.card'), open = card.classList.toggle('open');
      m.setAttribute('aria-expanded', open); m.textContent = open ? T('less') : T('more');
    }
  });

  /* language */
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('lang', lang); } catch (e) {}
      syncLang(); renderStatic();
    });
  });
  function syncLang() { $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); }); }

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
      var pal = Terrain.palettes[name];
      document.documentElement.style.setProperty('--bg', pal.bg);
      document.querySelector('meta[name="theme-color"]').setAttribute('content', pal.bg);
      thumbs.forEach(function (t) { t.redraw(); });
      try { localStorage.setItem('palette', name); } catch (e) {}
    });
  });
  try {
    var sp = localStorage.getItem('palette');
    if (sp && Terrain.palettes[sp]) { var btn = $('[data-palette="' + sp + '"]', $('#layers')); if (btn) btn.click(); }
  } catch (e) {}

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
    var metersPerPx = DEG_PER_PX * 111320 / z / 1000;   // km per px
    var target = 110 * metersPerPx;                       // km under ~110 px
    var pow = Math.pow(10, Math.floor(Math.log10(target)));
    var n = [1, 2, 5, 10].map(function (m) { return m * pow; }).filter(function (v) { return v <= target; }).pop() || pow;
    var txt = n >= 1 ? Math.round(n) + ' km' : Math.round(n * 1000) + ' m';
    var wpx = Math.round(n / metersPerPx);
    var key = txt + wpx;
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
