/* Placa de puerta (réplica de la propuesta de señalización del PDF):
   ícono del lugar · número · coordenadas · SUITE (solo suites) · nombre. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;

  /* Íconos de trazo sencillo (viewBox 64x36), uno por tipo de lugar. */
  var ICONOS = {
    agua: '<path d="M6 10c6.5-5 13-5 19.5 0s13 5 19.5 0 13-5 13 0"/><path d="M6 18c6.5-5 13-5 19.5 0s13 5 19.5 0 13-5 13 0"/><path d="M6 26c6.5-5 13-5 19.5 0s13 5 19.5 0 13-5 13 0"/>',
    iglesia: '<path d="M14 34V17l6-7 6 7v17"/><path d="M38 34V17l6-7 6 7v17"/><path d="M26 34V19l6-6 6 6v15"/><path d="M32 3v9M28.5 6.5h7"/><path d="M29 34v-5a3 3 0 0 1 6 0v5"/><path d="M10 34h44"/>',
    volcan: '<path d="M6 32 22 8l12 18"/><path d="M28 17l9-11 21 26"/>',
    isla: '<ellipse cx="32" cy="30" rx="24" ry="4"/><path d="M23 28v-9M32 28V13M41 28v-8"/><circle cx="23" cy="15" r="4"/><circle cx="32" cy="8" r="5"/><circle cx="41" cy="16" r="4"/>',
    sombrero: '<path d="M21 23l2.5-15h17L43 23"/><ellipse cx="32" cy="25" rx="23" ry="5"/>',
    ciudad: '<path d="M8 33V18h10v15"/><path d="M18 33V5h11v28"/><path d="M29 33V14h9v19"/><path d="M38 33V22h12v11"/><path d="M5 33h48"/>',
    canon: '<path d="M8 4l12 16"/><path d="M56 4 44 20"/><path d="M33 6l-5 7 6 6-5 8"/>'
  };

  JD.plaque = {
    icon: function (name) {
      return '<svg class="plaque__icon" viewBox="0 0 64 36" aria-hidden="true" focusable="false">' + (ICONOS[name] || ICONOS.volcan) + '</svg>';
    },

    label: function (h) {
      return JD.i18n.t('hab.eyebrow') + ' ' + h.ref + ' · ' + h.nombre + ' · ' + JD.i18n.t('tipos.' + h.tipo) +
        ' · ' + JD.i18n.t('a11y.latitud') + ' ' + h.coordenadas.lat + ', ' + JD.i18n.t('a11y.longitud') + ' ' + h.coordenadas.lng;
    },

    html: function (h, opts) {
      opts = opts || {};
      return '<div class="plaque' + (opts.className ? ' ' + opts.className : '') + '" role="img" aria-label="' + u.esc(JD.plaque.label(h)) + '">' +
        JD.plaque.icon(h.icono) +
        '<span class="plaque__num" aria-hidden="true">' + u.esc(h.ref) + '</span>' +
        '<span class="plaque__rule" aria-hidden="true"></span>' +
        '<span class="plaque__coords" aria-hidden="true">' + u.esc(h.coordenadas.lat) + '<br>' + u.esc(h.coordenadas.lng) + '</span>' +
        '<span class="plaque__rule" aria-hidden="true"></span>' +
        '<span class="plaque__cat" aria-hidden="true">' + (h.tipo === 'suite' ? 'SUITE' : '') + '</span>' +
        '<span class="plaque__name" aria-hidden="true">' + u.esc(h.nombre) + '</span>' +
      '</div>';
    }
  };
})(window.JD);
