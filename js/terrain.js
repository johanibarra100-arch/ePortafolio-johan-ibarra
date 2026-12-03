/* ------------------------------------------------------------------
   terrain.js — animated contour lines (marching squares) over a
   drifting noise "elevation" field, plus graticule and a satellite
   swath rendered in false colour. No dependencies.
------------------------------------------------------------------- */
(function (global) {
  'use strict';

  /* ---------- palettes ---------- */
  var PALETTES = {
    topo: {
      bg: '#04100e',
      base: ['#17645a', '#2fbfa8', '#f4b43a'],      // low -> mid -> high elevation
      swath: ['#b0245f', '#ff4d8d', '#ffe3ee'],     // false colour inside the swath
      accent: '#f4b43a', second: '#2fbfa8'
    },
    thermal: {
      bg: '#0b0713',
      base: ['#2c1b72', '#d6336c', '#ffc857'],
      swath: ['#0f6a80', '#27c4e0', '#e0fbff'],
      accent: '#ff5c8a', second: '#ffc857'
    },
    paper: {
      light: true, grid: '20,40,36',
      bg: '#f3efe4',
      base: ['#1f6f66', '#7d6a2c', '#b4531a'],
      swath: ['#7a1f5c', '#d6336c', '#f0a3c0'],
      accent: '#b4531a', second: '#1f6f66'
    },
    night: {
      bg: '#040a12',
      base: ['#0b3558', '#2f8fcf', '#e6f4ff'],
      swath: ['#a85d0c', '#ffa733', '#fff0d6'],
      accent: '#5cc8ff', second: '#ffa733'
    }
  };

  function hex(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }
  function ramp(stops, t) {
    var s = t < 0.5 ? [stops[0], stops[1], t * 2] : [stops[1], stops[2], (t - 0.5) * 2];
    var a = hex(s[0]), b = hex(s[1]), k = s[2];
    return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)];
  }
  var styleCache = {};
  function styles(name, n) {
    var key = name + ':' + n;
    if (styleCache[key]) return styleCache[key];
    var p = PALETTES[name], out = [[], []];
    for (var k = 0; k < n; k++) {
      var t = n > 1 ? k / (n - 1) : 0;
      var a = ramp(p.base, t), b = ramp(p.swath, t);
      out[0].push(a.join(','));
      out[1].push(b.join(','));
    }
    styleCache[key] = out;
    return out;
  }

  /* ---------- noise ---------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeNoise(seed) {
    var r = rng(seed), p = new Uint8Array(256), v = new Float32Array(256), i, j, t;
    for (i = 0; i < 256; i++) { p[i] = i; v[i] = r(); }
    for (i = 255; i > 0; i--) { j = (r() * (i + 1)) | 0; t = p[i]; p[i] = p[j]; p[j] = t; }
    var perm = new Uint8Array(512);
    for (i = 0; i < 512; i++) perm[i] = p[i & 255];
    function h(x, y, z) { return v[perm[perm[perm[x & 255] + (y & 255)] + (z & 255)]]; }
    function n3(x, y, z) {
      var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
      var xf = x - xi, yf = y - yi, zf = z - zi;
      xf = xf * xf * (3 - 2 * xf); yf = yf * yf * (3 - 2 * yf); zf = zf * zf * (3 - 2 * zf);
      var a = h(xi, yi, zi), b = h(xi + 1, yi, zi), c = h(xi, yi + 1, zi), d = h(xi + 1, yi + 1, zi);
      var e = h(xi, yi, zi + 1), f = h(xi + 1, yi, zi + 1), g = h(xi, yi + 1, zi + 1), q = h(xi + 1, yi + 1, zi + 1);
      var x1 = a + (b - a) * xf, x2 = c + (d - c) * xf, x3 = e + (f - e) * xf, x4 = g + (q - g) * xf;
      var y1 = x1 + (x2 - x1) * yf, y2 = x3 + (x4 - x3) * yf;
      return y1 + (y2 - y1) * zf;
    }
    return function fbm(x, y, z) {
      var s = 0, a = 0.5, f = 1;
      for (var o = 0; o < 4; o++) { s += a * n3(x * f, y * f, z * f); f *= 2; a *= 0.5; }
      return s / 0.9375;
    };
  }

  /* ---------- field + marching squares ---------- */
  function field(o, x, y) {
    var zx = (x - o.cx) / o.zoom + o.cx, zy = (y - o.cy) / o.zoom + o.cy;
    var v = o.noise(zx * o.fx + o.ox, zy * o.fx + o.oy, o.t);
    v = 0.5 + (v - 0.5) * 1.45;
    var b = o.bump;
    if (b && b.a > 0.001) {
      var dx = x - b.x, dy = y - b.y;
      v += b.a * Math.exp(-(dx * dx + dy * dy) / (2 * b.r * b.r));
    }
    return v;
  }

  var grid = new Float32Array(0);
  var buckets = [];

  function render(ctx, w, h, o) {
    var cs = o.cell, cols = Math.ceil(w / cs) + 1, rows = Math.ceil(h / cs) + 1;
    var n = o.levels, lo = o.lo, step = o.step, i, j, k, s;
    var pal = PALETTES[o.palette];

    if (grid.length < cols * rows) grid = new Float32Array(cols * rows);
    ctx.fillStyle = o.transparent ? 'rgba(0,0,0,0)' : pal.bg;
    if (o.transparent) ctx.clearRect(0, 0, w, h); else ctx.fillRect(0, 0, w, h);

    /* graticule */
    if (o.grid) {
      var gs = 120 * o.zoom;
      ctx.strokeStyle = 'rgba(' + (pal.grid || '255,255,255') + ',' + (pal.light ? 0.07 : 0.055) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      var gx0 = o.cx - Math.ceil(o.cx / gs) * gs;
      for (var gx = gx0; gx < w; gx += gs) { ctx.moveTo(Math.round(gx) + 0.5, 0); ctx.lineTo(Math.round(gx) + 0.5, h); }
      var gy0 = o.cy - Math.ceil(o.cy / gs) * gs;
      for (var gy = gy0; gy < h; gy += gs) { ctx.moveTo(0, Math.round(gy) + 0.5); ctx.lineTo(w, Math.round(gy) + 0.5); }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(' + (pal.grid || '255,255,255') + ',' + (pal.light ? 0.2 : 0.16) + ')';
      ctx.beginPath();
      for (gx = gx0; gx < w; gx += gs) for (gy = gy0; gy < h; gy += gs) {
        var px = Math.round(gx) + 0.5, py = Math.round(gy) + 0.5;
        ctx.moveTo(px - 4, py); ctx.lineTo(px + 4, py); ctx.moveTo(px, py - 4); ctx.lineTo(px, py + 4);
      }
      ctx.stroke();
    }

    if (o.contours === false) return;

    /* sample the field once per grid node */
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) grid[j * cols + i] = field(o, i * cs, j * cs);

    /* swath geometry */
    var sx = o.swath ? o.swath.x : -1e9, sw = o.swath ? o.swath.w : 0;

    for (k = 0; k < n * 2; k++) { if (!buckets[k]) buckets[k] = []; buckets[k].length = 0; }

    for (j = 0; j < rows - 1; j++) {
      var y0 = j * cs, y1 = y0 + cs;
      for (i = 0; i < cols - 1; i++) {
        var a = grid[j * cols + i], b = grid[j * cols + i + 1];
        var c = grid[(j + 1) * cols + i + 1], d = grid[(j + 1) * cols + i];
        var mn = Math.min(a, b, c, d), mx = Math.max(a, b, c, d);
        var k0 = Math.max(0, Math.ceil((mn - lo) / step)), k1 = Math.min(n - 1, Math.floor((mx - lo) / step));
        if (k0 > k1) continue;
        var x0 = i * cs, x1 = x0 + cs;
        var inS = (x0 + cs / 2 >= sx && x0 + cs / 2 <= sx + sw) ? 1 : 0;
        for (k = k0; k <= k1; k++) {
          var v = lo + k * step;
          var idx = (a > v ? 8 : 0) | (b > v ? 4 : 0) | (c > v ? 2 : 0) | (d > v ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          var arr = buckets[k * 2 + inS];
          // edge points (computed lazily through small closures avoided for speed)
          var tx, ty, bx, by, rx, ry, lx, ly;
          tx = x0 + cs * (v - a) / ((b - a) || 1e-6); ty = y0;           // top
          rx = x1; ry = y0 + cs * (v - b) / ((c - b) || 1e-6);            // right
          bx = x0 + cs * (v - d) / ((c - d) || 1e-6); by = y1;            // bottom
          lx = x0; ly = y0 + cs * (v - a) / ((d - a) || 1e-6);            // left
          switch (idx) {
            case 1: case 14: arr.push(lx, ly, bx, by); break;
            case 2: case 13: arr.push(bx, by, rx, ry); break;
            case 3: case 12: arr.push(lx, ly, rx, ry); break;
            case 4: case 11: arr.push(tx, ty, rx, ry); break;
            case 6: case 9: arr.push(tx, ty, bx, by); break;
            case 7: case 8: arr.push(tx, ty, lx, ly); break;
            case 5:
            case 10: {
              var centre = (a + b + c + d) / 4 > v;
              var joinTL = (idx === 5) ? centre : !centre;
              if (joinTL) arr.push(lx, ly, tx, ty, bx, by, rx, ry);
              else arr.push(tx, ty, rx, ry, lx, ly, bx, by);
              break;
            }
          }
        }
      }
    }

    var st = styles(o.palette, n);
    ctx.lineCap = 'round';
    for (k = 0; k < n; k++) {
      var isIndex = (k % 5 === 0);
      var t = n > 1 ? k / (n - 1) : 0;
      for (s = 0; s < 2; s++) {
        var seg = buckets[k * 2 + s];
        if (!seg.length) continue;
        var alpha = isIndex ? 0.95 : 0.42 + 0.2 * t;
        ctx.strokeStyle = 'rgba(' + st[s][k] + ',' + alpha + ')';
        ctx.lineWidth = (isIndex ? 1.5 : 0.8) * (o.lineScale || 1);
        ctx.beginPath();
        for (i = 0; i < seg.length; i += 4) { ctx.moveTo(seg[i], seg[i + 1]); ctx.lineTo(seg[i + 2], seg[i + 3]); }
        ctx.stroke();
      }
    }

    /* swath chrome: translucent band + leading scan line */
    if (o.swath) {
      var sc = hex(pal.swath[1]);
      var g = ctx.createLinearGradient(sx, 0, sx + sw, 0);
      g.addColorStop(0, 'rgba(' + sc.join(',') + ',0)');
      g.addColorStop(1, 'rgba(' + sc.join(',') + ',0.10)');
      ctx.fillStyle = g;
      ctx.fillRect(sx, 0, sw, h);
      ctx.strokeStyle = 'rgba(' + sc.join(',') + ',0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(Math.round(sx + sw) + 0.5, 0); ctx.lineTo(Math.round(sx + sw) + 0.5, h); ctx.stroke();
    }
  }

  /* ---------- full-screen controller ---------- */
  function init(canvas, opts) {
    opts = opts || {};
    var ctx = canvas.getContext('2d');
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var S = {
      palette: opts.palette || 'topo',
      layers: { contours: true, grid: true, swath: true },
      zoom: 1, zoomTarget: 1,
      noise: makeNoise(opts.seed || 7),
      w: 0, h: 0, dpr: 1,
      pointer: null, bump: { x: 0, y: 0, r: 230, a: 0 }, bumpTarget: 0,
      last: 0, running: true
    };

    function resize() {
      S.dpr = Math.min(global.devicePixelRatio || 1, 1.5);
      S.w = global.innerWidth; S.h = global.innerHeight;
      canvas.width = Math.round(S.w * S.dpr); canvas.height = Math.round(S.h * S.dpr);
      canvas.style.width = S.w + 'px'; canvas.style.height = S.h + 'px';
      ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
      draw(performance.now(), true);
    }

    var params = function (now) {
      var small = S.w < 700;
      return {
        noise: S.noise, palette: S.palette,
        cell: small ? 18 : 14, levels: 16, lo: 0.2, step: 0.04,
        fx: 1 / 330, ox: 11.3, oy: 4.7,
        t: reduce ? 3.1 : 3.1 + now * 0.000055,
        zoom: S.zoom, cx: S.w / 2, cy: S.h / 2,
        bump: S.bump,
        grid: S.layers.grid, contours: S.layers.contours,
        swath: S.layers.swath ? { x: (reduce ? S.w * 0.58 : ((now * 0.045) % (S.w + 520)) - 260), w: 200 } : null
      };
    };

    function draw(now, force) {
      render(ctx, S.w, S.h, params(now));
    }

    function frame(now) {
      if (!S.running) return;
      requestAnimationFrame(frame);
      if (now - S.last < 33) return; // ~30 fps is plenty for slow drift
      S.last = now;
      // ease zoom and pointer bump
      S.zoom += (S.zoomTarget - S.zoom) * 0.12;
      if (Math.abs(S.zoomTarget - S.zoom) < 0.0008) S.zoom = S.zoomTarget;
      S.bump.a += (S.bumpTarget - S.bump.a) * 0.08;
      if (S.pointer) { S.bump.x += (S.pointer.x - S.bump.x) * 0.15; S.bump.y += (S.pointer.y - S.bump.y) * 0.15; }
      draw(now);
      if (opts.onFrame) opts.onFrame(S);
    }

    function kick() { if (reduce) draw(performance.now(), true); }

    global.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      S.running = !document.hidden && !reduce;
      if (S.running) requestAnimationFrame(frame);
    });
    resize();
    if (!reduce) requestAnimationFrame(frame);

    return {
      state: S,
      setPalette: function (name) { if (PALETTES[name]) { S.palette = name; kick(); } },
      setLayer: function (name, on) { S.layers[name] = !!on; kick(); },
      zoomBy: function (f) { S.zoomTarget = Math.max(0.55, Math.min(3.2, S.zoomTarget * f)); if (reduce) { S.zoom = S.zoomTarget; kick(); } },
      resetZoom: function () { S.zoomTarget = 1; if (reduce) { S.zoom = 1; kick(); } },
      setPointer: function (x, y) {
        if (x == null) { S.pointer = null; S.bumpTarget = 0; return; }
        if (!S.pointer) { S.bump.x = x; S.bump.y = y; }
        S.pointer = { x: x, y: y }; S.bumpTarget = 0.24;
      },
      sample: function (x, y) { var o = params(performance.now()); o.bump = null; return field(o, x, y); },
      palettes: PALETTES
    };
  }

  /* ---------- small card thumbnails ---------- */
  function thumb(canvas, seed, getPalette) {
    var ctx = canvas.getContext('2d');
    var noise = makeNoise(seed * 977 + 13);
    var raf = 0, t0 = 0, hot = false;
    function size() {
      var dpr = Math.min(global.devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect();
      var w = Math.max(40, Math.round(r.width)), h = Math.max(40, Math.round(r.height));
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return [w, h];
    }
    var dims = [0, 0];
    function paint(t) {
      if (!dims[0]) dims = size();
      render(ctx, dims[0], dims[1], {
        noise: noise, palette: getPalette(), cell: 7, levels: 13, lo: 0.24, step: 0.04,
        fx: 1 / 120, ox: seed * 3.1, oy: seed * 1.7, t: t, zoom: 1, cx: dims[0] / 2, cy: dims[1] / 2,
        grid: false, contours: true, swath: null, lineScale: 0.9
      });
    }
    function loop(now) { if (!hot) return; paint(1 + (now - t0) * 0.00035); raf = requestAnimationFrame(loop); }
    return {
      redraw: function () { dims = [0, 0]; paint(1); },
      start: function () { if (hot) return; var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches; if (reduce) return; hot = true; t0 = performance.now(); raf = requestAnimationFrame(loop); },
      stop: function () { hot = false; cancelAnimationFrame(raf); }
    };
  }

  global.Terrain = { init: init, thumb: thumb, palettes: PALETTES };
})(window);
