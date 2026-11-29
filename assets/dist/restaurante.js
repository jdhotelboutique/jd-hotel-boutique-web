/* Generado por tools/build.mjs — no editar: editar las fuentes en assets/ y volver a correr el script. */
/* assets/js/pages/restaurante.js */
/* Página del restaurante: concepto, horarios, carta (pestañas) y reserva de mesa. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var tab = 0;
  var ROMANOS = ['I', 'II', 'III', 'IV', 'V'];

  function hero() {
    return '<section class="hero hero--page" aria-labelledby="rest-title">' +
      '<div class="hero__media">' + u.img('hotel', 'restaurante', { priority: true, cover: true }) + '</div>' +
      '<div class="container hero__content">' +
        '<span class="eyebrow eyebrow--light">' + u.esc(t('rest.eyebrow')) + '</span>' +
        '<h1 class="hero__title" id="rest-title">' + u.esc(t('rest.titulo')) + '</h1>' +
        '<p class="hero__quote">' + u.esc(t('rest.cita')) + '</p>' +
      '</div>' +
    '</section>';
  }

  function concepto() {
    var pilares = t('rest.concepto.pilares').map(function (p, i) {
      return '<div class="pillar" data-reveal style="--d:' + (i * 120) + 'ms"><span>' + ROMANOS[i] + '</span><h3>' + u.esc(p.titulo) + '</h3><p>' + u.esc(p.texto) + '</p></div>';
    }).join('');
    return '<section class="section" aria-labelledby="concepto-title"><div class="container">' +
      '<div class="section-head section-head--center">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('rest.concepto.eyebrow')) + '</span>' +
        '<h2 class="title-xl" id="concepto-title" data-reveal style="--d:100ms">' + u.esc(t('rest.concepto.titulo')) + '</h2>' +
        '<p class="lead" data-reveal style="--d:160ms">' + u.esc(t('rest.concepto.texto')) + '</p>' +
      '</div>' +
      '<div class="pillars">' + pilares + '</div>' +
    '</div></section>';
  }

  function horarios() {
    var H = JD.restaurante.horarios;
    var rows = H.lista.map(function (h) {
      return '<div><dt>' + u.esc(t('rest.horarios.' + h.clave)) + '</dt><dd>' + u.esc(h.desde + ' – ' + h.hasta) + '</dd></div>';
    }).join('');
    return '<section class="section section--alt" aria-labelledby="horarios-title"><div class="container split-media">' +
      '<div class="media media--frame" data-reveal="clip">' + u.img('hotel', 'restaurante', { sizes: '(min-width: 960px) 50vw, 100vw' }) + '</div>' +
      '<div style="display:grid;gap:1.5rem">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('rest.horarios.eyebrow')) + '</span>' +
        '<h2 class="title-lg" id="horarios-title" data-reveal style="--d:100ms">' + u.esc(t('rest.horarios.titulo')) + '</h2>' +
        '<dl class="hours" data-reveal style="--d:180ms">' + rows + '</dl>' +
        (H.demo ? '<p class="demo-tag" data-reveal>' + u.esc(t('comun.datoDemo')) + '</p>' : '') +
      '</div>' +
    '</div></section>';
  }

  function carta() {
    var C = JD.restaurante.carta;
    var tabs = C.secciones.map(function (s, i) {
      return '<button type="button" class="menu-tab" role="tab" id="tab-' + s.clave + '" aria-controls="panel-' + s.clave + '" aria-selected="' + (i === tab) + '" tabindex="' + (i === tab ? 0 : -1) + '">' + u.esc(t('rest.carta.secciones.' + s.clave)) + '</button>';
    }).join('');
    var panels = C.secciones.map(function (s, i) {
      /* Sin JS se ven todas las secciones; con JS (.js) solo la activa */
      return '<div class="menu-panel' + (i === tab ? ' is-active' : '') + '" role="tabpanel" id="panel-' + s.clave + '" aria-labelledby="tab-' + s.clave + '">' +
        '<h3 class="menu-panel__title">' + u.esc(t('rest.carta.secciones.' + s.clave)) + '</h3>' +
        s.platos.map(function (p) {
          return '<article class="dish"><div class="dish__head"><h3>' + u.esc(p.nombre) + '</h3><span>' + u.esc(u.precio(p.precio)) + '</span></div><p>' + u.esc(JD.i18n.pick(p.descripcion)) + '</p></article>';
        }).join('') +
      '</div>';
    }).join('');
    return '<section class="section" aria-labelledby="carta-title"><div class="container">' +
      '<div class="section-head section-head--center">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('rest.carta.eyebrow')) + '</span>' +
        '<h2 class="title-xl" id="carta-title" data-reveal style="--d:100ms">' + u.esc(t('rest.carta.titulo')) + '</h2>' +
        (C.demo ? '<p class="demo-tag" data-reveal>' + u.esc(t('rest.carta.nota')) + '</p>' : '') +
      '</div>' +
      '<div data-reveal style="--d:150ms"><div class="menu-tabs" role="tablist" aria-label="' + u.esc(t('rest.carta.titulo')) + '">' + tabs + '</div>' + panels + '</div>' +
    '</div></section>';
  }

  function cta() {
    return '<section class="section section--alt"><div class="container cta-band">' +
      u.monogram('brand__mark') +
      '<h2 class="title-lg" data-reveal>' + u.esc(t('rest.reservar.titulo')) + '</h2>' +
      '<p class="lead" data-reveal style="--d:100ms">' + u.esc(t('rest.reservar.texto')) + '</p>' +
      '<a class="btn btn--gold" data-reveal style="--d:180ms" href="' + u.whatsapp(t('reserva.mesa')) + '" target="_blank" rel="noopener">' + u.icon('whatsapp') + u.esc(t('rest.reservar.cta')) + '</a>' +
    '</div></section>';
  }

  function selectTab(i, focus) {
    var tabs = u.$$('.menu-tab'), panels = u.$$('.menu-panel');
    tab = (i + tabs.length) % tabs.length;
    tabs.forEach(function (b, j) { b.setAttribute('aria-selected', String(j === tab)); b.tabIndex = j === tab ? 0 : -1; });
    panels.forEach(function (p, j) { p.classList.toggle('is-active', j === tab); });
    if (focus) tabs[tab].focus();
  }

  JD.pages.restaurante = {
    render: function () { return hero() + concepto() + horarios() + carta() + cta(); },
    init: function (main) {
      if (main.__restBound) return;
      main.__restBound = true;
      main.addEventListener('click', function (e) {
        var b = e.target.closest('.menu-tab');
        if (b) selectTab(u.$$('.menu-tab').indexOf(b));
      });
      main.addEventListener('keydown', function (e) {
        if (!e.target.classList.contains('menu-tab')) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(tab + 1, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tab - 1, true); }
      });
    }
  };
})(window.JD);
