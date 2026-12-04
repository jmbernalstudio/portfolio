// Cursor como aguja: el puntero deja un hilo rojo. Prueba: index.html?aguja=1..4
(function () {
  var m = +(new URLSearchParams(location.search).get('aguja') || 0);
  if (!m || !matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var RED = '#FF2D20', DARK = 'rgba(120,10,4,.55)';
  var cv = document.createElement('canvas'), x = cv.getContext('2d'), d = 1, W = 0, H = 0;
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:200';
  document.body.appendChild(cv);
  function size() { d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
  size(); addEventListener('resize', size);

  var px = -100, py = -100, inside = false, pts = [];
  addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; inside = true; pts.push({ x: px, y: py, t: performance.now() }); }, { passive: true });
  document.addEventListener('mouseleave', function () { inside = false; });

  // Cuerda: segmentos con física (Verlet).
  var N = m === 2 ? 22 : 30, SEG = m === 2 ? 7 : 6, R = [];
  for (var i = 0; i < N; i++) R.push({ x: -100, y: -100, ox: -100, oy: -100 });
  var started = false;

  function rope(grav, damp) {
    if (!started && inside) { R.forEach(function (p, i) { p.x = p.ox = px; p.y = p.oy = py + i * SEG; }); started = true; }
    R[0].x = px; R[0].y = py;
    for (var i = 1; i < N; i++) { var p = R[i], vx = (p.x - p.ox) * damp, vy = (p.y - p.oy) * damp; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + grav; }
    for (var k = 0; k < 8; k++) {
      R[0].x = px; R[0].y = py;
      for (i = 1; i < N; i++) { var a = R[i - 1], b = R[i], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, f = (l - SEG) / l; if (i === 1) { b.x -= dx * f; b.y -= dy * f; } else { a.x += dx * f * .5; a.y += dy * f * .5; b.x -= dx * f * .5; b.y -= dy * f * .5; } }
    }
  }
  function path(list) { x.beginPath(); x.moveTo(list[0].x, list[0].y); for (var i = 1; i < list.length - 1; i++) { var mx = (list[i].x + list[i + 1].x) / 2, my = (list[i].y + list[i + 1].y) / 2; x.quadraticCurveTo(list[i].x, list[i].y, mx, my); } x.lineTo(list[list.length - 1].x, list[list.length - 1].y); }
  function threadLine(list, w) { x.lineCap = 'round'; x.lineJoin = 'round'; path(list); x.strokeStyle = RED; x.lineWidth = w; x.setLineDash([]); x.stroke(); path(list); x.strokeStyle = DARK; x.lineWidth = w * .6; x.setLineDash([1.5, 3.5]); x.stroke(); x.setLineDash([]); }

  function frame(now) {
    x.clearRect(0, 0, W, H);
    if (m === 1 || m === 3) {
      var life = m === 1 ? 420 : 900;
      while (pts.length && now - pts[0].t > life) pts.shift();
      if (pts.length > 1) {
        if (m === 1) {
          // Estela que se afina hacia la cola.
          for (var i = 1; i < pts.length; i++) { var k = 1 - (now - pts[i].t) / life; x.beginPath(); x.moveTo(pts[i - 1].x, pts[i - 1].y); x.lineTo(pts[i].x, pts[i].y); x.strokeStyle = RED; x.globalAlpha = Math.max(0, k); x.lineWidth = 1 + 2.5 * k; x.lineCap = 'round'; x.stroke(); }
          x.globalAlpha = 1;
        } else {
          // Puntadas: un pespunte que se borra.
          x.globalAlpha = Math.max(0, 1 - (now - pts[0].t) / life) * .4 + .6;
          path(pts); x.strokeStyle = RED; x.lineWidth = 2.5; x.lineCap = 'butt'; x.setLineDash([8, 6]); x.stroke(); x.setLineDash([]); x.globalAlpha = 1;
        }
      }
    } else if (inside || started) {
      // 2: hilo colgando con gravedad. 4: hilo largo que sigue al cursor sin caer.
      rope(m === 2 ? .45 : 0, m === 2 ? .97 : .9);
      threadLine(R, m === 2 ? 3 : 2.5);
    }
    if (inside) { x.beginPath(); x.arc(px, py, 3, 0, Math.PI * 2); x.fillStyle = RED; x.fill(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
