// Prueba "cosas impresionantes": index.html?u=1..15 activa una idea sobre la web real.
(function () {
  var U = +(new URLSearchParams(location.search).get('u') || 0);
  if (!U) return;
  var D = document, R = D.documentElement, RED = '#FF2D20', INK = '#121212', CREAM = '#F1ECE3';
  var NM = ['Cara de partículas', 'Retrato en semitono', 'Lupa de rayos X', 'Cápsula líquida', 'Titular cosido', 'Fotos líquidas', 'Especialidades con física', 'Cortina de hilos', 'Entrar por la O', 'Scroll con inercia', 'Anillo 3D', 'Letras que se apartan', 'Linterna', 'Hilo que vibra', 'Túnel de proyectos'];

  function css(t) { var s = D.createElement('style'); s.textContent = t; D.head.appendChild(s); }
  function el(tag, cls, html, parent) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (parent || D.body).appendChild(e); return e; }
  function seen(nodes, fn, th) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }); }, { threshold: th || .5 }); nodes.forEach(function (n) { io.observe(n); }); }
  function hint(t) { var h = el('p', 'u-hint', t); setTimeout(function () { h.classList.add('off'); }, 5000); }
  function canvas(z) {
    var c = el('canvas', 'u-cv'); c.setAttribute('aria-hidden', 'true'); c.style.zIndex = z || 45; var x = c.getContext('2d'), o = { c: c, x: x, w: 0, h: 0, d: 1 };
    function sz() { o.d = Math.min(2, devicePixelRatio || 1); o.w = innerWidth; o.h = innerHeight; c.width = o.w * o.d; c.height = o.h * o.d; x.setTransform(o.d, 0, 0, o.d, 0, 0); }
    sz(); addEventListener('resize', sz); return o;
  }
  // Puntero: ratón o dedo (también mientras se hace scroll en el móvil).
  var P = { x: -999, y: -999, on: false, t: 0 };
  function setP(x, y) { P.x = x; P.y = y; P.on = true; P.t = performance.now(); }
  addEventListener('pointermove', function (e) { setP(e.clientX, e.clientY); }, { passive: true });
  addEventListener('pointerdown', function (e) { setP(e.clientX, e.clientY); }, { passive: true });
  addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) setP(t.clientX, t.clientY); }, { passive: true });
  D.addEventListener('mouseleave', function () { P.on = false; });
  function idle() { return performance.now() - P.t > 2500; }
  function img(src) { return new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = src; }); }

  css('.u-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}' +
    '.u-hint{position:fixed;left:50%;top:calc(136px + var(--vvt,0px));z-index:300;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 2 * var(--side));padding:8px 16px;border-radius:999px;background:' + INK + ';color:' + CREAM + ';font:600 13px/20px var(--f-text);text-align:center;box-shadow:0 8px 32px -12px rgb(0 0 0/.6);transition:opacity .4s;pointer-events:none}.u-hint.off{opacity:0}' +
    '.u-pk{position:fixed;left:50%;top:calc(80px + var(--vvt,0px));z-index:250;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:' + RED + ';color:' + INK + ';font:800 12px/1 var(--f-text);letter-spacing:.06em;text-transform:uppercase;box-shadow:0 8px 32px -12px rgb(0 0 0/.6);white-space:nowrap}.u-pk a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:inherit;text-decoration:none;font-size:18px}.u-pk span{padding:0 4px}');
  var pk = D.createElement('nav'); pk.className = 'u-pk'; pk.setAttribute('aria-label', 'Versiones');
  function go(n) { return location.pathname + '?u=' + ((n + 14) % 15 + 1); }
  pk.innerHTML = '<a href="' + go(U - 1) + '" aria-label="Anterior">‹</a><span>' + U + '/15 · ' + NM[U - 1] + '</span><a href="' + go(U + 1) + '" aria-label="Siguiente">›</a>';
  if (D.body) D.body.appendChild(pk); else D.addEventListener('DOMContentLoaded', function () { D.body.appendChild(pk); });

  function ready(f) { var r = function () { (D.fonts ? D.fonts.ready : Promise.resolve()).then(function () { setTimeout(f, 200); }); }; if (D.readyState === 'complete') r(); else addEventListener('load', r); }

  // Foto de la portada: devuelve el rectángulo visible de la cápsula y de la imagen.
  function face() { var f = D.querySelector('.face6'), i = f && f.querySelector('img'); return f && i ? { f: f, i: i } : null; }
  function clipCaps(x, fr) { var r = Math.min(fr.height / 2, fr.width / 2, parseFloat(getComputedStyle(face().f).borderRadius) || 999); x.beginPath(); x.roundRect(fr.left, fr.top, fr.width, fr.height, r); x.clip(); }
  function sampler(im, W) { var H = Math.round(W * im.naturalHeight / im.naturalWidth), c = D.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H); return { w: W, h: H, d: x.getImageData(0, 0, W, H).data }; }

  ready(function () {
    // Lienzos dentro de la cápsula pequeña y dentro de la foto grande del zoom, para que el recorte sea el suyo.
    function hosts() {
      var out = [], f = face(), z = D.querySelector('.fz');
      if (f) out.push({ box: f.f, im: f.i });
      if (z && z.querySelector('img')) out.push({ box: z, im: z.querySelector('img') });
      out.forEach(function (h) {
        h.im.style.opacity = 0; var c = D.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none'; h.box.appendChild(c); h.c = c; h.x = c.getContext('2d');
      });
      return out;
    }
    function fit(h) { var d = Math.min(2, devicePixelRatio || 1), w = h.box.clientWidth, hh = h.box.clientHeight; if (h.c.width !== Math.round(w * d) || h.c.height !== Math.round(hh * d)) { h.c.width = Math.round(w * d); h.c.height = Math.round(hh * d); } h.x.setTransform(d, 0, 0, d, 0, 0); h.w = w; h.h = hh; var br = h.box.getBoundingClientRect(), ir = h.im.getBoundingClientRect(); h.sx = br.width / w || 1; h.ir = { l: (ir.left - br.left) / h.sx, t: (ir.top - br.top) / h.sx, w: ir.width / h.sx, h: ir.height / h.sx }; h.px = (P.x - br.left) / h.sx; h.py = (P.y - br.top) / h.sx; h.vis = br.bottom > 0 && br.top < innerHeight && +getComputedStyle(h.box).opacity > 0; }

    // 1. Tu cara hecha de partículas: se dispersan con el dedo o el ratón y vuelven a su sitio.
    if (U === 1) {
      var H1 = hosts(); if (!H1.length) return;
      img(H1[0].im.currentSrc || H1[0].im.src).then(function (im) {
        var S = sampler(im, 110);
        H1.forEach(function (h) { h.pts = []; for (var y = 0; y < S.h; y++) for (var x = 0; x < S.w; x++) { var k = (y * S.w + x) * 4; if (S.d[k + 3] < 100) continue; h.pts.push({ u: (x + .5) / S.w, v: (y + .5) / S.h, l: (S.d[k] + S.d[k + 1] + S.d[k + 2]) / 765, x: Math.random() * 2000 - 500, y: Math.random() * 1600 - 400, vx: 0, vy: 0 }); } });
        (function f() {
          H1.forEach(function (h) {
            fit(h); var x = h.x; x.clearRect(0, 0, h.w, h.h); if (!h.vis) return;
            var cell = h.ir.w / S.w, R2 = Math.max(50, h.w * .14), on = P.on;
            h.pts.forEach(function (p) {
              var tx = h.ir.l + p.u * h.ir.w, ty = h.ir.t + p.v * h.ir.h, dx = p.x - h.px, dy = p.y - h.py, d2 = dx * dx + dy * dy;
              if (on && d2 < R2 * R2) { var dd = Math.sqrt(d2) || 1, fo = (1 - dd / R2) * R2 * .12; p.vx += dx / dd * fo; p.vy += dy / dd * fo; }
              p.vx += (tx - p.x) * .05; p.vy += (ty - p.y) * .05; p.vx *= .84; p.vy *= .84; p.x += p.vx; p.y += p.vy;
              var g = Math.round(18 + p.l * 223); x.fillStyle = 'rgb(' + g + ',' + (g - 5) + ',' + (g - 14) + ')';
              var s = Math.max(.6, cell * (.55 + .4 * p.l)); x.fillRect(p.x - s / 2, p.y - s / 2, s, s);
            });
          });
          requestAnimationFrame(f);
        })();
      });
      hint('Pasa el dedo o el ratón por tu cara');
    }

    // 2. Retrato en semitono: puntos de imprenta que crecen y se encienden bajo el dedo.
    if (U === 2) {
      var H2 = hosts(); if (!H2.length) return;
      img(H2[0].im.currentSrc || H2[0].im.src).then(function (im) {
        var S = sampler(im, 240), t = 0;
        (function f() {
          t += .03;
          H2.forEach(function (h) {
            fit(h); var x = h.x; x.clearRect(0, 0, h.w, h.h); if (!h.vis) return;
            var step = Math.max(4, Math.min(11, h.w / 50)), R2 = Math.max(60, h.w * .18), ir = h.ir;
            for (var yy = step / 2; yy < h.h; yy += step) for (var xx = step / 2; xx < h.w; xx += step) {
              var u = (xx - ir.l) / ir.w, v = (yy - ir.t) / ir.h; if (u < 0 || v < 0 || u >= 1 || v >= 1) continue;
              var k = ((v * S.h | 0) * S.w + (u * S.w | 0)) * 4; if (S.d[k + 3] < 60) continue;
              var dark = 1 - (S.d[k] + S.d[k + 1] + S.d[k + 2]) / 765, dx = xx - h.px, dy = yy - h.py, near = P.on ? Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / R2) : 0;
              var r = step * .56 * Math.min(1, Math.sqrt(dark) * (1 + near) + .05) * (1 + .06 * Math.sin(t + xx * .03 + yy * .02));
              if (r < .35) continue; x.beginPath(); x.arc(xx, yy, r, 0, 6.283); x.fillStyle = near > .05 ? CREAM : INK; x.fill();
            }
          });
          requestAnimationFrame(f);
        })();
      });
      hint('Pasa el dedo o el ratón por tu cara');
    }

    // 3. Lupa de rayos X: lo que hay debajo del diseño (cajas, medidas, tipografía) se ve a través de la lente.
    if (U === 3) {
      css('.u-xr{position:fixed;inset:0;z-index:230;pointer-events:none;-webkit-backdrop-filter:grayscale(1) invert(1) contrast(1.2);backdrop-filter:grayscale(1) invert(1) contrast(1.2);clip-path:circle(var(--r) at var(--x) var(--y))}.u-xr i{position:absolute;outline:1px solid ' + RED + ';background:rgb(255 45 32 / .06)}.u-xr i span{position:absolute;left:-1px;bottom:100%;padding:1px 4px;background:' + RED + ';color:' + INK + ';font:800 10px/14px ui-monospace,Menlo,monospace;white-space:nowrap}' +
        '.u-ring{position:fixed;z-index:231;pointer-events:none;width:calc(var(--r) * 2);height:calc(var(--r) * 2);margin:calc(var(--r) * -1) 0 0 calc(var(--r) * -1);border-radius:50%;box-shadow:0 0 0 3px ' + RED + ',0 24px 64px -16px rgb(0 0 0/.6);left:var(--x);top:var(--y)}');
      var xr = el('div', 'u-xr'), rg = el('div', 'u-ring'), Q = 'header, header a, .s6, .facts6 li, .acts6 a, #sayh, .say p, .map h2, .ring .nd b, .cen, .pj h2, .pj .go, .pj .fl, .pj .top .m, .ab h2, .ab .lead, .ab h3, .ct h2, .ct p, .links a, .totop';
      var cx = innerWidth / 2, cy = innerHeight / 2, rr = Math.min(130, innerWidth * .32), last = 0;
      [xr, rg].forEach(function (e) { e.style.setProperty('--r', rr + 'px'); });
      function boxes() {
        xr.innerHTML = ''; D.querySelectorAll(Q).forEach(function (e) {
          var r = e.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return; var s = getComputedStyle(e);
          var t = e.matches('a,button') ? Math.round(r.width) + '×' + Math.round(r.height) : e.tagName.toLowerCase() + ' ' + parseFloat(s.fontSize) + '/' + (parseFloat(s.lineHeight) || '') + ' ' + s.fontWeight;
          var b = el('i', '', '<span>' + t + '</span>', xr); b.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
        });
      }
      (function f(now) {
        var tx, ty; if (idle()) { tx = innerWidth * (.5 + .3 * Math.sin(now / 1400)); ty = innerHeight * (.5 + .22 * Math.sin(now / 1100)); } else { tx = P.x; ty = P.y; }
        cx += (tx - cx) * .15; cy += (ty - cy) * .15;
        [xr, rg].forEach(function (e) { e.style.setProperty('--x', cx + 'px'); e.style.setProperty('--y', cy + 'px'); });
        if (now - last > 120) { last = now; boxes(); }
        requestAnimationFrame(f);
      })(0);
      hint('Mueve el dedo o el ratón: la lupa enseña cómo está construida');
    }

    // 4. La cápsula roja de tu foto se vuelve líquida y sigue al dedo, fundiéndose con ella.
    if (U === 4) {
      var hero = D.getElementById('hero'), F4 = face(); if (!hero || !F4) return;
      css('#hero{position:relative}#hero .hin{position:relative;z-index:2}.u-goo{position:absolute;inset:0;z-index:1;pointer-events:none;filter:url(#u-goo);overflow:hidden}.u-goo i{position:absolute;left:0;top:0;border-radius:50%;background:' + RED + '}');
      D.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="u-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/></filter></svg>');
      var g = el('div', 'u-goo', '', hero), B = [], n = 7;
      for (var i = 0; i < n; i++) { var b = el('i', '', '', g), s = 120 - i * 12; b.style.width = b.style.height = s + 'px'; B.push({ e: b, s: s, x: 0, y: 0 }); }
      var anchor = el('i', '', '', g);
      (function f(now) {
        var hr = hero.getBoundingClientRect(), fr = F4.f.getBoundingClientRect();
        var ax = fr.left + fr.width / 2 - hr.left, ay = fr.top + fr.height / 2 - hr.top;
        anchor.style.cssText = 'width:' + fr.width + 'px;height:' + fr.height + 'px;border-radius:999px;transform:translate(' + (ax - fr.width / 2) + 'px,' + (ay - fr.height / 2) + 'px)';
        var tx, ty; if (idle() || !P.on) { tx = ax + Math.sin(now / 900) * 160; ty = ay + Math.cos(now / 1300) * 120; } else { tx = P.x - hr.left; ty = P.y - hr.top; }
        B.forEach(function (b, i) { var k = .16 - i * .018; b.x += (tx - b.x) * k; b.y += (ty - b.y) * k; b.e.style.transform = 'translate(' + (b.x - b.s / 2) + 'px,' + (b.y - b.s / 2) + 'px)'; });
        requestAnimationFrame(f);
      })(0);
      hint('Mueve el dedo o el ratón cerca de tu foto');
    }

    // 5. "Diseño la interfaz y también la construyo." se cose con hilo rojo y luego se rellena.
    if (U === 5) {
      var h5 = D.getElementById('sayh'); if (!h5) return;
      css('#sayh .u-sw{display:block;overflow:visible;max-width:100%}#sayh .u-sw text{font-family:var(--f-display);font-weight:800;fill:transparent;stroke:' + RED + ';stroke-width:1.6;stroke-dasharray:var(--l);stroke-dashoffset:var(--l)}#sayh.u-go .u-sw text{animation:u-sew 2.6s cubic-bezier(.65,0,.35,1) forwards,u-fill .8s 2.3s forwards}@keyframes u-sew{to{stroke-dashoffset:0}}@keyframes u-fill{to{fill:currentColor;stroke-width:0}}#sayh .u-sw:nth-child(2) text{fill:transparent}#sayh.u-go .u-sw:nth-child(2) text{animation:u-sew 2.6s .4s cubic-bezier(.65,0,.35,1) forwards,u-fill2 .8s 2.7s forwards}@keyframes u-fill2{to{fill:' + RED + ';stroke-width:0}}#sayh.u-go .u-sw:nth-child(3) text{animation-delay:.8s,3.1s}');
      var cs = getComputedStyle(h5), fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || fs, ls = cs.letterSpacing;
      var lines = h5.innerHTML.split(/<br\s*\/?>/i).map(function (s) { var t = D.createElement('div'); t.innerHTML = s; return t.textContent; });
      h5.setAttribute('aria-label', lines.join(' '));
      h5.innerHTML = lines.map(function (t) { return '<svg class="u-sw" aria-hidden="true" height="' + lh + '"><text x="0" y="' + (lh * .78) + '" font-size="' + fs + '" letter-spacing="' + ls + '">' + t.replace(/&/g, '&amp;') + '</text></svg>'; }).join('');
      h5.querySelectorAll('.u-sw').forEach(function (s) { var tx = s.querySelector('text'), bb = tx.getBBox(); s.setAttribute('width', Math.ceil(bb.width + 4)); s.setAttribute('viewBox', '0 0 ' + Math.ceil(bb.width + 4) + ' ' + lh); tx.style.setProperty('--l', Math.ceil(tx.getComputedTextLength() * 6)); });
      seen([h5], function () { h5.classList.add('u-go'); }, .4);
      hint('Baja hasta "Diseño la interfaz": el titular se cose');
    }

    // 6. Fotos líquidas (WebGL): se ondulan con la velocidad del scroll y hacen ondas al tocarlas.
    if (U === 6) {
      var ims = [].slice.call(D.querySelectorAll('.pj .fl img')); if (!ims.length) return;
      var cv = el('canvas', 'u-cv'); cv.style.zIndex = 46; var gl = cv.getContext('webgl', { premultipliedAlpha: false, alpha: true }); if (!gl) return;
      css('.pj .fl img{opacity:0}');
      var vs = 'attribute vec2 p;uniform vec4 r;uniform float a;uniform vec2 s;varying vec2 uv;void main(){uv=p;vec2 q=(p-.5)*r.zw;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));vec2 c=r.xy+q;gl_Position=vec4(c.x/s.x*2.-1.,1.-c.y/s.y*2.,0,1);}';
      var fsrc = 'precision highp float;uniform sampler2D t;uniform float v,tm;uniform vec2 m;uniform vec4 r;varying vec2 uv;void main(){vec2 u=uv;u.x+=sin(u.y*9.+tm*2.)*v*.012;u.y+=sin(u.x*7.+tm*1.7)*v*.01;vec2 px=u*r.zw;float d=distance(px,m);float w=sin(d*.09-tm*9.)*exp(-d*.012)*.018;u+=normalize(px-m+.001)*w;gl_FragColor=texture2D(t,clamp(u,0.,1.));}';
      function sh(tp, src) { var s = gl.createShader(tp); gl.shaderSource(s, src); gl.compileShader(s); return s; }
      var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fsrc)); gl.linkProgram(pr); gl.useProgram(pr);
      var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]), gl.STATIC_DRAW);
      var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
      var L = {}; ['r', 'a', 's', 'v', 'tm', 'm', 't'].forEach(function (k) { L[k] = gl.getUniformLocation(pr, k); });
      var T = ims.map(function (im) { var tx = gl.createTexture(), o = { im: im, tx: tx, ok: false }; img(im.currentSrc || im.src).then(function (i) { if (!i) return; gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); o.ok = true; }); return o; });
      function sz() { var d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; gl.viewport(0, 0, cv.width, cv.height); }
      sz(); addEventListener('resize', sz);
      var ly = scrollY, vel = 0, t0 = performance.now();
      (function f(now) {
        var dy = scrollY - ly; ly = scrollY; vel += (Math.max(-40, Math.min(40, dy)) - vel) * .12;
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(L.s, innerWidth, innerHeight); gl.uniform1f(L.v, vel); gl.uniform1f(L.tm, (now - t0) / 1000);
        T.forEach(function (o) {
          if (!o.ok) return; var b = o.im.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return;
          var w = o.im.offsetWidth, h = o.im.offsetHeight, cx = b.left + b.width / 2, cy = b.top + b.height / 2, a = parseFloat(getComputedStyle(o.im.parentNode).getPropertyValue('--r')) || 0;
          gl.uniform4f(L.r, cx, cy, w, h); gl.uniform1f(L.a, a * Math.PI / 180);
          gl.uniform2f(L.m, P.on ? P.x - (cx - w / 2) : -9999, P.on ? P.y - (cy - h / 2) : -9999);
          gl.bindTexture(gl.TEXTURE_2D, o.tx); gl.drawArrays(gl.TRIANGLES, 0, 6);
        });
        requestAnimationFrame(f);
      })(t0);
      hint('Baja rápido por los proyectos y toca una foto');
    }

    // 7. Las especialidades caen como piezas con física: se pueden coger y lanzar.
    if (U === 7) {
      var ring = D.getElementById('ring'), map = D.getElementById('map'); if (!ring || !map) return;
      var names = [].map.call(ring.querySelectorAll('.nd b'), function (b) { return b.textContent; }).concat(['Diseño', 'Frontend', 'UX/UI', 'Figma', 'HTML', 'CSS']);
      css('#map{position:relative;overflow:hidden}.u-ph{position:absolute;inset:0;z-index:3}.u-ph b{position:absolute;left:0;top:0;display:grid;place-items:center;border-radius:50%;background:' + RED + ';color:' + INK + ';font:800 14px/18px var(--f-text);text-align:center;padding:8px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.u-ph b.c{background:' + CREAM + '}.u-ph b.k{background:#2a2a2a;color:' + CREAM + '}#ring{visibility:hidden}');
      var box = el('div', 'u-ph', '', map), Bs = [], drag = null, started = false;
      names.forEach(function (n, i) { var e = el('b', i % 3 === 1 ? 'c' : i % 3 === 2 ? 'k' : '', n, box), r = Math.max(46, Math.min(78, n.length * 6.5)) * (innerWidth < 760 ? .85 : 1); e.style.width = e.style.height = r * 2 + 'px'; Bs.push({ e: e, r: r, x: 0, y: 0, vx: 0, vy: 0 }); });
      function W() { return box.clientWidth; } function H() { return box.clientHeight; }
      function drop() { started = true; Bs.forEach(function (b, i) { b.x = b.r + Math.random() * (W() - 2 * b.r); b.y = -b.r - i * 90; b.vx = (Math.random() - .5) * 4; }); }
      seen([map], drop, .35);
      Bs.forEach(function (b) {
        b.e.addEventListener('pointerdown', function (e) { var r = box.getBoundingClientRect(); drag = { b: b, ox: e.clientX - r.left - b.x, oy: e.clientY - r.top - b.y, lx: e.clientX, ly: e.clientY }; b.e.setPointerCapture(e.pointerId); });
        b.e.addEventListener('pointermove', function (e) { if (!drag || drag.b !== b) return; var r = box.getBoundingClientRect(); b.x = e.clientX - r.left - drag.ox; b.y = e.clientY - r.top - drag.oy; b.vx = (e.clientX - drag.lx); b.vy = (e.clientY - drag.ly); drag.lx = e.clientX; drag.ly = e.clientY; });
        b.e.addEventListener('pointerup', function () { drag = null; });
      });
      (function f() {
        if (started) {
          var w = W(), h = H();
          Bs.forEach(function (b) { if (drag && drag.b === b) return; b.vy += .5; b.vx *= .995; b.vy *= .995; b.x += b.vx; b.y += b.vy;
            if (b.y > h - b.r) { b.y = h - b.r; b.vy *= -.45; b.vx *= .9; } if (b.x < b.r) { b.x = b.r; b.vx *= -.6; } if (b.x > w - b.r) { b.x = w - b.r; b.vx *= -.6; } });
          for (var k = 0; k < 3; k++) for (var i = 0; i < Bs.length; i++) for (var j = i + 1; j < Bs.length; j++) {
            var a = Bs[i], c = Bs[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || .01, m = a.r + c.r;
            if (d < m) { var o = (m - d) / 2, nx = dx / d, ny = dy / d, fa = drag && drag.b === a ? 0 : 1, fc = drag && drag.b === c ? 0 : 1;
              a.x -= nx * o * fa * (fc ? 1 : 2); a.y -= ny * o * fa * (fc ? 1 : 2); c.x += nx * o * fc * (fa ? 1 : 2); c.y += ny * o * fc * (fa ? 1 : 2);
              var rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny; if (rv < 0) { var im = -rv * .6; a.vx -= im * nx * fa; a.vy -= im * ny * fa; c.vx += im * nx * fc; c.vy += im * ny * fc; } }
          }
          Bs.forEach(function (b) { b.e.style.transform = 'translate(' + (b.x - b.r) + 'px,' + (b.y - b.r) + 'px) rotate(' + (b.x * .6) + 'deg)'; });
        }
        requestAnimationFrame(f);
      })();
      hint('Baja a Especialidades: coge las piezas y lánzalas');
    }

    // 8. Las fotos de proyecto aparecen cuando una cortina de hilos rojos sube.
    if (U === 8) {
      css('.u-cu{position:absolute;inset:0;display:flex;pointer-events:none;border-radius:4px;overflow:hidden}.u-cu i{flex:1;background:repeating-linear-gradient(-60deg,' + RED + ' 0 5px,#c4180d 5px 8px);transform-origin:50% 0;transition:transform .9s cubic-bezier(.65,0,.35,1)}.u-cu.go i{transform:scaleY(0)}');
      var fl = [].slice.call(D.querySelectorAll('.pj .fl'));
      fl.forEach(function (f) { var c = el('div', 'u-cu', new Array(15).join('<i></i>'), f); [].forEach.call(c.children, function (i, k) { i.style.transitionDelay = (Math.abs(k - 7) * 45 + Math.random() * 60) + 'ms'; }); });
      seen(fl, function (f) { f.querySelector('.u-cu').classList.add('go'); }, .45);
      hint('Baja a los proyectos');
    }

    // 9. Antes de Contacto, entras en la web a través de la O de "Hablamos".
    if (U === 9) {
      var ct = D.getElementById('contacto'); if (!ct) return;
      css('.u-zw{height:260vh;position:relative;background:' + INK + '}.u-zs{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;display:grid;place-items:center;background:' + RED + '}.u-zt{font:800 min(26vw,300px)/1 var(--f-display);letter-spacing:-.06em;color:' + INK + ';white-space:nowrap;will-change:transform}.u-zt .o{display:inline-block;color:' + INK + '}');
      var zw = D.createElement('div'); zw.className = 'u-zw'; zw.innerHTML = '<div class="u-zs"><div class="u-zt">Habl<span>a</span>m<span class="o">o</span>s</div></div>'; ct.parentNode.insertBefore(zw, ct);
      var zt = zw.querySelector('.u-zt'), o9 = zw.querySelector('.o'), zs = zw.querySelector('.u-zs');
      function up9() {
        var r = zw.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
        zt.style.transform = 'none'; var tr = zt.getBoundingClientRect(), orr = o9.getBoundingClientRect(), sr = zs.getBoundingClientRect();
        var ox = orr.left + orr.width / 2 - tr.left, oy = orr.top + orr.height * .56 - tr.top;
        zt.style.transformOrigin = ox + 'px ' + oy + 'px';
        var s = Math.pow(160, Math.pow(p, 1.6)), mx = (sr.width / 2 - (tr.left - sr.left + ox)) * Math.min(1, p * 3);
        zt.style.transform = 'translateX(' + mx + 'px) scale(' + s + ')';
        zs.style.background = p > .97 ? INK : RED;
      }
      addEventListener('scroll', up9, { passive: true }); addEventListener('resize', up9); up9();
      hint('Baja hasta el final, antes de Contacto');
    }

    // 10. Scroll con inercia: fotos y títulos se deforman con la velocidad y tardan en asentarse.
    if (U === 10) {
      var items = [].slice.call(D.querySelectorAll('.pj .fl, .pj h2, .say h2, .ab h2, .ct h2, .cl')), ly10 = scrollY, v10 = 0, off = items.map(function () { return 0; });
      items.forEach(function (e) { e.style.willChange = 'transform'; e.dataset.ut = getComputedStyle(e).transform === 'none' ? '' : getComputedStyle(e).transform; });
      (function f() {
        var dy = scrollY - ly10; ly10 = scrollY; v10 += (Math.max(-60, Math.min(60, dy)) - v10) * .1;
        items.forEach(function (e, i) {
          var depth = e.classList.contains('fl') ? (i % 3 + 1) * .7 : .4; off[i] += (v10 * depth * 1.8 - off[i]) * .12;
          e.style.transform = (e.dataset.ut ? e.dataset.ut + ' ' : '') + 'translateY(' + (-off[i]) + 'px) skewY(' + (v10 * .06) + 'deg)';
        });
        requestAnimationFrame(f);
      })();
      hint('Haz scroll rápido y para de golpe');
    }

    // 11. Especialidades en un anillo 3D que gira solo y se arrastra con inercia.
    if (U === 11) {
      var ring11 = D.getElementById('ring'); if (!ring11) return;
      var labs = [].map.call(ring11.querySelectorAll('.nd'), function (n) { return n.textContent; });
      css('#ring .nd{display:none!important}.u-r3{position:absolute;inset:-10%;touch-action:pan-y;cursor:grab;z-index:5}.u-r3 b{position:absolute;left:50%;top:50%;white-space:nowrap;padding:8px 16px;border-radius:999px;background:' + RED + ';color:' + INK + ';font:800 15px/24px var(--f-text);will-change:transform}.u-r3 b.k{background:#2a2a2a;color:' + CREAM + '}');
      var r3 = el('div', 'u-r3', '', ring11), rot = 0, vr = .3, dragX = null;
      var B11 = labs.map(function (t, i) { return el('b', i % 2 ? 'k' : '', t, r3); });
      r3.addEventListener('pointerdown', function (e) { dragX = e.clientX; r3.setPointerCapture(e.pointerId); });
      r3.addEventListener('pointermove', function (e) { if (dragX == null) return; vr = (e.clientX - dragX) * .3; dragX = e.clientX; });
      r3.addEventListener('pointerup', function () { dragX = null; });
      (function f() {
        var rad = ring11.clientWidth * .62; rot += vr; if (dragX == null) vr += (.3 - vr) * .02;
        B11.forEach(function (b, i) { var a = (rot + i * 360 / B11.length) * Math.PI / 180, z = Math.cos(a), sc = .62 + .38 * (z + 1) / 2;
          b.style.transform = 'translate(-50%,-50%) translate(' + Math.sin(a) * rad + 'px,' + (z * rad * .42 + rad * .18) + 'px) scale(' + sc + ')'; b.style.opacity = .4 + .6 * (z + 1) / 2; b.style.zIndex = Math.round(z * 100) + 100; b.style.filter = z < -.2 ? 'blur(' + (-z * 2) + 'px)' : 'none'; });
        requestAnimationFrame(f);
      })();
      hint('Baja a Especialidades y arrastra el anillo');
    }

    // 12. Las letras de "¿Hablamos?" se apartan del dedo y vuelven con muelle.
    if (U === 12) {
      var h12 = D.querySelector('.ct h2'); if (!h12) return; var t12 = h12.textContent; h12.setAttribute('aria-label', t12);
      h12.innerHTML = [].map.call(t12, function (c) { return '<span aria-hidden="true" style="display:inline-block;will-change:transform">' + c + '</span>'; }).join('');
      var Ls = [].slice.call(h12.children).map(function (e) { return { e: e, x: 0, y: 0, vx: 0, vy: 0, r: 0 }; });
      (function f(now) {
        var px = P.x, py = P.y, auto = idle(); if (auto) { var hr = h12.getBoundingClientRect(); px = hr.left + hr.width * (.5 + .5 * Math.sin(now / 900)); py = hr.top + hr.height * .5; }
        Ls.forEach(function (l) {
          var b = l.e.getBoundingClientRect(), cx = b.left + b.width / 2 - l.x, cy = b.top + b.height / 2 - l.y, dx = cx + l.x - px, dy = cy + l.y - py, d = Math.sqrt(dx * dx + dy * dy) || 1, R12 = 140;
          if ((P.on || auto) && d < R12) { var fo = (1 - d / R12) * 6; l.vx += dx / d * fo; l.vy += dy / d * fo; }
          l.vx += -l.x * .08; l.vy += -l.y * .08; l.vx *= .8; l.vy *= .8; l.x += l.vx; l.y += l.vy;
          l.e.style.transform = 'translate(' + l.x + 'px,' + l.y + 'px) rotate(' + (l.x * .4) + 'deg)';
        });
        requestAnimationFrame(f);
      })(0);
      hint('Baja a Contacto y pasa el dedo por "¿Hablamos?"');
    }

    // 13. Linterna: la web está a oscuras y la iluminas con el dedo o el ratón.
    if (U === 13) {
      css('.u-lt{position:fixed;inset:0;z-index:220;pointer-events:none;background:radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0,transparent 55%,rgb(8 8 8 / .7) 80%,rgb(8 8 8 / .96) 100%)}');
      var lt = el('div', 'u-lt'), lx = innerWidth / 2, ly2 = innerHeight / 2; lt.style.setProperty('--r', Math.max(170, Math.min(260, innerWidth * .4)) + 'px');
      (function f(now) {
        var tx = idle() ? innerWidth * (.5 + .32 * Math.sin(now / 1500)) : P.x, ty = idle() ? innerHeight * (.5 + .25 * Math.sin(now / 1150)) : P.y;
        lx += (tx - lx) * .12; ly2 += (ty - ly2) * .12; lt.style.setProperty('--x', lx + 'px'); lt.style.setProperty('--y', ly2 + 'px');
        requestAnimationFrame(f);
      })(0);
      hint('Mueve el dedo o el ratón para iluminar la web');
    }

    // 14. Un hilo tenso en Contacto que vibra como una cuerda al pasar el dedo.
    if (U === 14) {
      var links = D.querySelector('.ct .links'); if (!links) return;
      css('.u-str{position:relative;z-index:8;display:block;width:100%;height:160px;margin:24px 0 0;touch-action:pan-y}');
      var cv14 = D.createElement('canvas'); cv14.className = 'u-str'; links.parentNode.insertBefore(cv14, links.nextSibling);
      var x14 = cv14.getContext('2d'), N = 90, Y = new Float32Array(N), V = new Float32Array(N), w14 = 0, d14 = 1, prev = null;
      function sz14() { d14 = Math.min(2, devicePixelRatio || 1); w14 = cv14.clientWidth; cv14.width = w14 * d14; cv14.height = 160 * d14; x14.setTransform(d14, 0, 0, d14, 0, 0); }
      sz14(); addEventListener('resize', sz14);
      function pluck(px, py) { var r = cv14.getBoundingClientRect(), lx = px - r.left, ly = py - r.top - 80; if (lx < 0 || lx > w14 || Math.abs(ly) > 80) { prev = null; return; } var i = Math.round(lx / w14 * (N - 1)); if (prev !== null && (prev > 0) !== (ly - Y[i] > 0)) { for (var k = 1; k < N - 1; k++) Y[k] += Math.exp(-Math.pow((k - i) / 9, 2)) * ly * .9; } prev = ly - Y[i]; }
      addEventListener('pointermove', function (e) { pluck(e.clientX, e.clientY); }, { passive: true });
      addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) pluck(t.clientX, t.clientY); }, { passive: true });
      cv14.addEventListener('pointerdown', function (e) { var r = cv14.getBoundingClientRect(), i = Math.round((e.clientX - r.left) / w14 * (N - 1)); for (var k = 1; k < N - 1; k++) Y[k] += Math.exp(-Math.pow((k - i) / 10, 2)) * (e.clientY - r.top < 80 ? 60 : -60); });
      seen([cv14], function () { for (var k = 1; k < N - 1; k++) Y[k] = Math.sin(k / (N - 1) * Math.PI) * 50; }, .8);
      (function f() {
        for (var s = 0; s < 3; s++) { for (var k = 1; k < N - 1; k++) V[k] += (Y[k - 1] + Y[k + 1] - 2 * Y[k]) * .45; for (k = 1; k < N - 1; k++) { V[k] *= .992; Y[k] += V[k]; } }
        x14.clearRect(0, 0, w14, 160); x14.lineCap = 'round';
        [[RED, 4, []], ['rgba(120,10,4,.6)', 2.4, [2, 5]]].forEach(function (st) { x14.beginPath(); for (var k = 0; k < N; k++) { var xx = k / (N - 1) * w14, yy = 80 + Y[k]; k ? x14.lineTo(xx, yy) : x14.moveTo(xx, yy); } x14.strokeStyle = st[0]; x14.lineWidth = st[1]; x14.setLineDash(st[2]); x14.stroke(); });
        x14.setLineDash([]); [0, w14].forEach(function (xx) { x14.beginPath(); x14.arc(xx ? xx - 5 : 5, 80, 5, 0, 6.283); x14.fillStyle = RED; x14.fill(); });
        requestAnimationFrame(f);
      })();
      hint('Baja a Contacto y pasa el dedo por el hilo');
    }

    // 15. Un túnel con las fotos de todos los proyectos que recorres con el scroll.
    if (U === 15) {
      var mp = D.getElementById('map'); if (!mp) return;
      css('.u-tw{height:320vh;position:relative;background:' + INK + '}.u-ts{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}.u-ts canvas{width:100%;height:100%;display:block}.u-ts p{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0;color:' + CREAM + ';font:800 var(--t2)/var(--l2) var(--f-display);letter-spacing:-.05em;text-align:center;pointer-events:none;white-space:nowrap;transition:opacity .4s}');
      var tw = D.createElement('div'); tw.className = 'u-tw'; tw.innerHTML = '<div class="u-ts"><canvas aria-hidden="true"></canvas><p></p></div>'; mp.parentNode.insertBefore(tw, mp);
      var c15 = tw.querySelector('canvas'), x15 = c15.getContext('2d'), lab = tw.querySelector('p'), srcs = [].map.call(D.querySelectorAll('.pj .fl img'), function (i) { return i.currentSrc || i.src; });
      lab.textContent = D.querySelectorAll('.pj').length + ' proyectos';
      Promise.all(srcs.map(img)).then(function (L15) {
        L15 = L15.filter(Boolean); var items = [], n = 28;
        for (var i = 0; i < n; i++) items.push({ im: L15[i % L15.length], a: i * 2.399, z: i / n, rr: .55 + (i % 3) * .12 });
        (function f(now) {
          var d = Math.min(2, devicePixelRatio || 1), w = c15.clientWidth, h = c15.clientHeight; if (c15.width !== w * d) { c15.width = w * d; c15.height = h * d; }
          x15.setTransform(d, 0, 0, d, 0, 0); x15.fillStyle = INK; x15.fillRect(0, 0, w, h);
          var r = tw.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))), travel = p * 3 + now / 40000;
          lab.style.opacity = p < .08 ? 1 : 0;
          var fov = Math.min(w, h) * .9;
          items.map(function (it) { var z = ((it.z - travel) % 1 + 1) % 1; return { it: it, z: z }; }).sort(function (a, b) { return b.z - a.z; }).forEach(function (o) {
            var z = .05 + o.z * 3, sc = fov / (z * 900), ang = o.it.a + travel * .4, rad = o.it.rr * Math.min(w, h) * 1.1;
            var cx = w / 2 + Math.cos(ang) * rad * sc, cy = h / 2 + Math.sin(ang) * rad * sc, iw = 260 * sc, ih = iw * o.it.im.naturalHeight / o.it.im.naturalWidth;
            if (iw < 2) return; x15.globalAlpha = Math.min(1, (1 - o.z) * 1.6) * Math.min(1, z * 4);
            x15.drawImage(o.it.im, cx - iw / 2, cy - ih / 2, iw, ih);
          });
          x15.globalAlpha = 1; requestAnimationFrame(f);
        })(0);
      });
      hint('Baja después de los proyectos y entra en el túnel');
    }
  });
})();
