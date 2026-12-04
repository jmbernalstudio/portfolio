// Prueba "cosas únicas": index.html?u=1..15 activa una idea sobre la web real.
(function () {
  var U = +(new URLSearchParams(location.search).get('u') || 0);
  if (!U) return;
  var D = document, R = D.documentElement, RED = '#FF2D20', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function css(t) { var s = D.createElement('style'); s.textContent = t; D.head.appendChild(s); }
  function el(tag, cls, html, parent) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; (parent || D.body).appendChild(e); return e; }
  function seen(nodes, fn, th) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }); }, { threshold: th || .5 }); nodes.forEach(function (n) { io.observe(n); }); }
  function hint(t) {
    css('.u-hint{position:fixed;left:50%;top:calc(136px + var(--vvt,0px));z-index:300;transform:translateX(-50%);max-width:calc(100vw - 2 * var(--side));padding:8px 16px;border-radius:999px;background:#121212;color:#F1ECE3;font:600 13px/20px var(--f-text);text-align:center;box-shadow:0 8px 32px -12px rgb(0 0 0/.6);transition:opacity .4s}.u-hint.off{opacity:0}');
    var h = el('p', 'u-hint', t); setTimeout(function () { h.classList.add('off'); }, 4500);
  }
  function toggle(label, on, fn) {
    css('.u-tg{position:fixed;left:var(--side);bottom:calc(var(--s2) + env(safe-area-inset-bottom,0px) + var(--vvb,0px));z-index:240;min-height:40px;padding:0 16px;border:0;border-radius:999px;background:#121212;color:#F1ECE3;font:800 12px/1 var(--f-text);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 32px -12px rgb(0 0 0/.6)}.u-tg[aria-pressed=true]{background:' + RED + ';color:#121212}');
    var b = el('button', 'u-tg', label); b.type = 'button';
    function set(v) { on = v; b.setAttribute('aria-pressed', v); fn(v); }
    b.onclick = function () { set(!on); }; set(on); return b;
  }

  // Selector de versiones de la prueba.
  css('.u-pk{position:fixed;left:50%;top:calc(80px + var(--vvt,0px));z-index:250;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:' + RED + ';color:#121212;font:800 12px/1 var(--f-text);letter-spacing:.06em;text-transform:uppercase;box-shadow:0 8px 32px -12px rgb(0 0 0/.6);white-space:nowrap}.u-pk a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:inherit;text-decoration:none;font-size:18px}.u-pk a:hover{background:rgb(0 0 0/.1)}.u-pk span{padding:0 4px}');
  var NM = ["Modo código", "Rejilla de diseño", "Notas de diseño", "Hilo de progreso", "Hora de Sevilla", "Títulos que se descifran", "Pespunte bajo títulos", "Cinta que reacciona", "Cordón de la luz", "Selección con firma", "Hecha a mano", "Tu visita", "Fotos en 3D", "Titular que se construye", "Pestaña que te llama"], pk = D.createElement('nav'); pk.className = 'u-pk'; pk.setAttribute('aria-label', 'Versiones');
  function go(n) { return location.pathname + '?u=' + ((n + 14) % 15 + 1); }
  pk.innerHTML = '<a href="' + go(U - 1) + '" aria-label="Anterior">‹</a><span>' + U + '/15 · ' + NM[U - 1] + '</span><a href="' + go(U + 1) + '" aria-label="Siguiente">›</a>';
  if (D.body) D.body.appendChild(pk); else D.addEventListener('DOMContentLoaded', function () { D.body.appendChild(pk); });
  var ready = function (f) { if (D.readyState === 'complete') setTimeout(f, 300); else addEventListener('load', function () { setTimeout(f, 300); }); };

  ready(function () {
    // 1. Modo código: medidas reales de cada elemento visible, como en el inspector.
    if (U === 1) {
      css('.u-lay{position:fixed;inset:0;z-index:230;pointer-events:none}.u-box{position:absolute;outline:1px dashed rgb(255 45 32 / .9);outline-offset:0}.u-lab{position:absolute;left:-1px;bottom:100%;padding:2px 6px;background:' + RED + ';color:#121212;font:800 10px/14px ui-monospace,Menlo,monospace;white-space:nowrap;border-radius:2px 2px 0 0}');
      var lay = el('div', 'u-lay'), on = true, raf = 0;
      var Q = 'header, header a, .s6, .facts6 li, .acts6 a, #sayh, .say p, .map h2, .pj h2, .pj .go, .pj .top .m, .ab h2, .ab .lead, .ab h3, .ct h2, .ct p, .links a, .bcta, .totop, .wfk.show';
      function lab(e) {
        var s = getComputedStyle(e), r = e.getBoundingClientRect(), t = e.tagName.toLowerCase();
        if (e.matches('a,button')) return t + ' · ' + Math.round(r.width) + '×' + Math.round(r.height) + (parseFloat(s.paddingLeft) ? ' · pad ' + parseFloat(s.paddingLeft) : '');
        return t + ' · ' + parseFloat(s.fontSize) + '/' + (parseFloat(s.lineHeight) || '') + ' · ' + s.fontWeight;
      }
      function draw() {
        raf = 0; lay.innerHTML = ''; if (!on) return;
        D.querySelectorAll(Q).forEach(function (e) {
          var r = e.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight || getComputedStyle(e).opacity === '0') return;
          var b = el('div', 'u-box', '<span class="u-lab">' + lab(e) + '</span>', lay); b.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
        });
      }
      function q() { if (!raf) raf = requestAnimationFrame(draw); }
      addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); setInterval(q, 500);
      toggle('Ver código', true, function (v) { on = v; q(); });
    }

    // 2. Rejilla de diseño: las columnas con las que está maquetada la página.
    if (U === 2) {
      css('.u-grid{position:fixed;inset:0;z-index:230;pointer-events:none;display:grid;grid-template-columns:repeat(12,1fr);gap:24px;padding:0 var(--side);transition:opacity .3s}.u-grid i{background:rgb(255 45 32 / .1);border-left:1px solid rgb(255 45 32 / .35);border-right:1px solid rgb(255 45 32 / .35)}.u-grid::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,transparent 0 7px,rgb(255 45 32 / .08) 7px 8px)}@media(max-width:760px){.u-grid{grid-template-columns:repeat(4,1fr);gap:16px}.u-grid i:nth-child(n+5){display:none}}.u-grid.off{opacity:0}');
      var g = el('div', 'u-grid', new Array(13).join('<i></i>'));
      toggle('Rejilla', true, function (v) { g.classList.toggle('off', !v); });
    }

    // 3. Notas de diseño: decisiones reales de la web, pegadas al lado de cada elemento.
    if (U === 3) {
      css('.u-note{position:absolute;z-index:60;max-width:220px;padding:12px 16px;background:#F1ECE3;color:#121212;font:600 14px/20px var(--f-text);border-radius:4px;box-shadow:0 12px 32px -12px rgb(0 0 0/.45);transform:rotate(var(--r)) translateY(12px);opacity:0;transition:opacity .5s,transform .6s cubic-bezier(.25,1,.5,1)}.u-note.on{opacity:1;transform:rotate(var(--r))}.u-note b{display:block;color:' + RED + ';font-size:11px;line-height:16px;letter-spacing:.08em;text-transform:uppercase}');
      var N = [
        ['.acts6 .b1', 'Botones', '48 px de alto si van sueltos, 40 si van dentro de otra pieza.', -2],
        ['#sayh', 'Color', 'El rojo es el hilo: es lo que une diseño y código en toda la web.', 2],
        ['#ring', 'Especialidades', 'En círculo para que ninguna vaya primero.', -3],
        ['.ab .lead', 'Texto', 'Una sola familia, Manrope, en dos pesos: 400 y 800.', 2],
        ['.ct h2', 'Hablemos', 'Al llegar aquí, el botón baja del menú hasta la esquina.', -2]
      ], notes = [];
      N.forEach(function (n) { var t = D.querySelector(n[0]); if (!t) return; var e = el('div', 'u-note', '<b>' + n[1] + '</b>' + n[2]); e.style.setProperty('--r', n[3] + 'deg'); notes.push([t, e]); });
      function place() {
        var sx = scrollX, sy = scrollY, W = R.clientWidth, side = parseFloat(getComputedStyle(R).getPropertyValue('--side')) || 32;
        notes.forEach(function (p) { var r = p[0].getBoundingClientRect(), w = Math.min(220, W - 2 * side), x = Math.min(Math.max(side, r.right - w * .6), W - side - w); p[1].style.width = w + 'px'; p[1].style.left = x + sx + 'px'; p[1].style.top = r.bottom + sy + 12 + 'px'; });
      }
      place(); addEventListener('resize', place); setTimeout(place, 1500);
      seen(notes.map(function (p) { return p[1]; }), function (e) { e.classList.add('on'); }, .6);
    }

    // 4. El hilo como barra de progreso, con un nudo por sección.
    if (U === 4) {
      css('.u-pr{position:fixed;left:0;right:0;top:0;height:4px;z-index:240;pointer-events:none}.u-pr i{position:absolute;left:0;top:0;height:4px;background:repeating-linear-gradient(-60deg,' + RED + ' 0 4px,#c4180d 4px 6px);transform-origin:0 0;width:100%;transform:scaleX(0)}.u-pr b{position:absolute;top:-4px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#121212;box-shadow:0 0 0 2px #F1ECE3;transition:background .3s}.u-pr b.on{background:' + RED + '}.u-pr span{position:absolute;top:16px;transform:translateX(-50%);padding:4px 8px;border-radius:999px;background:#121212;color:#F1ECE3;font:800 11px/16px var(--f-text);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;opacity:0;transition:opacity .3s}.u-pr span.on{opacity:1}');
      var pr = el('div', 'u-pr', '<i></i>'), bar = pr.firstChild, S = [], lbl = el('span', '', '', pr);
      var secs = [['#say', 'Diseño y código'], ['#map', 'Especialidades'], ['#sobre-mi', 'Sobre mí'], ['#contacto', 'Contacto']];
      D.querySelectorAll('.pj').forEach(function (p, i) { var h = p.querySelector('h2'); secs.splice(1 + i, 0, ['#' + p.id, h ? h.getAttribute('aria-label') : 'Proyecto']); });
      secs.forEach(function (s) { var t = D.querySelector(s[0]); if (t) S.push({ t: t, n: s[1], b: el('b', '', '', pr) }); });
      function up() {
        var H = R.scrollHeight - innerHeight, p = H > 0 ? scrollY / H : 0, cur = null, W = R.clientWidth;
        bar.style.transform = 'scaleX(' + p + ')';
        S.forEach(function (s) { var k = Math.min(1, (s.t.offsetTop) / H), x = Math.min(Math.max(k * W, 8), W - 8); s.b.style.left = x + 'px'; var on = p >= k - .001; s.b.classList.toggle('on', on); if (on) cur = { s: s, x: x }; });
        if (cur) { lbl.textContent = cur.s.n; lbl.style.left = Math.min(Math.max(cur.x, 80), W - 80) + 'px'; }
        lbl.classList.toggle('on', !!cur);
      }
      addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); up();
    }

    // 5. La hora real de Sevilla, en vivo.
    if (U === 5) {
      css('.u-clk{font-variant-numeric:tabular-nums}.u-clk i{font-style:normal;animation:u-bl 1s steps(1) infinite}@keyframes u-bl{50%{opacity:0}}');
      var f = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false });
      var li = D.querySelectorAll('.facts6 li')[1], ct = D.querySelector('.ct h2 + p');
      if (li) li.innerHTML = 'Sevilla, <span class="u-clk"></span> · remoto o híbrido';
      if (ct) ct.insertAdjacentHTML('afterend', '<p class="m" style="opacity:.6">En Sevilla son las <span class="u-clk"></span></p>');
      function tick() { var p = f.format(new Date()).split(':'); D.querySelectorAll('.u-clk').forEach(function (c) { c.innerHTML = p[0] + '<i>:</i>' + p[1]; }); }
      tick(); setInterval(tick, 1000);
      hint('Mira la línea de Sevilla: es tu hora real');
    }

    // 6. Títulos que se descifran como si se compilaran.
    if (U === 6) {
      var G = '<>/{}=;#*+01';
      var hs = [].slice.call(D.querySelectorAll('#sayh, .map h2, .pj h2, .ab h2, .ct h2'));
      function scr(h) {
        var tn = [], w = D.createTreeWalker(h, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.nodeValue.trim()) tn.push([w.currentNode, w.currentNode.nodeValue]);
        var t0 = performance.now(), dur = 900;
        (function f(now) { var k = Math.min(1, (now - t0) / dur), all = 0, L = tn.reduce(function (a, x) { return a + x[1].length; }, 0);
          tn.forEach(function (x) { var o = ''; for (var i = 0; i < x[1].length; i++, all++) { var c = x[1][i]; o += (c === ' ' || all / L < k) ? c : G[(Math.random() * G.length) | 0]; } x[0].nodeValue = o; });
          if (k < 1) requestAnimationFrame(f); })(t0);
      }
      seen(hs, scr, .6);
    }

    // 7. Un pespunte se cose bajo cada título al llegar.
    if (U === 7) {
      css('.u-st{position:absolute;left:0;bottom:-16px;width:100%;height:8px;overflow:visible;pointer-events:none}.u-st path{fill:none;stroke:' + RED + ';stroke-width:3;stroke-dasharray:10 7}');
      var hs7 = [].slice.call(D.querySelectorAll('#sayh, .map h2, .pj h2, .ab h2, .ct h2')), n = 0;
      hs7.forEach(function (h) {
        if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
        var id = 'u-cl' + (n++), w = Math.min(h.getBoundingClientRect().width, 600);
        h.insertAdjacentHTML('beforeend', '<svg class="u-st" aria-hidden="true" viewBox="0 0 ' + w + ' 8" preserveAspectRatio="none" style="width:' + w + 'px"><clipPath id="' + id + '"><rect x="0" y="-4" width="0" height="16"/></clipPath><path clip-path="url(#' + id + ')" d="M0 4H' + w + '"/></svg>');
      });
      seen(hs7, function (h) { var r = h.querySelector('.u-st rect'), W7 = 620, t0 = performance.now(); if (!r) return;
        (function f(now) { var k = Math.min(1, (now - t0) / 1200); k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; r.setAttribute('width', W7 * k); if (k < 1) requestAnimationFrame(f); })(t0); }, .6);
    }

    // 8. La cinta de marcas acelera, frena y se inclina con tu scroll.
    if (U === 8) {
      var band = D.querySelector('#cl'), wrap = D.querySelector('.cl'), anim = band && band.getAnimations()[0], ly = scrollY, v = 0;
      if (anim && wrap) (function f() {
        var dy = scrollY - ly; ly = scrollY; v += (dy - v) * .15;
        anim.playbackRate = 1 + v * 1.6; wrap.style.transform = 'rotate(' + (-2 + Math.max(-6, Math.min(6, v * .25))) + 'deg) scale(1.04)';
        requestAnimationFrame(f);
      })();
      hint('Baja a Sobre mí y mueve el scroll rápido sobre la cinta');
    }

    // 9. Un cordón: tira de él para apagar o encender la luz de la web.
    if (U === 9) {
      css('.u-cord{position:fixed;right:12px;top:0;z-index:240;width:24px;height:120px;cursor:grab;touch-action:none}.u-cord i{position:absolute;left:11px;top:0;width:2px;height:96px;background:repeating-linear-gradient(-60deg,' + RED + ' 0 3px,#c4180d 3px 5px);transform-origin:top;transition:transform .5s cubic-bezier(.25,1.6,.5,1)}.u-cord b{position:absolute;left:4px;top:92px;width:16px;height:16px;border-radius:50%;background:' + RED + ';box-shadow:0 4px 12px -4px rgb(0 0 0/.5);transition:transform .5s cubic-bezier(.25,1.6,.5,1)}.u-cord.pull i{transform:scaleY(1.4)}.u-cord.pull b{transform:translateY(38px)}html.u-dark{filter:invert(1) hue-rotate(180deg)}html.u-dark img,html.u-dark .u-cord{filter:invert(1) hue-rotate(180deg)}');
      var c = el('button', 'u-cord', '<i></i><b></b>'); c.type = 'button'; c.setAttribute('aria-label', 'Cambiar luz');
      c.onclick = function () { c.classList.add('pull'); setTimeout(function () { R.classList.toggle('u-dark'); c.classList.remove('pull'); }, 220); };
      hint('Tira del cordón rojo de la esquina de arriba');
    }

    // 10. Selección en rojo y firma al copiar.
    if (U === 10) {
      css('::selection{background:' + RED + ';color:#121212}');
      D.addEventListener('copy', function (e) { var t = String(getSelection()); if (!t) return; e.clipboardData.setData('text/plain', t + '\n\n— José María Bernal · ' + location.origin + location.pathname); e.preventDefault(); });
      var p = D.querySelector('.say p'); if (p) seen([p], function () { var r = D.createRange(); r.selectNodeContents(p); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }, .8);
      hint('Selecciona cualquier texto y cópialo: se pega con tu firma');
    }

    // 11. Hecha a mano: lo que pesa la web de verdad, medido al cargar.
    if (U === 11) {
      var kb = 0; [].concat(performance.getEntriesByType('navigation'), performance.getEntriesByType('resource')).forEach(function (r) { kb += (r.encodedBodySize || r.transferSize || 0); });
      var links = D.querySelector('.ct .links');
      if (links) links.insertAdjacentHTML('afterend', '<p class="m" style="margin:48px 0 0;opacity:.6;position:relative;z-index:7">Diseñada y programada por mí. HTML, CSS y JavaScript sin frameworks · ' + Math.round(kb / 1024) + ' KB cargados</p>');
      hint('Baja hasta Contacto: la última línea se mide al cargar');
    }

    // 12. Tu visita: lo que has visto, contado en Contacto.
    if (U === 12) {
      var t0 = Date.now(), pjs = [].slice.call(D.querySelectorAll('.pj')), seenP = {};
      seen(pjs, function (p) { seenP[p.id] = 1; }, .4);
      var ct2 = D.querySelector('.ct h2 + p'), out;
      if (ct2) { ct2.insertAdjacentHTML('afterend', '<p class="m u-vis" style="opacity:.6"></p>'); out = D.querySelector('.u-vis'); }
      setInterval(function () { if (!out) return; var s = Math.round((Date.now() - t0) / 1000), m = Math.floor(s / 60), n = Object.keys(seenP).length; out.textContent = 'Llevas ' + (m ? m + ' min ' : '') + (s % 60) + ' s aquí y has visto ' + n + ' de ' + pjs.length + ' proyectos'; }, 1000);
      hint('Baja hasta Contacto cuando hayas visto los proyectos');
    }

    // 13. Fotos de proyecto en 3D: se inclinan con el ratón o con el scroll.
    if (U === 13) {
      css('.pj{perspective:900px}.pj .fl{transform-style:preserve-3d;will-change:transform}');
      var fl = [].slice.call(D.querySelectorAll('.pj .fl')), mx = 0, my = 0;
      addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
      (function f() {
        fl.forEach(function (e, i) { var r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var k = (r.top + r.height / 2) / innerHeight - .5, rx = (my || k) * -18, ry = mx * 22 + (i % 2 ? 6 : -6) * k; e.style.transform = 'rotate(var(--r)) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; });
        requestAnimationFrame(f);
      })();
      hint('Baja a los proyectos: las fotos se inclinan');
    }

    // 14. "La construyo": las letras se construyen de fina a gruesa con el scroll.
    if (U === 14) {
      var lk = el('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap'; D.head.appendChild(lk);
      var h14 = D.getElementById('sayh'), sec = D.getElementById('say'), L = [];
      if (h14) { var w = D.createTreeWalker(h14, NodeFilter.SHOW_TEXT), tn = []; while (w.nextNode()) tn.push(w.currentNode);
        tn.forEach(function (t) { var fr = D.createDocumentFragment(); [].forEach.call(t.nodeValue, function (c) { var s = D.createElement('span'); s.textContent = c; s.style.fontWeight = 200; fr.appendChild(s); if (c.trim()) L.push(s); }); t.parentNode.replaceChild(fr, t); }); }
      function up14() { if (!sec) return; var r = sec.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height * .4)));
        L.forEach(function (s, i) { var k = Math.min(1, Math.max(0, p * 1.6 - i / L.length * .9)); s.style.fontWeight = Math.round(200 + 600 * k); }); }
      addEventListener('scroll', up14, { passive: true }); up14();
      hint('Baja despacio: el titular se construye letra a letra');
    }

    // 15. La pestaña te llama cuando te vas.
    if (U === 15) {
      var T = D.title, msgs = ['¿Hablamos?', 'El hilo sigue aquí'], k15 = 0, iv;
      D.addEventListener('visibilitychange', function () {
        if (D.hidden) { iv = setInterval(function () { D.title = msgs[k15++ % 2]; }, 1500); D.title = msgs[0]; }
        else { clearInterval(iv); D.title = T; }
      });
      hint('Cambia de pestaña y mira el título de esta');
    }
  });
})();
