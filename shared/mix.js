// CV content (from José María's CV, 2026-12) and the section builder shared by the m01–m05 prototypes.
(function () {
  var J = window.JM, e = J.esc;
  J.cv = {
    role: 'Diseñador UX/UI y maquetador web',
    linkedin: 'https://www.linkedin.com/in/josemariabernalgomez',
    profile: 'Trabajo entre el diseño y el código. Investigo qué necesita la gente, lo convierto en flujos y prototipos en Figma y después lo maqueto en HTML y CSS para que funcione igual en cualquier pantalla.',
    jobs: [
      { r: 'Diseñador web UX/UI y maquetador', c: 'Inycom · Nunsys', y: '2024–2026', d: 'Interfaces web corporativas: wireframes, prototipos en Figma, flujos de usuario y arquitectura de información. Maquetación responsive en HTML y CSS/SCSS.' },
      { r: 'Frontend developer y maquetador', c: 'NTT Data', y: '2021–2023', d: 'Maquetación pixel perfect y componentes responsive para Red Eléctrica, Heineken, Seguridad Social y Orange.' },
      { r: 'Formador de FP Dual', c: 'NTT Data', y: '2021', d: 'Formación en CSS/Sass y buenas prácticas de maquetación en el bootcamp interno de DFront.' },
      { r: 'Frontend developer en prácticas', c: 'NTT Data (antes everis)', y: '2020', d: 'Maquetación, lógica de componentes y corrección de incidencias visuales.' }
    ],
    clients: ['Red Eléctrica', 'Heineken', 'Seguridad Social', 'Orange'],
    study: [
      { t: 'Bootcamp UX/UI Designer', c: 'Upgrade Hub', y: '2023' },
      { t: 'CFGS Desarrollo de Aplicaciones Web', c: 'IES Camas (Sevilla)', y: '2017–2020' }
    ],
    skills: ['Investigación de usuarios', 'Entrevistas de usuario', 'Benchmark y competencia', 'Flujos de usuario', 'Arquitectura de información', 'Wireframes', 'Prototipado', 'Usabilidad', 'Visión de producto', 'Diseño de interfaces', 'Identidad visual'],
    code: ['Figma', 'HTML', 'CSS / SCSS', 'Responsive', 'Illustrator', 'Photoshop'],
    langs: 'Español nativo, inglés B1',
    avail: 'Incorporación inmediata'
  };
  J.keywords = J.keywords.concat(['product designer', 'maquetador web', 'UX/UI y frontend', 'HTML y CSS', 'SCSS', 'investigación de usuarios', 'prototipado en Figma']);

  // Every section as {id, label, html}. Pages style the classes: .k kicker, h2, .lead, .rows, .chips, .img, .go
  J.sections = function () {
    var C = J.cv, out = [];
    out.push({ id: 'inicio', label: 'Inicio', html:
      '<h2>José María<br>Bernal</h2><p class="lead">' + e(C.role) + '. Diseño la interfaz y también la construyo.</p><img class="me" src="img/jose-cut.webp" alt="Retrato de José María Bernal">' });
    out.push({ id: 'perfil', label: 'Perfil', html:
      '<h2>Perfil</h2><p class="lead">' + e(C.profile) + '</p><p class="meta">' + e(C.langs) + '. ' + e(C.avail) + '.</p>' });
    out.push({ id: 'experiencia', label: 'Experiencia', html:
      '<h2>Experiencia</h2><ol class="rows">' + C.jobs.map(function (j) { return '<li><span>' + e(j.y) + '</span><b>' + e(j.r) + '</b><em>' + e(j.c) + '</em><small>' + e(j.d) + '</small></li>'; }).join('') + '</ol>' });
    J.order.forEach(function (k, i) {
      var p = J.P[k];
      out.push({ id: k, label: p.name, project: k, html:
        '<p class="k">' + e([p.field, p.year].filter(Boolean).join(', ')) + '</p><h2>' + e(p.name) + '</h2><p class="lead">' + e(p.sub) + '. ' + e(p.short) + '</p><img class="img" src="img/' + p.cover + '.webp" alt="' + e(p.name) + '"><button type="button" class="go" data-open="' + k + '">Ver el proyecto</button>' });
    });
    out.push({ id: 'habilidades', label: 'Habilidades', html:
      '<h2>Habilidades</h2><ul class="chips">' + C.skills.concat(C.code).map(function (s) { return '<li>' + e(s) + '</li>'; }).join('') + '</ul><ol class="rows">' + C.study.map(function (s) { return '<li><span>' + e(s.y) + '</span><b>' + e(s.t) + '</b><em>' + e(s.c) + '</em></li>'; }).join('') + '</ol>' });
    out.push({ id: 'contacto', label: 'Contacto', html:
      '<h2>¿Hablamos?</h2><p class="lead">Busco puestos de product designer o UX/UI, en remoto o freelance. ' + e(C.avail) + '.</p><p class="links"><a href="' + C.linkedin + '">LinkedIn ↗</a><a href="' + J.behance + '">Behance ↗</a></p>' });
    return out;
  };
})();

// Torch: a full-screen canvas of darkness with a soft hole that follows the pointer (wanders by itself when idle).
// o: {color:'4,6,12', alpha:.94, r:180, shape:fn(ctx,x,y,r) optional, holes:fn(ctx) optional}
window.JM.torch = function (cv, o) {
  var x = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2, r: o.r || 180, rr: o.r || 180, a: o.alpha == null ? .94 : o.alpha, aa: 0, on: true, idle: 0, auto: true, px: innerWidth / 2, py: innerHeight / 2 };
  T.aa = T.a;
  function size() { var d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; x.setTransform(d, 0, 0, d, 0, 0); }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', function (ev) { T.auto = false; T.idle = performance.now(); T.tx = T.px = ev.clientX; T.ty = T.py = ev.clientY; });
  addEventListener('pointerdown', function (ev) { T.auto = false; T.idle = performance.now(); T.tx = T.px = ev.clientX; T.ty = T.py = ev.clientY; });
  function f(ts) {
    if (!still && performance.now() - T.idle > 3500) { var a = ts / 2100; T.tx = innerWidth * (.5 + .3 * Math.sin(a * 1.3)); T.ty = innerHeight * (.5 + .26 * Math.sin(a * .9 + 1)); }
    T.x += (T.tx - T.x) * .13; T.y += (T.ty - T.y) * .13; T.rr += (T.r - T.rr) * .1; T.aa += ((T.on ? T.a : 0) - T.aa) * .08;
    x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, innerWidth, innerHeight);
    if (T.aa > .005) {
      x.fillStyle = 'rgba(' + o.color + ',' + T.aa + ')'; x.fillRect(0, 0, innerWidth, innerHeight);
      x.globalCompositeOperation = 'destination-out';
      if (o.shape) o.shape(x, T.x, T.y, T.rr);
      else { var g = x.createRadialGradient(T.x, T.y, 0, T.x, T.y, T.rr); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.6, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(T.x, T.y, T.rr, 0, 7); x.fill(); }
      if (o.holes) o.holes(x);
      x.globalCompositeOperation = 'source-over';
    }
    requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
  return T;
};
