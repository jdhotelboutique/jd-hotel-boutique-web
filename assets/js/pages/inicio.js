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
    return '<section class="hero" aria-labelledby="hero-title">' +
      '<div class="hero__media" data-parallax="0.22">' + u.img('hotel', 'fachada', { priority: true, sizes: '100vw' }) + '</div>' +
      '<div class="container hero__content">' +
        '<span class="eyebrow eyebrow--light" data-reveal style="--d:200ms">' + u.esc(t('inicio.hero.eyebrow')) + '</span>' +
        '<h1 class="hero__title split-on-view" id="hero-title" data-split style="--split-delay:250ms">' + u.esc(t('inicio.hero.titulo')) + '</h1>' +
        '<p class="hero__sub" data-reveal style="--d:1100ms">' + u.esc(t('inicio.hero.sub')) + '</p>' +
        '<div class="hero__ctas" data-reveal style="--d:1250ms">' +
          '<button type="button" class="btn btn--gold" data-booking>' + u.esc(t('inicio.hero.cta')) + '</button>' +
          '<a class="btn btn--light" href="habitaciones.html">' + u.esc(t('inicio.hero.cta2')) + u.icon('arrow') + '</a>' +
        '</div>' +
      '</div>' +
      '<span class="hero__scroll" aria-hidden="true">' + u.esc(t('comun.desliza')) + '</span>' +
    '</section>';
  }

  function intro() {
    var stats = [
      { n: JD.habitaciones.length, k: 'habitaciones' },
      { n: JD.hotel.pisos.length, k: 'pisos' },
      { n: JD.habitaciones.length, k: 'destinos' }
    ].map(function (s, i) {
      return '<div class="stat" data-reveal style="--d:' + (i * 120) + 'ms"><span class="stat__num" data-count="' + s.n + '">0</span><span class="stat__label">' + u.esc(t('inicio.intro.stats.' + s.k)) + '</span></div>';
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
      return '<a class="carousel__item" href="habitaciones.html#hab-' + h.ref + '">' + JD.plaque.html(h) +
        '<span class="carousel__caption">' + u.esc(JD.i18n.pick(h.lugar)) + '</span></a>';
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
        '<div class="map-panel" aria-live="polite"></div>' +
        '<div class="map-legend">' +
          '<span><i class="is-hotel"></i>' + u.esc(t('inicio.mapa.hotel')) + '</span>' +
          '<span><i class="is-suite"></i>' + u.esc(t('tipos.suites')) + '</span>' +
          '<span><i></i>' + u.esc(t('tipos.doble') + ' · ' + t('tipos.sencilla')) + '</span>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  function restaurantFeature() {
    return '<section class="feature" aria-labelledby="feature-title">' +
      '<div class="feature__media" data-parallax="0.16">' + u.img('hotel', 'restaurante', { sizes: '100vw' }) + '</div>' +
      '<div class="container feature__inner">' +
        '<span class="eyebrow eyebrow--light" data-reveal>' + u.esc(t('inicio.restaurante.eyebrow')) + '</span>' +
        '<h2 class="feature__quote split-on-view" id="feature-title" data-split>' + u.esc(t('inicio.restaurante.cita')) + '</h2>' +
        '<p data-reveal style="--d:500ms">' + u.esc(t('inicio.restaurante.texto')) + '</p>' +
        '<a class="btn btn--light" href="restaurante.html" data-reveal style="--d:650ms">' + u.esc(t('inicio.restaurante.cta')) + u.icon('arrow') + '</a>' +
      '</div>' +
    '</section>';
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

    /* Arrastre con mouse */
    var down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; track.classList.add('is-dragging'); }
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      setTimeout(function () { track.classList.remove('is-dragging'); }, 0);
    });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  JD.pages.inicio = {
    render: function () {
      return hero() + intro() + floors() + roomsTeaser() + mapSection() + restaurantFeature() + JD.layout.ubicacion();
    },
    init: function (main) {
      initFloors(main);
      initCarousel(main);
      JD.map.init(main);
    }
  };
})(window.JD);
