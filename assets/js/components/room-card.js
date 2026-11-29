/* Tarjeta de habitación que gira (frente = placa, reverso = foto, datos y acciones).
   La usan la página de Habitaciones (grilla) y el carrusel "Dormir en un destino" del inicio.
   - Toque / clic / Enter en la placa: gira y se levanta; las demás del mismo grupo vuelven a su frente.
   - Toque en el reverso (fuera de los botones): vuelve al frente.
   Sin JS, frente y reverso se ven uno debajo del otro (ver styles.css). */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var bound = false;

  function setFlipped(card, on) {
    card.classList.toggle('is-flipped', on);
    var btn = u.$('.room-card__flip', card);
    if (btn) btn.setAttribute('aria-pressed', String(on));
  }

  function onClick(e) {
    var flip = e.target.closest('.room-card__flip');
    if (flip) {
      var card = flip.closest('.room-card');
      var on = !card.classList.contains('is-flipped');
      var group = card.closest('.rooms-grid, .carousel__track');
      if (on && group) u.$$('.room-card.is-flipped', group).forEach(function (c) { if (c !== card) setFlipped(c, false); });
      setFlipped(card, on);
      /* Con teclado (detail 0) el foco pasa al primer botón del reverso */
      if (on && e.detail === 0) { var first = u.$('.room-card__actions .btn', card); if (first) first.focus(); }
      return;
    }
    var back = e.target.closest('.room-card__back');
    if (back && !e.target.closest('button, a')) setFlipped(back.closest('.room-card'), false);
  }

  JD.roomCard = {
    /* opts.teaser = carrusel del inicio (enlace a la habitación en lugar del detalle en modal) */
    html: function (h, opts) {
      opts = opts || {};
      var img = h.imagenes.lista[0];
      var lugar = JD.i18n.pick(h.lugar);
      var detalle = opts.teaser
        ? '<a class="btn btn--ghost" href="habitaciones.html#hab-' + h.ref + '">' + u.esc(t('inicio.mapa.ver')) + '</a>'
        : '<button type="button" class="btn btn--ghost" data-room-open="' + h.ref + '">' + u.esc(t('comun.verDetalle')) + '</button>';
      return '<article class="room-card' + (opts.teaser ? ' room-card--teaser' : '') + '"' +
          (opts.id ? ' id="hab-' + h.ref + '"' : '') + ' data-tipo="' + h.tipo + '"' + (opts.attrs || '') + '>' +
        '<div class="room-card__inner">' +
          '<div class="room-card__face room-card__front">' + JD.plaque.html(h) +
            '<button type="button" class="room-card__flip" aria-pressed="false" aria-label="' + u.esc(t('hab.girar', { nombre: h.nombre })) + '"></button>' +
          '</div>' +
          '<div class="room-card__face room-card__back">' +
            '<div class="media">' + (img ? u.img('habitaciones', img, { sizes: opts.sizes || '(min-width: 1100px) 22vw, (min-width: 720px) 30vw, 46vw', alt: t('comun.fotoReferencia') + ' · ' + h.nombre }) : u.placeholder(h.ref)) + '</div>' +
            '<div class="room-card__body">' +
              '<span class="room-card__eyebrow">' + u.esc(h.ref + ' · ' + t('tipos.' + h.tipo)) + '</span>' +
              '<h3>' + u.esc(h.nombre) + '</h3>' +
              (opts.teaser ? '<p class="room-card__lugar">' + u.esc(lugar) + '</p>' : '<p class="room-card__story">' + u.esc(JD.i18n.pick(h.historia)) + '</p>') +
              '<div class="room-card__price"><small>' + u.esc(t('comun.desde')) + '</small><strong>' + u.esc(u.precio(h.precio.valor)) + '</strong><small>' + u.esc(t('comun.porNoche')) + ' · ' + u.esc(t('comun.tarifaDemo')) + '</small></div>' +
              '<div class="room-card__actions">' + detalle +
                '<button type="button" class="btn btn--gold" data-booking data-room="' + h.ref + '">' + u.esc(t('comun.reservar')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    },

    /* Un solo listener por documento (delegación). */
    bind: function () {
      if (bound) return;
      bound = true;
      document.addEventListener('click', onClick);
    },

    setFlipped: setFlipped
  };
})(window.JD);
