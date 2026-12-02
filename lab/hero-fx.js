// Hero effect versions (preview only). ?v=0 is the live hero, 1–5 are the proposals.
(function () {
  const v = +(new URLSearchParams(location.search).get('v') ?? 1) || 0;
  const R = document.documentElement, hero = document.getElementById('hero'), s6 = hero.querySelector('.s6'), face = hero.querySelector('.face6');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = n => getComputedStyle(R).getPropertyValue(n).trim();
  R.dataset.v = v;

  // picker
  const names = ['Actual', 'Hilo contigo', 'Bordado', 'Letras atadas', 'Peso vivo', 'Zoom a la cara'];
  const vp = document.createElement('nav'); vp.className = 'vp'; vp.setAttribute('aria-label', 'Versiones del hero');
  vp.innerHTML = names.map((n, i) => `<a href="?v=${i}"${i === v ? ' aria-current="page"' : ''}>${i ? i : '0'}<span>${n}</span></a>`).join('');
  document.body.appendChild(vp);
  if (!v) return;

  hero.style.position = 'relative'; hero.style.overflow = 'hidden';
  let px = -1, py = -1, last = -1e9;
  const setP = (x, y) => { const r = hero.getBoundingClientRect(); px = x - r.left; py = y - r.top; last = performance.now(); };
  hero.addEventListener('pointermove', e => setP(e.clientX, e.clientY));
  hero.addEventListener('pointerdown', e => setP(e.clientX, e.clientY));
  hero.addEventListener('touchmove', e => { const t = e.touches[0]; if (t) setP(t.clientX, t.clientY); }, { passive: true });
  hero.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') px = py = -1; });
  const idle = () => performance.now() - last > 2500 || px < 0;
  const rel = el => { const r = el.getBoundingClientRect(), h = hero.getBoundingClientRect(); return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height }; };
  const canvas = z => {
    const c = document.createElement('canvas'); c.style.cssText = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z}`;
    hero.prepend(c); const x = c.getContext('2d'); const o = { c, x, W: 0, H: 0 };
    const fit = () => { const d = Math.min(2, devicePixelRatio || 1); o.W = hero.clientWidth; o.H = hero.clientHeight; c.width = o.W * d; c.height = o.H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    fit(); addEventListener('resize', fit); return o;
  };
  // the site's twisted red thread, drawn on canvas
  const thread = (x, pts, w) => {
    if (pts.length < 2) return;
    x.lineCap = 'round'; x.lineJoin = 'round';
    const path = () => { x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; x.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } const l = pts[pts.length - 1]; x.lineTo(l[0], l[1]); };
    path(); x.strokeStyle = css('--acc'); x.globalAlpha = .18; x.lineWidth = w * 2.2; x.stroke(); x.globalAlpha = 1;
    path(); x.lineWidth = w; x.stroke();
    path(); x.setLineDash([2, 4]); x.strokeStyle = 'rgba(0,0,0,.28)'; x.lineWidth = w * .7; x.stroke(); x.setLineDash([]);
  };
  // split the sentence into characters (keeps the face and the rotating word working)
  const split = () => {
    const out = [];
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          const wd = document.createElement('span'); wd.className = 'fw'; wd.style.cssText = 'display:inline-block;white-space:nowrap';
          [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'fc'; s.textContent = ch; wd.appendChild(s); out.push(s); });
          f.appendChild(wd);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && !c.classList.contains('face6')) walk(c);
      else if (c.nodeType === 1) out.push(c);
    });
    walk(s6); return out;
  };

  /* 1 · Hilo contigo: a thread tied to José's face; the other end follows you */
  if (v === 1) {
    const C = canvas(0), N = 44, P = [];
    let init = false;
    const A = () => { const f = rel(face); return [f.x + f.w, f.y + f.h / 2]; };
    const f = t => {
      const { x, W, H } = C; x.clearRect(0, 0, W, H);
      const a = A();
      if (!init) { for (let i = 0; i < N; i++) P.push({ x: a[0] + i * 6, y: a[1], ox: a[0] + i * 6, oy: a[1] }); init = true; }
      let tx, ty;
      if (idle()) { tx = W * (.62 + .26 * Math.sin(t / 2100)); ty = H * (.36 + .22 * Math.sin(t / 1500)); if (still) { tx = W * .8; ty = H * .3; } }
      else { tx = px; ty = py; }
      const d = Math.hypot(tx - a[0], ty - a[1]), seg = Math.max(H * .55, d * 1.12) / (N - 1);
      for (let i = 1; i < N; i++) { const p = P[i], vx = (p.x - p.ox) * .97, vy = (p.y - p.oy) * .97; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + .45; }
      for (let k = 0; k < 24; k++) {
        P[0].x = a[0]; P[0].y = a[1];
        const e = P[N - 1]; e.x += (tx - e.x) * .35; e.y += (ty - e.y) * .35;
        for (let i = 0; i < N - 1; i++) { const p = P[i], q = P[i + 1], dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, df = (l - seg) / l / 2; if (i) { p.x += dx * df; p.y += dy * df; } q.x -= dx * df; q.y -= dy * df; }
      }
      thread(x, P.map(p => [p.x, p.y]), W < 760 ? 4 : 5);
      const e = P[N - 1]; x.fillStyle = css('--acc'); x.beginPath(); x.arc(e.x, e.y, W < 760 ? 6 : 8, 0, 7); x.fill();
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
    s6.style.position = 'relative'; s6.style.zIndex = 1;
  }

  /* 2 · Bordado: the thread stitches through every line of the sentence */
  if (v === 2) {
    const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg');
    sv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible';
    sv.innerHTML = '<defs><mask id="bm" maskUnits="userSpaceOnUse"><path id="bmp" fill="none" stroke="#fff" stroke-linecap="round"/></mask></defs><g mask="url(#bm)"><path id="bun" fill="none" stroke-linecap="round" style="stroke:var(--acc);opacity:.28"/><path id="bov" fill="none" stroke-linecap="butt" style="stroke:var(--acc)"/></g><circle id="bnd" r="5" style="fill:var(--acc)"/>';
    hero.prepend(sv);
    const mp = sv.querySelector('#bmp'), un = sv.querySelector('#bun'), ov = sv.querySelector('#bov'), nd = sv.querySelector('#bnd');
    const lines = () => {
      const r = document.createRange(); r.selectNodeContents(s6); const h = hero.getBoundingClientRect(), L = [];
      [...r.getClientRects()].forEach(b => { if (b.width < 2) return; const y = b.bottom - h.top; let l = L.find(o => Math.abs(o.y - y) < b.height * .5); if (!l) { l = { y, x0: 1e9, x1: -1e9, h: b.height }; L.push(l); } l.x0 = Math.min(l.x0, b.left - h.left); l.x1 = Math.max(l.x1, b.right - h.left); l.y = Math.max(l.y, y); });
      return L.sort((a, b) => a.y - b.y);
    };
    let t0 = null;
    const f = t => {
      if (t0 === null) t0 = t + 900;
      const W = hero.clientWidth, H = hero.clientHeight, L = lines(), fs = parseFloat(getComputedStyle(s6).fontSize), side = W < 760 ? 16 : 24;
      if (!L.length) return requestAnimationFrame(f);
      const sw = W < 760 ? 4 : 5; [un, ov].forEach(p => p.setAttribute('stroke-width', sw)); mp.setAttribute('stroke-width', sw * 4);
      let d = `M-20,${L[0].y - fs * .02}`, dir = 1;
      L.forEach((l, i) => {
        const y = l.y - fs * .02, a = dir > 0 ? l.x0 - side : l.x1 + side, b = dir > 0 ? l.x1 + side : l.x0 - side;
        d += ` L${a},${y} L${b},${y}`;
        const n = L[i + 1];
        if (n) { const ny = n.y - fs * .02, r = (ny - y) / 2, ex = dir > 0 ? Math.max(b, n.x1 + side) : Math.min(b, n.x0 - side); d += ` L${ex},${y} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${ex},${ny}`; }
        else { const r = Math.min(64, (H - y) / 3), ex = b, s = dir > 0 ? 1 : -1; d += ` L${ex},${y} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${ex + s * r},${y + r} L${ex + s * r},${H + 20}`; }
        dir = -dir;
      });
      [mp, un, ov].forEach(p => p.setAttribute('d', d));
      const len = ov.getTotalLength(), st = fs * .34;
      ov.setAttribute('stroke-dasharray', `${st} ${st * .55}`);
      ov.setAttribute('stroke-dashoffset', still ? 0 : -(t / 40) % (st * 1.55));
      const p = still ? 1 : Math.min(1, Math.max(0, (t - t0) / 3200)), e = 1 - Math.pow(1 - p, 3);
      mp.setAttribute('stroke-dasharray', `${len} ${len}`); mp.setAttribute('stroke-dashoffset', len * (1 - e));
      const pt = ov.getPointAtLength(len * e); nd.setAttribute('cx', pt.x); nd.setAttribute('cy', pt.y); nd.style.opacity = p < 1 ? 1 : 0;
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }

  /* 3 · Letras atadas: push the letters, each one stays tied to its place with a red thread */
  if (v === 3) {
    const C = canvas(2), ch = split(), S = ch.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    ch.forEach(c => { c.style.display = 'inline-block'; c.style.willChange = 'transform'; });
    const f = t => {
      const { x, W, H } = C; x.clearRect(0, 0, W, H);
      let ax = px, ay = py;
      if (idle()) { if (still) { ax = ay = -1e4; } else { const b = rel(s6); ax = b.x + b.w * (.5 + .5 * Math.sin(t / 1700)); ay = b.y + b.h * (.5 + .45 * Math.sin(t / 1100)); } }
      const rad = W < 760 ? 90 : 150;
      ch.forEach((c, i) => {
        const s = S[i], r = rel(c), hx = r.x + r.w / 2 - s.x, hy = r.y + r.h / 2 - s.y, dx = hx + s.x - ax, dy = hy + s.y - ay, dd = Math.hypot(dx, dy);
        if (dd < rad) { const k = (1 - dd / rad) * 2.4; s.vx += dx / (dd || 1) * k; s.vy += dy / (dd || 1) * k; }
        s.vx += -s.x * .045; s.vy += -s.y * .045; s.vx *= .86; s.vy *= .86; s.x += s.vx; s.y += s.vy;
        c.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) rotate(${(s.x * .25).toFixed(1)}deg)`;
        const m = Math.hypot(s.x, s.y);
        if (m > 3) {
          const lx = hx, ly = hy + r.h * .32;
          x.strokeStyle = css('--acc'); x.lineWidth = 1.5; x.beginPath(); x.moveTo(lx, ly);
          x.quadraticCurveTo(lx + s.x * .5, ly + s.y * .5 + m * .25, hx + s.x, hy + s.y + r.h * .32); x.stroke();
          x.fillStyle = css('--acc'); x.beginPath(); x.arc(lx, ly, 2.5, 0, 7); x.fill();
        }
      });
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }

  /* 4 · Peso vivo: letters lose weight and turn red where you pass, without moving the line breaks */
  if (v === 4) {
    const ch = split();
    const lock = () => { ch.forEach(c => { if (c.classList.contains('face6')) return; c.style.width = ''; c.style.fontVariationSettings = ''; c.style.fontWeight = ''; }); ch.forEach(c => { if (c.classList.contains('face6')) return; c.style.display = 'inline-block'; c.style.textAlign = 'center'; c.style.width = c.getBoundingClientRect().width + 'px'; }); };
    document.fonts.ready.then(lock); addEventListener('resize', lock); lock();
    const W = ch.map(() => 800), K = ch.map(() => 0);
    const f = t => {
      let ax = px, ay = py;
      if (idle()) { if (still) { ax = ay = -1e4; } else { const b = rel(s6); ax = b.x + b.w * (.5 + .55 * Math.sin(t / 1900)); ay = b.y + b.h * (.5 + .4 * Math.sin(t / 1300)); } }
      const rad = hero.clientWidth < 760 ? 110 : 220;
      ch.forEach((c, i) => {
        if (c.classList.contains('face6')) return;
        const r = rel(c), d = Math.hypot((r.x + r.w / 2 - ax) * .8, r.y + r.h / 2 - ay), k = Math.exp(-(d * d) / (2 * rad * rad * .35));
        K[i] += (k - K[i]) * .14; W[i] += ((800 - 600 * K[i]) - W[i]) * .14;
        c.style.fontWeight = Math.round(W[i]);
        c.style.transform = `scaleY(${(1 + .18 * K[i]).toFixed(3)})`; c.style.transformOrigin = '50% 80%';
        c.style.color = K[i] > .02 ? `color-mix(in srgb, var(--acc) ${Math.round(K[i] * 100)}%, currentColor)` : '';
      });
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }

  /* 5 · Zoom a la cara: scrolling pins the hero and the face grows until it fills the screen */
  if (v === 5) {
    const sp = document.createElement('div'); sp.style.height = '110svh'; hero.after(sp);
    hero.style.position = 'sticky'; hero.style.top = '0'; hero.style.zIndex = '0';
    document.querySelectorAll('body>section:not(.hero)').forEach(s => { s.style.position = 'relative'; s.style.zIndex = '1'; });
    const card = document.querySelector('.card6'); if (card) card.style.display = 'none';
    const ov = document.createElement('div'); ov.setAttribute('aria-hidden', 'true');
    ov.style.cssText = 'position:absolute;z-index:2;overflow:hidden;background:var(--acc);pointer-events:none;visibility:hidden';
    ov.innerHTML = '<img src="img/jose-cut-bw.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 42%;display:block;filter:contrast(1.1)">';
    hero.appendChild(ov);
    const row = hero.querySelector('.row6');
    const f = () => {
      const H = hero.clientHeight, W = hero.clientWidth, p = still ? 0 : Math.min(1, Math.max(0, scrollY / (innerHeight * 1.1)));
      if (p > 0) {
        const r = rel(face), e = p * p * (3 - 2 * p);
        const w = r.w + (W - r.w) * e, h = r.h + (H - r.h) * e, cx = r.x + r.w / 2 + (W / 2 - r.x - r.w / 2) * e, cy = r.y + r.h / 2 + (H / 2 - r.y - r.h / 2) * e;
        Object.assign(ov.style, { visibility: 'visible', left: cx - w / 2 + 'px', top: cy - h / 2 + 'px', width: w + 'px', height: h + 'px', borderRadius: (r.h / 2) * (1 - e) + 'px' });
        s6.style.animation = 'none'; s6.style.transform = 'none'; row.style.animation = 'none'; row.style.transform = 'none'; face.style.visibility = 'hidden'; s6.style.opacity = Math.max(0, 1 - e * 1.8); row.style.opacity = Math.max(0, 1 - e * 2.5);
      } else { ov.style.visibility = 'hidden'; face.style.visibility = ''; if (s6.style.animation) { s6.style.opacity = 1; row.style.opacity = 1; } row.style.opacity = ''; }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
})();
