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
})();
