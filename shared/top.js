// "Ir arriba": red round button with an up chevron, shown once you have scrolled down on the home page or inside a project.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var home = !/proyectos\.html$/.test(location.pathname);
  var css = document.createElement('style');
  css.textContent =
    '.totop{position:fixed;right:var(--side,16px);bottom:calc(var(--tb,16px) + env(safe-area-inset-bottom,0px) + var(--vvb,0px));z-index:120;display:grid;place-items:center;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:var(--acc,#FF2D20);color:#121212;cursor:pointer;box-shadow:0 16px 40px -16px rgb(0 0 0 / .6);' +
    'opacity:0;transform:translateY(24px);pointer-events:none;transition:opacity .4s,transform .5s cubic-bezier(.25,1,.5,1),bottom .4s cubic-bezier(.25,1,.5,1),background-color .2s}' +
    '.totop.show{opacity:1;transform:none;pointer-events:auto}' +
    '.totop svg{width:16px;height:16px}' +
    '.totop:focus-visible{outline:2px solid var(--acc,#FF2D20);outline-offset:4px}';
  document.head.appendChild(css);

  var b = document.createElement('button');
  b.type = 'button'; b.className = 'totop'; b.setAttribute('aria-label', 'Ir arriba');
  b.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="butt" stroke-linejoin="miter" aria-hidden="true"><path d="M3 10.5 8 5.5l5 5"/></svg>';
  document.body.appendChild(b);

  var V, chip = document.querySelector('.wfk');
  function inCase() { V = document.querySelector('.cv'); return V && !V.hidden; }
  function update() {
    var on = inCase() ? V.scrollTop > innerHeight * .8 : home && scrollY > innerHeight * 1.5;
    b.classList.toggle('show', on);
    // On the home page the JM chip sits bottom right: stack above it.
    var y = 16;
    if (!inCase() && chip && chip.classList.contains('show')) y = 16 + chip.offsetHeight + 8;
    b.style.setProperty('--tb', y + 'px');
  }
  // Capture catches scrolling inside the project view as well as the page.
  document.addEventListener('scroll', update, { capture: true, passive: true });
  addEventListener('resize', update);
  document.addEventListener('cv:open', function () { requestAnimationFrame(update); });
  document.addEventListener('cv:close', function () { requestAnimationFrame(update); });
  if (chip && window.ResizeObserver) new ResizeObserver(update).observe(chip);
  if (chip && window.MutationObserver) new MutationObserver(update).observe(chip, { attributes: true, attributeFilter: ['class'] });
  b.addEventListener('click', function () {
    var o = { top: 0, behavior: still ? 'auto' : 'smooth' };
    if (inCase()) V.scrollTo(o); else scrollTo(o);
  });
  update();

  // iOS Safari: when the toolbars slide in, the visible area shrinks but fixed elements stay
  // pinned to the larger layout viewport, so they end up glued to (or under) the bars.
  // Track the visible area and push the floating UI back inside it.
  var vv = window.visualViewport, R = document.documentElement.style, raf = 0;
  function fitVV() {
    raf = 0;
    if (!vv || vv.scale > 1.01) { R.setProperty('--vvt', '0px'); R.setProperty('--vvb', '0px'); return; }
    var t = Math.max(0, Math.round(vv.offsetTop)), bt = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
    R.setProperty('--vvt', t + 'px'); R.setProperty('--vvb', bt + 'px');
  }
  function q() { if (!raf) raf = requestAnimationFrame(fitVV); }
  if (vv) { vv.addEventListener('resize', q); vv.addEventListener('scroll', q); addEventListener('scroll', q, { passive: true }); }
  fitVV();

  // Al cambiar de pestaña, el título llama a volver (Jose eligió esta idea el 2026-12-04).
  var T0 = document.title, TM = ['¿Hablamos?', 'El hilo sigue aquí'], tk = 0, ti;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { T0 = document.title; tk = 1; document.title = TM[0]; ti = setInterval(function () { document.title = TM[tk++ % 2]; }, 1500); }
    else { clearInterval(ti); document.title = T0; }
  });

  // ?dbg: on-screen readout to diagnose iOS viewport issues on a real phone.
  if (/[?&]dbg/.test(location.search)) {
    var P = document.createElement('pre');
    P.style.cssText = 'position:fixed;left:8px;top:50%;z-index:9999;margin:0;padding:8px;max-width:calc(100% - 16px);background:rgba(0,0,0,.85);color:#0f0;font:11px/1.35 monospace;white-space:pre-wrap;pointer-events:none';
    document.body.appendChild(P);
    var show = function () {
      var d = document.documentElement, W = d.clientWidth, o = [];
      document.querySelectorAll('body *').forEach(function (e) {
        if (e === P) return; var r = e.getBoundingClientRect();
        if (!(r.width && (r.right > W + .5 || r.left < -.5))) return;
        var a = e.parentElement, c = 0; while (a && a !== document.body) { if (getComputedStyle(a).overflowX !== 'visible') { c = 1; break; } a = a.parentElement; }
        if (!c) o.push([Math.round(r.right), e.tagName + '.' + (e.getAttribute('class') || '') + '#' + e.id]);
      });
      o.sort(function (a, b) { return b[0] - a[0]; });
      var h = document.querySelector('header'), hr = h && h.getBoundingClientRect();
      P.textContent = 'inner ' + innerWidth + 'x' + innerHeight + '  client ' + W + 'x' + d.clientHeight + '\nscrollW ' + d.scrollWidth + ' bodyW ' + document.body.scrollWidth +
        '\nvv ' + (vv ? Math.round(vv.width) + 'x' + Math.round(vv.height) + ' off ' + Math.round(vv.offsetLeft) + ',' + Math.round(vv.offsetTop) + ' sc ' + vv.scale.toFixed(3) : '-') +
        '\nvvt ' + R.getPropertyValue('--vvt') + ' vvb ' + R.getPropertyValue('--vvb') + '  scrollX ' + scrollX +
        '\nheader ' + (hr ? Math.round(hr.left) + '..' + Math.round(hr.right) : '-') +
        '\n' + o.slice(0, 6).map(function (x) { return x[0] + ' ' + x[1].slice(0, 40); }).join('\n');
    };
    setInterval(show, 300);
  }
})();
