// Cápsula líquida: el rojo de la foto de la portada se vuelve líquido y sigue al dedo o al ratón (elegido por Jose el 2026-12-04).
(function () {
  // Solo en escritorio (con ratón): en el móvil no se usa (Jose, 2026-12-04).
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var D = document;
  function start() {
    var hero = D.getElementById('hero'), cap = hero && hero.querySelector('.face6'); if (!cap) return;
    var css = D.createElement('style');
    css.textContent = '#hero .hin{position:relative;z-index:2}.goo{position:absolute;inset:0;z-index:1;pointer-events:none;filter:url(#goo);overflow:hidden}.goo i{position:absolute;left:0;top:0;border-radius:50%;background:var(--acc,#FF2D20);will-change:transform}';
    D.head.appendChild(css);
    D.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/></filter></svg>');
    var g = D.createElement('div'); g.className = 'goo'; g.setAttribute('aria-hidden', 'true'); hero.appendChild(g);
    var B = [], anchor = D.createElement('i'); g.appendChild(anchor);
    for (var i = 0; i < 7; i++) { var b = D.createElement('i'); g.appendChild(b); B.push({ e: b, k: 1.5 - i * .13, s: 0, x: -999, y: -999 }); }
    var P = { x: 0, y: 0, t: -1e9 };
    function set(x, y) { P.x = x; P.y = y; P.t = performance.now(); }
    addEventListener('pointermove', function (e) { set(e.clientX, e.clientY); }, { passive: true });
    addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) set(t.clientX, t.clientY); }, { passive: true });
    var on = true, raf = 0;
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(f); }).observe(hero);
    function f(now) {
      raf = 0; if (!on) return;
      var hr = hero.getBoundingClientRect(), fr = cap.getBoundingClientRect(), ax = fr.left + fr.width / 2 - hr.left, ay = fr.top + fr.height / 2 - hr.top;
      anchor.style.cssText = 'width:' + fr.width + 'px;height:' + fr.height + 'px;border-radius:999px;transform:translate(' + (ax - fr.width / 2) + 'px,' + (ay - fr.height / 2) + 'px)';
      // Se queda en la línea de la cápsula: así nunca tapa la palabra roja de abajo.
      var idle = now - P.t > 2500, H = fr.height, tx = idle ? ax + Math.sin(now / 900) * fr.width * 1.2 : P.x - hr.left, ty = idle ? ay + Math.cos(now / 1300) * H * .25 : P.y - hr.top;
      tx = Math.max(H, Math.min(hr.width - H, tx)); ty = Math.max(ay - H * .35, Math.min(ay + H * .35, ty));
      B.forEach(function (b, i) { var s = Math.round(H * b.k); if (s !== b.s) { b.s = s; b.e.style.width = b.e.style.height = s + 'px'; } if (b.x < -900) { b.x = ax; b.y = ay; } var k = .16 - i * .018; b.x += (tx - b.x) * k; b.y += (ty - b.y) * k; b.e.style.transform = 'translate(' + (b.x - b.s / 2) + 'px,' + (b.y - b.s / 2) + 'px)'; });
      raf = requestAnimationFrame(f);
    }
    raf = requestAnimationFrame(f);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
