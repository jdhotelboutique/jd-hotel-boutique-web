/* Página de habitaciones: filtro animado, placas que giran y detalle con galería. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var FILTROS = ['todas', 'suite', 'doble', 'sencilla'];
  var filtro = 'todas';
  var modalRef = null;
  var slide = 0;

  function find(ref) { return JD.habitaciones.find(function (h) { return h.ref === ref; }); }

  function heroHTML() {
    var N = JD.narino;
    return '<section class="hero hero--page hero--plain" aria-labelledby="hab-title">' +
      '<div class="hero__media" aria-hidden="true"><svg viewBox="0 0 ' + N.width + ' ' + N.height + '"><path d="' + N.path + '" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></div>' +
      '<div class="container hero__content">' +
        '<span class="eyebrow eyebrow--light">' + u.esc(t('hab.eyebrow')) + '</span>' +
        '<h1 class="hero__title" id="hab-title">' + u.esc(t('hab.titulo')) + '</h1>' +
        '<p class="hero__sub">' + u.esc(t('hab.texto')) + '</p>' +
      '</div>' +
    '</section>';
  }

  function cardHTML(h, i) {
    var img = h.imagenes.lista[0];
    return '<article class="room-card" id="hab-' + h.ref + '" data-tipo="' + h.tipo + '" data-reveal style="--d:' + ((i % 4) * 90) + 'ms">' +
      '<div class="room-card__inner">' +
        '<div class="room-card__face room-card__front">' + JD.plaque.html(h) +
          '<button type="button" class="room-card__flip" aria-pressed="false" aria-label="' + u.esc(t('hab.girar', { nombre: h.nombre })) + '"></button>' +
        '</div>' +
        '<div class="room-card__face room-card__back">' +
          '<div class="media">' + (img ? u.img('habitaciones', img, { sizes: '(min-width: 1100px) 22vw, (min-width: 720px) 30vw, 46vw', alt: t('comun.fotoReferencia') + ' · ' + h.nombre }) : u.placeholder(h.ref)) + '</div>' +
          '<div class="room-card__body">' +
            '<span class="room-card__eyebrow">' + u.esc(h.ref + ' · ' + t('tipos.' + h.tipo)) + '</span>' +
            '<h3>' + u.esc(h.nombre) + '</h3>' +
            '<p class="room-card__story">' + u.esc(JD.i18n.pick(h.historia)) + '</p>' +
            '<div class="room-card__price"><small>' + u.esc(t('comun.desde')) + '</small><strong>' + u.esc(u.precio(h.precio.valor)) + '</strong><small>' + u.esc(t('comun.porNoche')) + ' · ' + u.esc(t('comun.tarifaDemo')) + '</small></div>' +
            '<div class="room-card__actions">' +
              '<button type="button" class="btn btn--ghost" data-room-open="' + h.ref + '">' + u.esc(t('comun.verDetalle')) + '</button>' +
              '<button type="button" class="btn btn--gold" data-booking data-room="' + h.ref + '">' + u.esc(t('comun.reservar')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function count(tipo) {
    return tipo === 'todas' ? JD.habitaciones.length : JD.habitaciones.filter(function (h) { return h.tipo === tipo; }).length;
  }

  function listHTML() {
    var btns = FILTROS.map(function (f) {
      var label = f === 'todas' ? t('tipos.todas') : f === 'suite' ? t('tipos.suites') : t('tipos.' + f);
      return '<button type="button" class="filter" data-filter="' + f + '" aria-pressed="' + (f === filtro) + '">' + u.esc(label) + '<sup>' + count(f) + '</sup></button>';
    }).join('');
    return '<section class="section" aria-labelledby="hab-title"><div class="container">' +
      '<div class="filters" role="group" aria-label="' + u.esc(t('hab.filtrar')) + '" data-reveal>' + btns + '</div>' +
      '<p class="filters__count" aria-live="polite" data-reveal>' + u.esc(t('hab.resultados', { n: count(filtro) })) + ' · <span class="demo-tag">' + u.esc(t('hab.provisional')) + '</span></p>' +
      '<div class="rooms-grid">' + JD.habitaciones.map(cardHTML).join('') + '</div>' +
    '</div></section>';
  }

  /* ---------- Filtro con animación FLIP ---------- */
  function applyFilter(tipo, animate) {
    filtro = tipo;
    var main = u.$('#main');
    u.$$('.filter', main).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === tipo)); });
    u.$('.filters__count', main).firstChild.textContent = t('hab.resultados', { n: count(tipo) }) + ' · ';
    var cards = u.$$('.room-card', main);
    animate = animate && !u.reducedMotion() && !!cards[0].animate;
    /* Las posiciones solo se leen si se va a animar (evita un layout forzado al cargar) */
    var first = animate ? cards.map(function (c) { return c.hidden ? null : c.getBoundingClientRect(); }) : [];
    cards.forEach(function (c) {
      var hide = tipo !== 'todas' && c.getAttribute('data-tipo') !== tipo;
      if (c.hidden !== hide) c.hidden = hide;
      c.classList.remove('is-flipped');
    });
    if (!animate) return;
    cards.forEach(function (c, i) {
      if (c.hidden) return;
      var f = first[i], l = c.getBoundingClientRect();
      if (!f) {
        c.animate([{ opacity: 0, transform: 'translateY(24px) scale(0.96)' }, { opacity: 1, transform: 'none' }], { duration: 650, delay: i * 25, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
      } else if (f.left !== l.left || f.top !== l.top) {
        c.animate([{ transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px)' }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      }
    });
  }

  /* ---------- Modal de detalle ---------- */
  function modal() {
    var d = u.$('#room-modal');
    if (!d) {
      d = document.createElement('dialog');
      d.className = 'room-modal'; d.id = 'room-modal';
      d.setAttribute('aria-labelledby', 'room-modal-title');
      document.body.appendChild(d);
      d.addEventListener('close', function () {
        modalRef = null;
        if (/^#hab-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
      });
      d.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      });
      d.addEventListener('click', function (e) {
        var b = e.target.closest('[data-slide]');
        if (b) { var v = b.getAttribute('data-slide'); if (v === 'prev') go(-1); else if (v === 'next') go(1); else show(parseInt(v, 10)); }
      });
    }
    return d;
  }

  function show(i) {
    var d = modal();
    var imgs = u.$$('.gallery__stage img', d);
    if (!imgs.length) return;
    slide = (i + imgs.length) % imgs.length;
    imgs.forEach(function (im, j) { im.classList.toggle('is-active', j === slide); });
    u.$$('.gallery__thumbs button', d).forEach(function (b, j) { b.setAttribute('aria-current', String(j === slide)); });
  }
  function go(dir) { show(slide + dir); }

  function modalHTML(h) {
    var lista = h.imagenes.lista;
    var alt = function (i) { return t('comun.fotoReferencia') + ' · ' + h.nombre + ' (' + (i + 1) + '/' + lista.length + ')'; };
    var stage = lista.length ? lista.map(function (k, i) {
      return u.img('habitaciones', k, { sizes: '(min-width: 900px) 60vw, 100vw', alt: alt(i), className: i === 0 ? 'is-active' : '' });
    }).join('') : u.placeholder(h.ref);
    var thumbs = lista.map(function (k, i) {
      return '<button type="button" data-slide="' + i + '" aria-label="' + u.esc(alt(i)) + '" aria-current="' + (i === 0) + '">' + u.img('habitaciones', k, { sizes: '80px', alt: '' }) + '</button>';
    }).join('');
    var amen = h.comodidades.lista.map(function (c) { return '<li>' + u.esc(t('comodidades.' + c)) + '</li>'; }).join('');

    return '<button type="button" class="dialog-close" data-close aria-label="' + u.esc(t('a11y.cerrar')) + '">' + u.icon('close') + '</button>' +
      '<div class="room-modal__grid">' +
        '<div class="gallery" role="group" aria-label="' + u.esc(t('hab.galeria', { nombre: h.nombre })) + '">' +
          '<div class="gallery__stage">' + stage +
            (h.imagenes.demo ? '<span class="gallery__tag demo-tag">' + u.esc(t('hab.fotoDemo')) + '</span>' : '') +
            (lista.length > 1 ? '<div class="gallery__ctrl"><button type="button" class="icon-btn" data-slide="prev" aria-label="' + u.esc(t('a11y.anterior')) + '">' + u.icon('arrowLeft') + '</button><button type="button" class="icon-btn" data-slide="next" aria-label="' + u.esc(t('a11y.siguiente')) + '">' + u.icon('arrow') + '</button></div>' : '') +
          '</div>' +
          (lista.length > 1 ? '<div class="gallery__thumbs">' + thumbs + '</div>' : '') +
        '</div>' +
        '<div class="room-modal__body">' +
          '<span class="eyebrow">' + u.esc(h.ref + ' · ' + t('tipos.' + h.tipo)) + '</span>' +
          '<h2 id="room-modal-title">' + u.esc(h.nombre) + '</h2>' +
          '<p class="room-modal__lugar">' + u.esc(JD.i18n.pick(h.lugar)) + '</p>' +
          '<p class="room-modal__coords"><span class="visually-hidden">' + u.esc(t('hab.coordenadas')) + ': </span>' + u.esc(h.coordenadas.lat + ' · ' + h.coordenadas.lng) + '</p>' +
          '<div><h3 class="room-modal__h">' + u.esc(t('hab.historia')) + '</h3><p class="room-modal__story">' + u.esc(JD.i18n.pick(h.historia)) + '</p></div>' +
          '<dl class="specs">' +
            '<div><dt>' + u.esc(t('hab.capacidad')) + '</dt><dd>' + u.esc(t('comun.hasta', { n: h.capacidad.valor })) + '</dd></div>' +
            '<div><dt>' + u.esc(t('hab.camas')) + '</dt><dd>' + u.esc(t('camas.' + h.camas.clave)) + '</dd></div>' +
            '<div><dt>' + u.esc(t('hab.tamano')) + '</dt><dd>' + u.esc(t('comun.m2', { n: h.tamano.valor })) + '</dd></div>' +
          '</dl>' +
          '<div><h3 class="room-modal__h" style="margin-bottom:0.9rem">' + u.esc(t('hab.comodidades')) + '</h3><ul class="amenities">' + amen + '</ul></div>' +
          '<div class="room-modal__foot">' +
            '<div><small class="muted">' + u.esc(t('comun.desde')) + '</small><br><strong>' + u.esc(u.precio(h.precio.valor)) + '</strong> <span class="muted">' + u.esc(t('comun.porNoche')) + '</span><br><span class="demo-tag">' + u.esc(t('comun.tarifaDemo')) + '</span></div>' +
            '<button type="button" class="btn btn--gold" data-booking data-room="' + h.ref + '">' + u.esc(t('hab.reservarEsta')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function openModal(ref) {
    var h = find(ref);
    if (!h) return;
    var d = modal();
    modalRef = ref;
    d.innerHTML = modalHTML(h);
    slide = 0;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    history.replaceState(null, '', '#hab-' + ref);
  }

  JD.pages.habitaciones = {
    render: function () { return heroHTML() + listHTML(); },

    init: function (main, instant) {
      applyFilter(filtro, false);
      if (!main.__habBound) main.addEventListener('click', onClick);
      main.__habBound = true;

      /* Enlace directo: habitaciones.html#hab-07 (o reapertura tras cambiar de idioma) */
      if (instant && modalRef) { openModal(modalRef); return; }
      var m = /^#hab-(\d{2})$/.exec(location.hash);
      if (m && find(m[1])) {
        var card = u.$('#hab-' + m[1], main);
        setTimeout(function () {
          card.scrollIntoView({ block: 'center', behavior: 'auto' });
          openModal(m[1]);
        }, document.documentElement.classList.contains('is-preloading') ? 1500 : 300);
      }
    }
  };

  function onClick(e) {
    var f = e.target.closest('[data-filter]');
    if (f) { applyFilter(f.getAttribute('data-filter'), true); return; }

    var flip = e.target.closest('.room-card__flip');
    if (flip) {
      var card = flip.closest('.room-card');
      var on = !card.classList.contains('is-flipped');
      card.classList.toggle('is-flipped', on);
      flip.setAttribute('aria-pressed', String(on));
      /* Con teclado (detail 0) el foco pasa al reverso */
      if (on && e.detail === 0) { var first = u.$('[data-room-open]', card); if (first) first.focus(); }
      return;
    }

    var open = e.target.closest('[data-room-open]');
    if (open) { openModal(open.getAttribute('data-room-open')); return; }

    var back = e.target.closest('.room-card__back');
    if (back && !e.target.closest('button, a')) {
      var c = back.closest('.room-card');
      c.classList.remove('is-flipped');
      u.$('.room-card__flip', c).setAttribute('aria-pressed', 'false');
    }
  }
})(window.JD);
