/* Página de inicio. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var DESTACADAS = ['01', '02', '03', '04', '07', '10', '13', '16'];
  var floorsIO = null;

  function hero() {
    /* Solo la foto del hotel, a pantalla completa. El texto va en la bienvenida, justo debajo. */
    return '<section class="hero hero--home" aria-label="' + u.esc(JD.hotel.nombre) + '">' +
      '<div class="hero__media">' + u.img('hotel', 'fachada', { priority: true, cover: true }) + '</div>' +
      '<a class="hero__scroll" href="#bienvenida" data-anim aria-label="' + u.esc(t('comun.desliza')) + '"><span aria-hidden="true">' + u.esc(t('comun.desliza')) + '</span></a>' +
    '</section>';
  }

  function welcome() {
    return '<section class="section welcome" id="bienvenida" aria-labelledby="hero-title"><div class="container welcome__inner">' +
      '<span class="eyebrow" data-reveal>' + u.esc(t('inicio.hero.eyebrow')) + '</span>' +
      '<h1 class="welcome__title" id="hero-title" data-reveal style="--d:60ms">' + u.esc(t('inicio.hero.titulo')) + '</h1>' +
      '<p class="lead" data-reveal style="--d:100ms">' + u.esc(t('inicio.hero.sub')) + '</p>' +
      '<div class="welcome__ctas" data-reveal style="--d:140ms">' +
        u.bookingLink('btn btn--gold', t('inicio.hero.cta')) +
        '<a class="btn btn--ghost" href="habitaciones.html">' + u.esc(t('inicio.hero.cta2')) + u.icon('arrow') + '</a>' +
      '</div>' +
    '</div></section>';
  }

  function intro() {
    var stats = [
      { n: JD.habitaciones.length, k: 'habitaciones' },
      { n: JD.hotel.pisos.length, k: 'pisos' },
      { n: JD.habitaciones.length, k: 'destinos' }
    ].map(function (s, i) {
      return '<div class="stat" data-reveal style="--d:' + (i * 120) + 'ms"><span class="stat__num" data-count="' + s.n + '">' + s.n + '</span><span class="stat__label">' + u.esc(t('inicio.intro.stats.' + s.k)) + '</span></div>';
    }).join('');
    return '<section class="section" aria-labelledby="intro-title"><div class="container intro">' +
      '<div class="intro__grid">' +
        '<div class="section-head" style="margin:0">' +
          '<span class="eyebrow" data-reveal>' + u.esc(t('inicio.intro.eyebrow')) + '</span>' +
          '<h2 class="title-xl" id="intro-title" data-reveal style="--d:100ms">' + u.esc(t('inicio.intro.titulo')) + '</h2>' +
        '</div>' +
        '<div class="intro__text" data-reveal style="--d:200ms"><p>' + u.esc(t('inicio.intro.texto')) + '</p>' +
          '<p style="margin-top:1.5rem"><a class="link-arrow" href="nosotros.html">' + u.esc(t('nav.nosotros')) + u.icon('arrow') + '</a></p></div>' +
      '</div>' +
      '<div class="stats">' + stats + '</div>' +
    '</div></section>';
  }

  function floors() {
    var pisos = JD.hotel.pisos;
    var figures = pisos.map(function (p, i) {
      return '<figure class="' + (i === 0 ? 'is-active' : '') + '" data-floor-media="' + i + '">' + u.img('hotel', p.imagen, { alt: '', sizes: '(min-width: 960px) 50vw, 100vw' }) + '</figure>';
    }).join('');
    var steps = pisos.map(function (p, i) {
      var k = 'inicio.pisos.' + p.clave + '.';
      return '<article class="floor' + (i === 0 ? ' is-active' : '') + '" data-floor="' + i + '">' +
        '<div class="floor__media media" data-reveal="clip">' + u.img('hotel', p.imagen, { sizes: '100vw' }) + '</div>' +
        '<span class="floor__num" aria-hidden="true" data-reveal>0' + p.numero + '</span>' +
        '<span class="floor__label" data-reveal>' + u.esc(t('comun.piso') + ' ' + p.numero + ' · ' + t(k + 'etiqueta')) + '</span>' +
        '<h3 data-reveal style="--d:80ms">' + u.esc(t(k + 'titulo')) + '</h3>' +
        '<p data-reveal style="--d:140ms">' + u.esc(t(k + 'texto')) + '</p>' +
      '</article>';
    }).join('');
    return '<section class="section section--alt" aria-labelledby="floors-title"><div class="container">' +
      '<div class="section-head">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('inicio.pisos.eyebrow')) + '</span>' +
        '<h2 class="title-xl" id="floors-title" data-reveal style="--d:100ms">' + u.esc(t('inicio.pisos.titulo')) + '</h2>' +
      '</div>' +
      '<div class="floors">' +
        '<div class="floors__sticky" aria-hidden="true"><div class="floors__frame media--frame">' + figures + '<span class="floors__counter">01 / 0' + pisos.length + '</span></div></div>' +
        '<div class="floors__steps">' + steps + '</div>' +
      '</div>' +
    '</div></section>';
  }

  function roomsTeaser() {
    var items = DESTACADAS.map(function (ref) {
      var h = JD.habitaciones.find(function (x) { return x.ref === ref; });
      if (!h) return '';
      /* Tocar la placa la gira y la levanta (como en Habitaciones); el reverso enlaza a la habitación */
      return '<div class="carousel__item">' + JD.roomCard.html(h, { teaser: true, sizes: '(min-width: 720px) 270px, 52vw' }) +
        '<span class="carousel__caption">' + u.esc(JD.i18n.pick(h.lugar)) + '</span></div>';
    }).join('');
    return '<section class="section" aria-labelledby="rooms-title"><div class="container">' +
      '<div class="section-head rooms-teaser__head">' +
        '<div style="display:grid;gap:1.25rem">' +
          '<span class="eyebrow" data-reveal>' + u.esc(t('inicio.habitaciones.eyebrow')) + '</span>' +
          '<h2 class="title-xl" id="rooms-title" data-reveal style="--d:100ms">' + u.esc(t('inicio.habitaciones.titulo')) + '</h2>' +
          '<p class="lead" data-reveal style="--d:160ms">' + u.esc(t('inicio.habitaciones.texto')) + '</p>' +
        '</div>' +
        '<div class="carousel__nav" data-reveal>' +
          '<button type="button" class="icon-btn" data-carousel="prev" aria-label="' + u.esc(t('a11y.anterior')) + '">' + u.icon('arrowLeft') + '</button>' +
          '<button type="button" class="icon-btn" data-carousel="next" aria-label="' + u.esc(t('a11y.siguiente')) + '">' + u.icon('arrow') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="carousel" data-reveal style="--d:200ms"><div class="carousel__track" tabindex="0" role="region" aria-label="' + u.esc(t('inicio.habitaciones.titulo')) + '">' + items + '</div></div>' +
      '<p style="margin-top:1rem" data-reveal><a class="link-arrow" href="habitaciones.html">' + u.esc(t('inicio.habitaciones.cta')) + u.icon('arrow') + '</a></p>' +
    '</div></section>';
  }

  function mapSection() {
    return '<section class="section section--alt map-section" aria-labelledby="map-title"><div class="container map-layout">' +
      '<div class="map-layout__head section-head" style="margin:0">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('inicio.mapa.eyebrow')) + '</span>' +
        '<h2 class="title-xl" id="map-title" data-reveal style="--d:100ms">' + u.esc(t('inicio.mapa.titulo')) + '</h2>' +
        '<p class="lead" data-reveal style="--d:160ms">' + u.esc(t('inicio.mapa.texto')) + '</p>' +
      '</div>' +
      '<div class="map-layout__map">' + JD.map.html() + '<p class="map-note">' + u.esc(t('inicio.mapa.nota')) + '</p></div>' +
      '<div class="map-layout__panel" data-reveal style="--d:200ms">' +
        '<div class="map-panel" aria-live="polite" data-ref="' + JD.habitaciones[0].ref + '">' + JD.map.panel(JD.habitaciones[0]) + '</div>' +
        '<div class="map-legend">' +
          '<span><i class="is-hotel"></i>' + u.esc(t('inicio.mapa.hotel')) + '</span>' +
          '<span><i class="is-suite"></i>' + u.esc(t('tipos.suites')) + '</span>' +
          '<span><i></i>' + u.esc(t('tipos.doble') + ' · ' + t('tipos.sencilla')) + '</span>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  function restaurantFeature() {
    /* La pared de la foto ya dice la frase: el texto va al lado, nunca encima. */
    return '<section class="section section--deep feature" aria-labelledby="feature-title"><div class="container feature__grid">' +
      '<div class="feature__media media media--frame" data-reveal="clip"><div class="feature__img" data-parallax="0.06">' +
        u.img('hotel', 'restaurante', { sizes: '(min-width: 960px) 55vw, 100vw' }) + '</div></div>' +
      '<div class="feature__inner">' +
        '<span class="eyebrow eyebrow--light" data-reveal>' + u.esc(t('inicio.restaurante.eyebrow')) + '</span>' +
        '<h2 class="feature__quote" id="feature-title" data-reveal style="--d:60ms">' + u.esc(t('inicio.restaurante.cita')) + '</h2>' +
        '<p data-reveal style="--d:100ms">' + u.esc(t('inicio.restaurante.texto')) + '</p>' +
        '<div data-reveal style="--d:140ms"><a class="btn btn--light" href="restaurante.html">' + u.esc(t('inicio.restaurante.cta')) + u.icon('arrow') + '</a></div>' +
      '</div>' +
    '</div></section>';
  }

  /* ---------- Interacciones ---------- */
  function initFloors(main) {
    if (floorsIO) floorsIO.disconnect();
    var steps = u.$$('.floor', main);
    var figs = u.$$('[data-floor-media]', main);
    var counter = u.$('.floors__counter', main);
    var current = 0;
    if (!('IntersectionObserver' in window)) return;
    floorsIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = parseInt(e.target.getAttribute('data-floor'), 10);
        if (i === current) return;
        figs.forEach(function (f, j) {
          f.classList.toggle('was-active', j === current);
          f.classList.toggle('is-active', j === i);
        });
        steps.forEach(function (s, j) { s.classList.toggle('is-active', j === i); });
        if (counter) counter.textContent = '0' + (i + 1) + ' / 0' + figs.length;
        current = i;
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { floorsIO.observe(s); });
  }

  function initCarousel(main) {
    var track = u.$('.carousel__track', main);
    var prev = u.$('[data-carousel="prev"]', main), next = u.$('[data-carousel="next"]', main);
    if (!track) return;
    var update = function () {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    var step = function (dir) { track.scrollBy({ left: dir * track.clientWidth * 0.75, behavior: u.reducedMotion() ? 'auto' : 'smooth' }); };
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    track.addEventListener('scroll', update, { passive: true });
    update();

    /* Arrastre con mouse: los listeners de window son globales y únicos (ver bindDragOnce) */
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      drag = { track: track, startX: e.clientX, startLeft: track.scrollLeft, moved: false };
    });
    track.addEventListener('click', function (e) { if (track.__moved) { e.preventDefault(); track.__moved = false; } }, true);
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });
    bindDragOnce();
  }

  var drag = null, dragBound = false;
  function bindDragOnce() {
    if (dragBound) return;
    dragBound = true;
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.startX;
      if (Math.abs(dx) > 5) { drag.moved = true; drag.track.classList.add('is-dragging'); }
      drag.track.scrollLeft = drag.startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!drag) return;
      var tr = drag.track;
      tr.__moved = drag.moved;
      drag = null;
      setTimeout(function () { tr.classList.remove('is-dragging'); }, 0);
    });
  }

  JD.pages.inicio = {
    render: function () {
      return hero() + welcome() + intro() + floors() + roomsTeaser() + mapSection() + restaurantFeature() + JD.layout.ubicacion();
    },
    init: function (main) {
      JD.roomCard.bind();
      initFloors(main);
      /* Carrusel y mapa leen medidas: se inicializan al acercarse, no al cargar */
      u.onVisible(u.$('.carousel', main), function () { initCarousel(main); });
      u.onVisible(u.$('.map-section', main), function () { JD.map.init(main); });
    }
  };
})(window.JD);
