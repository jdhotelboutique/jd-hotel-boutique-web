/* Generado por tools/build.mjs — no editar: editar las fuentes en assets/ y volver a correr el script. */
/* assets/js/pages/nosotros.js */
/* Página Nosotros: historia, concepto, valores, servicios, galería y ubicación. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var current = 0;

  function hero() {
    return '<section class="hero hero--page" aria-labelledby="nos-title">' +
      '<div class="hero__media">' + u.img('hotel', 'entrada', { priority: true, cover: true }) + '</div>' +
      '<div class="container hero__content">' +
        '<span class="eyebrow eyebrow--light">' + u.esc(t('nos.eyebrow')) + '</span>' +
        '<h1 class="hero__title" id="nos-title">' + u.esc(t('nos.titulo')) + '</h1>' +
        '<p class="hero__quote">' + u.esc(t('inicio.hero.titulo')) + '</p>' +
      '</div>' +
    '</section>';
  }

  function historia() {
    var ps = t('nos.historia.parrafos').map(function (p) { return '<p>' + u.esc(p) + '</p>'; }).join('');
    return '<section class="section" aria-labelledby="historia-title"><div class="container split-media split-media--rev">' +
      '<div class="media media--frame" data-reveal="clip">' + u.img('hotel', 'recepcion', { sizes: '(min-width: 960px) 50vw, 100vw' }) + '</div>' +
      '<div style="display:grid;gap:1.5rem">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('nos.historia.eyebrow')) + '</span>' +
        '<h2 class="title-lg" id="historia-title" data-reveal style="--d:100ms">' + u.esc(t('nos.historia.titulo')) + '</h2>' +
        '<div class="prose" data-reveal style="--d:160ms">' + ps + '</div>' +
        '<p class="demo-tag" data-reveal>' + u.esc(t('nos.historia.demo')) + '</p>' +
      '</div>' +
    '</div></section>';
  }

  function concepto() {
    var names = JD.habitaciones.map(function (h) { return '<span>' + u.esc(h.nombre) + '</span>'; }).join('');
    return '<section class="section section--alt" aria-labelledby="concepto-title" style="padding-bottom:0;overflow:hidden"><div class="container">' +
      '<div class="section-head section-head--center" style="margin-bottom:0">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('nos.concepto.eyebrow')) + '</span>' +
        '<h2 class="title-xl" id="concepto-title" data-reveal style="--d:100ms">' + u.esc(t('nos.concepto.titulo')) + '</h2>' +
        '<p class="lead" data-reveal style="--d:160ms">' + u.esc(t('nos.concepto.texto')) + '</p>' +
      '</div></div>' +
      '<div class="marquee" aria-hidden="true" data-anim><div class="marquee__track">' + names + names + '</div></div>' +
      '<div class="section" style="padding-top:clamp(3rem,6vw,5rem)"><div class="container">' +
        '<div class="section-head"><span class="eyebrow" data-reveal>' + u.esc(t('nos.valores.eyebrow')) + '</span>' +
        '<h2 class="title-lg" data-reveal style="--d:100ms">' + u.esc(t('nos.valores.titulo')) + '</h2></div>' +
        '<div class="values">' + t('nos.valores.items').map(function (v, i) {
          return '<div class="value" data-reveal style="--d:' + (i * 100) + 'ms"><span aria-hidden="true">0' + (i + 1) + '</span><h3>' + u.esc(v.titulo) + '</h3><p>' + u.esc(v.texto) + '</p></div>';
        }).join('') + '</div>' +
      '</div></div>' +
    '</section>';
  }

  function servicios() {
    var S = JD.hotel.servicios, P = JD.hotel.politicas;
    return '<section class="section" aria-labelledby="servicios-title"><div class="container split-media" style="align-items:start">' +
      '<div style="display:grid;gap:1.5rem">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('nos.servicios.eyebrow')) + '</span>' +
        '<h2 class="title-lg" id="servicios-title" data-reveal style="--d:100ms">' + u.esc(t('nos.servicios.titulo')) + '</h2>' +
        '<ul class="services" data-reveal style="--d:160ms">' + S.lista.map(function (s) { return '<li>' + u.esc(t('servicios.' + s)) + '</li>'; }).join('') + '</ul>' +
        (S.demo ? '<p class="demo-tag">' + u.esc(t('comun.datoDemo')) + '</p>' : '') +
      '</div>' +
      '<div style="display:grid;gap:1.5rem;align-content:start">' +
        '<h2 class="title-lg" data-reveal>' + u.esc(t('nos.politicas.titulo')) + '</h2>' +
        '<ul class="policies" data-reveal style="--d:100ms">' +
          '<li>' + u.esc(t('footer.checkIn') + ' ' + JD.hotel.horarios.checkIn + ' · ' + t('footer.checkOut') + ' ' + JD.hotel.horarios.checkOut) + '</li>' +
          P.lista.map(function (p) { return '<li>' + u.esc(JD.i18n.pick(p)) + '</li>'; }).join('') +
        '</ul>' +
        (P.demo ? '<p class="demo-tag">' + u.esc(t('comun.datoDemo')) + '</p>' : '') +
      '</div>' +
    '</div></section>';
  }

  function galeria() {
    var items = JD.imagenes.galeria.map(function (k, i) {
      var alt = t('alt.' + JD.imagenes.hotel[k].alt);
      return '<button type="button" data-gallery="' + i + '" aria-label="' + u.esc(t('nos.galeria.abrir', { alt: alt })) + '" data-reveal="clip" style="--d:' + (i * 120) + 'ms">' +
        u.img('hotel', k, { sizes: '(min-width: 900px) 50vw, 100vw' }) + '</button>';
    }).join('');
    return '<section class="section section--alt" aria-labelledby="galeria-title"><div class="container">' +
      '<div class="section-head"><span class="eyebrow" data-reveal>' + u.esc(t('nos.galeria.eyebrow')) + '</span>' +
      '<h2 class="title-xl" id="galeria-title" data-reveal style="--d:100ms">' + u.esc(t('nos.galeria.titulo')) + '</h2></div>' +
      '<div class="masonry">' + items + '</div>' +
    '</div></section>';
  }

  /* ---------- Lightbox ---------- */
  function lightbox() {
    var d = u.$('#lightbox');
    if (d) return d;
    d = document.createElement('dialog');
    d.className = 'lightbox'; d.id = 'lightbox';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lb]');
      if (b) showLightbox(current + (b.getAttribute('data-lb') === 'next' ? 1 : -1));
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') showLightbox(current + 1);
      if (e.key === 'ArrowLeft') showLightbox(current - 1);
    });
    return d;
  }

  function showLightbox(i) {
    var keys = JD.imagenes.galeria, d = lightbox();
    current = (i + keys.length) % keys.length;
    var k = keys[current], alt = t('alt.' + JD.imagenes.hotel[k].alt);
    d.setAttribute('aria-label', alt);
    d.innerHTML = '<div class="lightbox__inner">' +
      u.img('hotel', k, { sizes: '100vw', alt: alt }) +
      '<div class="lightbox__bar"><span>' + (current + 1) + ' / ' + keys.length + ' · ' + u.esc(alt) + '</span>' +
        '<span style="display:flex;gap:.5rem">' +
          '<button type="button" class="icon-btn" data-lb="prev" aria-label="' + u.esc(t('a11y.anterior')) + '">' + u.icon('arrowLeft') + '</button>' +
          '<button type="button" class="icon-btn" data-lb="next" aria-label="' + u.esc(t('a11y.siguiente')) + '">' + u.icon('arrow') + '</button>' +
          '<button type="button" class="icon-btn" data-close aria-label="' + u.esc(t('a11y.cerrar')) + '">' + u.icon('close') + '</button>' +
        '</span></div></div>';
    if (!d.open) d.showModal();
  }

  JD.pages.nosotros = {
    render: function () { return hero() + historia() + concepto() + servicios() + galeria() + JD.layout.ubicacion(); },
    init: function (main) {
      if (main.__nosBound) return;
      main.__nosBound = true;
      main.addEventListener('click', function (e) {
        var g = e.target.closest('[data-gallery]');
        if (g) showLightbox(parseInt(g.getAttribute('data-gallery'), 10));
      });
    }
  };
})(window.JD);
