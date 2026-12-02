// Case viewer shared by every version: opens a project inside the page from #juntos, #bego, #aznalcollar or #isotipo.
// A page can restyle it through --cv-font (display font) and by setting data-cv-theme="page" to use its own colours.
(function () {
  var J = window.JM, esc = J.esc;
  var css = '' +
    '.cv{position:fixed;inset:0;z-index:100;overflow-y:auto;overscroll-behavior:contain;background:var(--cvb);color:var(--cvi);font-family:var(--cv-text,inherit);animation:cvin .35s cubic-bezier(.2,.7,.2,1)}' +
    '@keyframes cvin{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}' +
    '.cv *{box-sizing:border-box;min-width:0}' +
    '.cv-pad{padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}' +
    '.cv-bar{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:16px;padding-top:calc(env(safe-area-inset-top,0px) + 12px);padding-bottom:12px;background:color-mix(in srgb,var(--cvb) 88%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}' +
    '.cv-bar strong{font-size:17px}' +
    '.cv-x{all:unset;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:var(--cvi);color:var(--cvb);font-weight:600;font-size:15px}' +
    '.cv-x:focus-visible,.cv-next button:focus-visible{outline:3px solid var(--cva);outline-offset:3px}' +
    '.cv-head{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:24px 64px;padding-block:clamp(32px,5vw,72px) clamp(24px,3vw,40px);align-items:end}' +
    '.cv-head h2{font-family:var(--cv-font,inherit);font-size:clamp(48px,7vw,104px);line-height:1.02;letter-spacing:-.025em;margin:0;font-weight:700}' +
    '.cv-head .d{color:var(--cvs);margin:18px 0 0;max-width:60ch;line-height:1.55}' +
    '.cv-head .n{font-size:14px;color:var(--cvs);margin:14px 0 0}' +
    '.cv-meta{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:4px 32px;margin:0;font-size:15px}' +
    '.cv-meta dt{color:var(--cvs);font-size:14px}.cv-meta dd{margin:0;font-weight:600}' +
    '.cv-imgs{display:grid;gap:clamp(8px,1.2vw,16px);max-width:1240px;margin:0 auto}' +
    '.cv-imgs img{display:block;width:100%;height:auto;border-radius:4px;background:color-mix(in srgb,var(--cvi) 8%,transparent)}' +
    '.cv-next{max-width:1240px;margin:0 auto;padding-block:clamp(48px,7vw,100px)}' +
    '.cv-next button{all:unset;cursor:pointer;display:grid;gap:8px}' +
    '.cv-next span{color:var(--cvs)}' +
    '.cv-next strong{font-family:var(--cv-font,inherit);font-size:clamp(40px,6vw,84px);letter-spacing:-.025em;line-height:1.04}' +
    '.cv-next button:hover strong{color:var(--cva)}' +
    '@media(max-width:800px){.cv-head{grid-template-columns:1fr}.cv-meta{grid-template-columns:repeat(2,auto)}}' +
    '@media(prefers-reduced-motion:reduce){.cv{animation:none}}' +
    '.vback{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:90;background:#111;color:#fff;font:600 13px/1 system-ui,sans-serif;padding:11px 14px;border-radius:999px;text-decoration:none;box-shadow:0 1px 2px rgb(0 0 0 / .2)}' +
    '.vback:hover{background:#0047FF}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var V = document.createElement('div');
  V.className = 'cv cv-pad'; V.hidden = true; V.setAttribute('role', 'dialog'); V.setAttribute('aria-modal', 'true'); V.setAttribute('aria-labelledby', 'cvT');
  document.body.appendChild(V);
  var back = document.createElement('a'); back.className = 'vback'; back.href = 'index.html'; back.textContent = 'Todas las versiones';
  document.body.appendChild(back);
  var last = null;
  function render(k) {
    var p = J.P[k], o = J.order, n = o[(o.indexOf(k) + 1) % o.length];
    var usePage = document.documentElement.dataset.cvTheme === 'page';
    if (!usePage) { V.style.setProperty('--cvb', p.pal.bg); V.style.setProperty('--cvi', p.pal.ink); V.style.setProperty('--cvs', p.pal.soft); V.style.setProperty('--cva', p.pal.acc); }
    V.innerHTML = '<div class="cv-bar"><strong>' + esc(p.name) + '</strong><button class="cv-x" type="button">Cerrar</button></div>' +
      '<div class="cv-head"><div><h2 id="cvT">' + esc(p.name) + '</h2><p class="d">' + esc(p.d) + '</p>' + (p.note ? '<p class="n">' + esc(p.note) + '</p>' : '') + '</div>' +
      '<dl class="cv-meta"><div><dt>Año</dt><dd>' + esc(p.year) + '</dd></div><div><dt>Disciplina</dt><dd>' + esc(p.field) + '</dd></div><div><dt>Herramienta</dt><dd>' + esc(p.tool) + '</dd></div></dl></div>' +
      '<div class="cv-imgs">' + p.imgs.map(function (s, i) { var a = s.split(':'), d = a[1].split('x'); return '<img src="img/' + a[0] + '.webp" width="' + d[0] + '" height="' + d[1] + '" alt="' + esc(p.name) + ', lámina ' + (i + 1) + ' de ' + p.imgs.length + '"' + (i > 1 ? ' loading="lazy"' : '') + ' decoding="async">'; }).join('') + '</div>' +
      '<div class="cv-next"><button type="button" data-go="' + n + '"><span>Siguiente proyecto</span><strong>' + esc(J.P[n].name) + '</strong></button></div>';
    V.scrollTop = 0;
    V.querySelector('.cv-x').onclick = close;
    V.querySelector('[data-go]').onclick = function () { location.hash = n; };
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
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !V.hidden) close(); });
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-open]'); if (t) { e.preventDefault(); location.hash = t.dataset.open; } });
  J.openCase = function (k) { location.hash = k; };
  route();
})();
