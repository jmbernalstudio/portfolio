// Gota libre (elegida por Jose el 2026-12-10): la gota roja sigue al ratón por toda la portada.
// Cerca de la cápsula de la foto se pega a ella; si tiras lo bastante, se despega.
(function () {
  // Solo en escritorio (con ratón), como la cápsula líquida original.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var D = document;
  function start() {
    var hero = D.getElementById('hero'), cap = hero && hero.querySelector('.face6'), slot = hero && hero.querySelector('.slot'); if (!cap) return;
    var css = D.createElement('style');
    css.textContent = '#hero .hin{position:relative;z-index:2}.goo{position:absolute;inset:0;z-index:1;pointer-events:none;filter:url(#goo);overflow:hidden}.goo i{position:absolute;left:0;top:0;border-radius:50%;background:var(--acc,#FF2D20);will-change:transform}' +
      // when the drop passes behind the red word, the word turns ink so it never disappears
      '#hero .slot{transition:color .25s}#hero .slot.under{color:var(--ink,#121212)}';
    D.head.appendChild(css);
    D.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"/></filter></svg>');
    var g = D.createElement('div'); g.className = 'goo'; g.setAttribute('aria-hidden', 'true'); hero.appendChild(g);
    var anchor = D.createElement('i'); g.appendChild(anchor);
    // one main drop and a short tail that trails behind it
    var B = [], K = [1.15, .8, .6, .45];
    K.forEach(function (k, i) { var e = D.createElement('i'); g.appendChild(e); B.push({ e: e, k: k, s: 0, x: NaN, y: NaN, vx: 0, vy: 0 }); });
    var P = { x: 0, y: 0, t: -1e9, inside: false }, stuck = true;
    addEventListener('pointermove', function (e) { P.x = e.clientX; P.y = e.clientY; P.t = performance.now(); }, { passive: true });
    hero.addEventListener('pointerenter', function () { P.inside = true; });
    hero.addEventListener('pointerleave', function () { P.inside = false; });
    var on = true, raf = 0, slotR = null, lastUnder = false;
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(f); }).observe(hero);
    function f(now) {
      raf = 0; if (!on) return;
      var hr = hero.getBoundingClientRect(), fr = cap.getBoundingClientRect();
      var ax = fr.left + fr.width / 2 - hr.left, ay = fr.top + fr.height / 2 - hr.top, H = fr.height, W = fr.width;
      anchor.style.cssText = 'width:' + W + 'px;height:' + H + 'px;border-radius:999px;transform:translate(' + (ax - W / 2) + 'px,' + (ay - H / 2) + 'px)';
      var px = P.x - hr.left, py = P.y - hr.top, active = P.inside && now - P.t < 4000;
      // distance from the pointer to the capsule, measured in capsule widths
      var dx = px - ax, dy = py - ay, d = Math.hypot(dx / (W / 2), dy / (H / 2));
      if (!active) stuck = true;
      else if (stuck && d > 4.2) stuck = false;      // pulled far enough: it comes off
      else if (!stuck && d < 1.6) stuck = true;      // close enough: it sticks
      var tx, ty;
      if (stuck) {
        // stuck: it leans towards the pointer and stretches the neck, but stays on the capsule
        var pull = active ? Math.min(1, d / 4.2) : 0;
        tx = ax + dx * .45 * pull; ty = ay + dy * .45 * pull;
      } else { tx = px; ty = py; }
      tx = Math.max(H * .6, Math.min(hr.width - H * .6, tx)); ty = Math.max(H * .6, Math.min(hr.height - H * .6, ty));
      var bx = 0, by = 0, bs = 0;
      B.forEach(function (b, i) {
        var s = Math.round(H * b.k); if (s !== b.s) { b.s = s; b.e.style.width = b.e.style.height = s + 'px'; }
        if (isNaN(b.x)) { b.x = ax; b.y = ay; }
        // spring: the main drop is quick, the tail lags behind it
        var gx = i ? B[i - 1].x : tx, gy = i ? B[i - 1].y : ty, k = i ? .2 : .1, damp = i ? .62 : .74;
        b.vx = (b.vx + (gx - b.x) * k) * damp; b.vy = (b.vy + (gy - b.y) * k) * damp;
        b.x += b.vx; b.y += b.vy;
        b.e.style.transform = 'translate(' + (b.x - b.s / 2) + 'px,' + (b.y - b.s / 2) + 'px)';
        if (!i) { bx = b.x; by = b.y; bs = b.s; }
      });
      if (slot) {
        var sr = slot.getBoundingClientRect(), r = bs / 2, cx = bx + hr.left, cy = by + hr.top;
        var under = cx + r > sr.left && cx - r < sr.right && cy + r > sr.top && cy - r < sr.bottom;
        if (under !== lastUnder) { lastUnder = under; slot.classList.toggle('under', under); }
      }
      raf = requestAnimationFrame(f);
    }
    raf = requestAnimationFrame(f);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
