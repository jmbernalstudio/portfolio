// Page transition "Nombre de la página": a red panel rises, the page name's letters come up, then the panel leaves upwards.
// Loaded in <head> so the panel covers the page before the first paint.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var J = window.JMTR = {};
  var KEY = 'jm-tr', EASE = 'cubic-bezier(.65,0,.35,1)', OUT = 'cubic-bezier(.25,1,.5,1)';
  var page = /proyectos\.html$/.test(location.pathname) ? 'Proyectos' : 'Inicio';
  var busy = false, P = null, W = null;

  var css = document.createElement('style');
  css.textContent =
    '.trp{position:fixed;inset:0;z-index:1000;display:flex;align-items:flex-end;padding:0 var(--side,32px) 64px;background:var(--acc,#FF2D20);color:#121212;pointer-events:auto;will-change:transform}' +
    '.trp[hidden]{display:none}' +
    '.trn{margin:0;font-family:var(--f-display,"Manrope",system-ui,sans-serif);font-weight:800;font-size:var(--t2,112px);line-height:var(--l2,112px);letter-spacing:-.055em;max-width:100%}' +
    '.trw{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:top;padding:0 .12em .12em 0;margin:0 -.12em -.12em 0}' +
    '.trw>span{display:inline-block;will-change:transform}';
  document.head.appendChild(css);

  function a(el, k, o) { o.fill = 'both'; return el.animate(k, o).finished; }
  function build() {
    P = document.createElement('div'); P.className = 'trp'; P.setAttribute('aria-hidden', 'true');
    W = document.createElement('p'); W.className = 'trn'; P.appendChild(W);
    document.documentElement.appendChild(P);
  }
  function setName(name, up) {
    W.innerHTML = '';
    name.split(' ').forEach(function (w, i) {
      if (i) W.appendChild(document.createTextNode(' '));
      var s = document.createElement('span'); s.className = 'trw';
      Array.from(w).forEach(function (c) { var l = document.createElement('span'); l.textContent = c; if (!up) l.style.transform = 'translateY(100%)'; s.appendChild(l); });
      W.appendChild(s);
    });
  }
  function letters() {
    var L = W.querySelectorAll('.trw>span'), step = Math.min(30, 300 / Math.max(L.length, 1));
    return Promise.all(Array.prototype.map.call(L, function (l, i) {
      return a(l, [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 420, delay: i * step, easing: OUT });
    }));
  }
  function cover(name) {
    if (!P) build();
    setName(name, false); P.hidden = false;
    return a(P, [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 460, easing: EASE }).then(letters);
  }
  function reveal() {
    return a(P, [{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 560, delay: 120, easing: EASE })
      .then(function () { P.hidden = true; P.getAnimations().forEach(function (x) { x.cancel(); }); });
  }

  // Run fn behind the panel: cover with the name, swap, reveal.
  J.run = function (name, fn) {
    if (still || busy) { fn(); return; }
    busy = true;
    cover(name).then(function () { fn(); return new Promise(requestAnimationFrame); }).then(reveal).then(function () { busy = false; });
  };
  J.page = page;
  if (still) return;

  // Page open: start covered. Coming from a transition the name is already up; otherwise the letters rise first.
  var came = null;
  try { came = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {}
  build();
  busy = true;
  if (came) setName(came, true);
  function ready() {
    var go;
    if (came) go = Promise.resolve();
    else {
      var M = window.JM, k = location.hash.slice(1), n = M && M.P && M.P[k] ? M.P[k].name : page;
      setName(n, false); go = letters();
    }
    var fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 400); })]) : Promise.resolve();
    Promise.all([go, fonts]).then(reveal).then(function () { busy = false; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();

  // Links to the other page: cover, then navigate.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target.closest && e.target.closest('a[href]');
    if (!t || t.target === '_blank' || t.hasAttribute('download') || t.closest('.cv-bk')) return;
    var u = new URL(t.href, location.href), norm = function (x) { return x.replace(/index\.html$/, ''); };
    if (u.origin !== location.origin || norm(u.pathname) === norm(location.pathname) || !/(\/|index\.html|proyectos\.html)$/.test(u.pathname)) return;
    e.preventDefault();
    if (busy) return;
    busy = true;
    var name = /proyectos\.html$/.test(u.pathname) ? 'Proyectos' : 'Inicio';
    cover(name).then(function () {
      try { sessionStorage.setItem(KEY, name); } catch (e) {}
      location.href = u.href;
    });
  }, true);

  // Back/forward cache: never come back to a covered page.
  addEventListener('pageshow', function (e) { if (e.persisted && P) { P.getAnimations().forEach(function (x) { x.cancel(); }); P.hidden = true; busy = false; } });
})();
