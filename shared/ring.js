// Hover "hilo rojo": a red line runs around a button's edge, or along a link's underline.
// Pills and circles get the line on their edge (outside it when the button is already red); text links get it under the text.
(function () {
  var SEL = 'header nav a,.hcta,.acts6 a,.pj .go,.ct .links a,.ct .foot a,.ctl button,#open,.cv-wa,.cv-bk,.cv-x,.totop';
  var NS = 'http://www.w3.org/2000/svg';
  var css = document.createElement('style');
  css.textContent =
    '.rgl{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;fill:none;stroke:var(--ring,var(--acc,#FF2D20));stroke-width:2;stroke-linecap:square;stroke-dasharray:1.02;stroke-dashoffset:1.02;transition:stroke-dashoffset .8s cubic-bezier(.25,1,.5,1)}' +
    '.rg-on>.rgl{stroke-dashoffset:0}.ct .links a{--ring:currentColor}';
  document.head.appendChild(css);

  function isRed(c) { return /^rgba?\(255,\s*45,\s*32/.test(c); }
  function fit(el) {
    var s = el.querySelector(':scope>.rgl');
    if (!s) {
      s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'rgl'); s.setAttribute('aria-hidden', 'true');
      var p = document.createElementNS(NS, 'path'); p.setAttribute('pathLength', '1'); s.appendChild(p);
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.appendChild(s);
    }
    var cs = getComputedStyle(el), w = el.offsetWidth, h = el.offsetHeight, path = s.firstChild;
    var bb = parseFloat(cs.borderBottomWidth) || 0, rad = parseFloat(cs.borderTopLeftRadius) || 0, d, sw = 2, o = 0;
    s.style.width = w + 'px'; s.style.height = h + 'px';
    // Buttons whose arrow points left draw the line from right to left.
    var back = el.matches('.cv-bk,#prev');
    if (rad >= h / 2 - 1 || el.matches('.cv-x')) {
      // Pill or circle: inside the edge, or 4px outside it on a red button.
      if (isRed(cs.backgroundColor)) o = -4;
      var a = 1 + o, b = 1 + o, W = w - 1 - o, H = h - 1 - o, r = (H - b) / 2, m = w / 2;
      d = 'M' + m + ' ' + b + 'H' + (W - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (W - r) + ' ' + H + 'H' + (a + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (a + r) + ' ' + b + 'Z';
      if (W - r < m) d = 'M' + m + ' ' + b + 'A' + r + ' ' + r + ' 0 1 1 ' + m + ' ' + H + 'A' + r + ' ' + r + ' 0 1 1 ' + m + ' ' + b + 'Z';
      if (back) d = 'M' + m + ' ' + b + 'H' + (a + r) + 'A' + r + ' ' + r + ' 0 0 0 ' + (a + r) + ' ' + H + 'H' + Math.max(W - r, a + r) + 'A' + r + ' ' + r + ' 0 0 0 ' + Math.max(W - r, a + r) + ' ' + b + 'Z';
    } else if (bb > 0) {
      // Link that already has an underline: draw over it.
      sw = bb; var y = h - bb / 2; d = back ? 'M' + w + ' ' + y + 'H0' : 'M0 ' + y + 'H' + w;
    } else {
      // Plain text link: a line just under the text.
      var lh = parseFloat(cs.lineHeight) || 16, y2 = Math.min(h - 1, h / 2 + lh / 2 + 4);
      d = back ? 'M' + w + ' ' + y2 + 'H0' : 'M0 ' + y2 + 'H' + w;
    }
    path.setAttribute('d', d); s.style.strokeWidth = sw;
  }
  // A token per element: an off() before the next frame cancels a pending on().
  function on(el) { var k = el._rg = (el._rg || 0) + 1; fit(el); el.getBoundingClientRect(); requestAnimationFrame(function () { if (el._rg === k) el.classList.add('rg-on'); }); }
  function off(el) { el._rg = (el._rg || 0) + 1; el.classList.remove('rg-on'); }
  window.JMRING = { on: on, off: off };

  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var el = e.target.closest && e.target.closest(SEL);
    if (el && !el.contains(e.relatedTarget)) on(el);
  });
  document.addEventListener('pointerout', function (e) {
    var el = e.target.closest && e.target.closest(SEL);
    if (el && !el.contains(e.relatedTarget)) off(el);
  });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest(SEL); if (el && el.matches(':focus-visible')) on(el); });
  document.addEventListener('focusout', function (e) { var el = e.target.closest && e.target.closest(SEL); if (el) off(el); });
})();
