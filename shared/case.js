// Case viewer shared by every version: opens a project inside the page from #juntos, #bego, #aznalcollar or #isotipo.
// A page can restyle it through --cv-font (display font) and by setting data-cv-theme="page" to use its own colours.
(function () {
  var J = window.JM, esc = J.esc;
  var css = '.cv{position:fixed;inset:0;z-index:100;overflow-y:auto;overscroll-behavior:contain;background:var(--cvb);color:var(--cvi);font-family:var(--cv-text,inherit);animation:cvin .4s cubic-bezier(.2,.8,.15,1)}' +
    '@keyframes cvin{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}' +
    '.cv *{box-sizing:border-box;min-width:0}' +
    '.cv{--cvside:var(--side,48px)}' +
    '.cv-bar{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;align-items:center;padding:16px var(--cvside) 0;pointer-events:none}' +
    '.cv-bar>*{pointer-events:auto;box-shadow:0 8px 32px -16px rgb(0 0 0 / .6)}' +
    '.cv-bar .lg{display:inline-flex;align-items:center;justify-content:center;height:56px;padding:0 24px;border-radius:999px;background:#121212;color:#F1ECE3;border:1px solid rgb(241 236 227 / .14)}' +
    '.cv-bar .lg svg{width:32px;height:16px;display:block}' +
    '.cv-x{all:unset;pointer-events:auto;cursor:pointer;display:inline-grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--cva);color:#121212}' +
    '.cv-x svg{width:16px;height:16px}.cv-x:hover{background:#121212;color:#F1ECE3}' +
    '.cv-x:focus-visible,.cv-bar .lg:focus-visible{outline:2px solid var(--cva);outline-offset:4px}' +
    '.cv-head{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px 64px;padding:96px var(--cvside) 96px;align-items:end}' +
    '.cv-head h2{font-family:var(--cv-font,inherit);margin:0}' +
    '.cv-head .d{margin:24px 0 0;max-width:56ch}' +
    '.cv-head .n{margin:16px 0 0;opacity:.6}' +
    '.cv-side{display:grid;gap:32px;align-content:end}' +
    '.cv-meta{display:grid;grid-template-columns:repeat(2,auto);justify-content:start;gap:8px 48px;margin:0}' +
    '.cv-meta dt{font-size:12px;line-height:16px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.6;margin-bottom:8px}' +
    '.cv-meta dd{margin:0;font-weight:800}' +
    '.cv-tags{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}' +
    '.cv-tags li{display:inline-flex;align-items:center;min-height:32px;padding:0 16px;border-radius:999px;box-shadow:inset 0 0 0 1.5px currentColor;font-size:12px;line-height:16px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}' +
    '.cv-imgs{display:grid;gap:0;margin:0 calc(-1 * var(--cvpad,0px))}' +
    '.cv-imgs img{display:block;width:100%;height:auto}' +
    '.cv-end{height:96px}' +
    '@media(max-width:760px){.cv-head{grid-template-columns:1fr;padding:64px var(--cvside) 64px}.cv-bar .lg,.cv-x{height:48px}.cv-x{width:48px}}' +
    '@media(prefers-reduced-motion:reduce){.cv{animation:none}}' +
    '.vback{display:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var V = document.createElement('div');
  V.className = 'cv'; V.hidden = true; V.setAttribute('role', 'dialog'); V.setAttribute('aria-modal', 'true'); V.setAttribute('aria-labelledby', 'cvT');
  document.body.appendChild(V);
  var back = document.createElement('a'); back.className = 'vback'; back.href = 'index.html'; back.textContent = 'Todas las versiones';
  document.body.appendChild(back);
  var last = null;
  function render(k) {
    var p = J.P[k], o = J.order, n = o[(o.indexOf(k) + 1) % o.length];
    var usePage = document.documentElement.dataset.cvTheme === 'page';
    if (!usePage) { V.style.setProperty('--cvb', p.pal.bg); V.style.setProperty('--cvi', p.pal.ink); V.style.setProperty('--cvs', p.pal.soft); V.style.setProperty('--cva', p.pal.acc); }
    V.innerHTML = '<div class="cv-bar"><a class="lg" href="#" aria-label="Cerrar y volver">' + J.svg('currentColor') + '</a><button class="cv-x" type="button" aria-label="Cerrar"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg></button></div>' +
      '<div class="cv-head"><div><h2 id="cvT">' + esc(p.name) + '</h2><p class="d">' + esc(p.d) + '</p>' + (p.note ? '<p class="n">' + esc(p.note) + '</p>' : '') + '</div>' +
      '<div class="cv-side"><dl class="cv-meta"><div><dt>Disciplinas</dt><dd>' + esc(p.field) + '</dd></div><div><dt>Herramientas</dt><dd>' + esc(p.tool) + '</dd></div></dl>' +
      (p.tags ? '<ul class="cv-tags" aria-label="Etiquetas">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</div></div>' +
      '<div class="cv-imgs">' + p.imgs.map(function (s, i) { var a = s.split(':'), d = a[1].split('x'); return '<img src="img/' + a[0] + '.webp" width="' + d[0] + '" height="' + d[1] + '" alt="' + esc(p.name) + ', lámina ' + (i + 1) + ' de ' + p.imgs.length + '"' + ' loading="eager" decoding="async">'; }).join('') + '</div><div class="cv-end"></div>';
    V.scrollTop = 0;
    V.querySelector('.cv-x').onclick = close;
    V.querySelector('.lg').onclick = function (e) { e.preventDefault(); close(); };
  }
  function open(k) {
    if (V.hidden) last = document.activeElement;
    render(k); V.hidden = false; document.documentElement.style.overflow = 'hidden';
    V.querySelector('.cv-x').focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('cv:open', { detail: k }));
  }
  function hide() { V.hidden = true; document.documentElement.style.overflow = ''; document.dispatchEvent(new CustomEvent('cv:close')); }
  function close() {
    hide();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  function route() { var k = location.hash.slice(1); if (J.P[k]) open(k); else if (!V.hidden) hide(); }
  addEventListener('hashchange', route);
  addEventListener('load', function () { setTimeout(function () { J.order.forEach(function (k) { J.P[k].imgs.forEach(function (s) { var im = new Image(); im.decoding = 'async'; im.src = 'img/' + s.split(':')[0] + '.webp'; }); }); }, 1200); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !V.hidden) close(); });
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-open]'); if (t) { e.preventDefault(); location.hash = t.dataset.open; } });
  J.openCase = function (k) { location.hash = k; };
  route();
})();
