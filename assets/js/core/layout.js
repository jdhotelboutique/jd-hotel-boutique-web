/* Layout compartido: header, menú móvil, footer, reserva, ubicación y SEO.
   Las mismas funciones generan el HTML estático (tools/build.mjs) y lo repintan al cambiar de idioma. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var currentPage = null;
  var bound = false;

  var PAGES = [
    { id: 'habitaciones', href: 'habitaciones.html' },
    { id: 'restaurante', href: 'restaurante.html' },
    { id: 'nosotros', href: 'nosotros.html' }
  ];

  function page() { return currentPage || document.body.getAttribute('data-page'); }
  function current(id) { return page() === id ? ' aria-current="page"' : ''; }

  /* ---------- Header ---------- */
  function headerHTML() {
    var lang = JD.i18n.lang();
    var nav = PAGES.map(function (p) {
      return '<li><a href="' + p.href + '"' + current(p.id) + '>' + u.esc(t('nav.' + p.id)) + '</a></li>';
    }).join('');
    var langs = JD.i18n.supported.map(function (l) {
      return '<li><button type="button" class="lang__option" lang="' + l + '" data-lang="' + l + '"' +
        (l === lang ? ' aria-current="true"' : '') + '>' + u.esc(JD.LANG_NAMES[l]) + ' <b>' + l.toUpperCase() + '</b></button></li>';
    }).join('');

    return '<div class="site-header__inner">' +
      '<a class="brand" href="index.html" aria-label="' + u.esc(t('a11y.inicio')) + '">' +
        u.monogram('brand__mark') +
        '<span class="brand__text" aria-hidden="true"><span>JD</span><span>Hotel Boutique</span></span>' +
      '</a>' +
      '<nav class="nav" aria-label="' + u.esc(t('a11y.navPrincipal')) + '"><ul>' + nav + '</ul></nav>' +
      '<div class="header-actions">' +
        '<div class="lang">' +
          '<button type="button" class="lang__toggle" aria-expanded="false" aria-controls="lang-menu" aria-label="' + u.esc(t('a11y.idioma') + ': ' + JD.LANG_NAMES[lang]) + '">' +
            lang.toUpperCase() + u.icon('chevron') + '</button>' +
          '<ul class="lang__menu" id="lang-menu" role="list">' + langs + '</ul>' +
        '</div>' +
        u.bookingLink('btn btn--gold btn--sm', t('nav.reservar')) +
        '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="' + u.esc(t('a11y.menuAbrir')) + '"><span></span><span></span></button>' +
      '</div>' +
    '</div>';
  }

  function mobileMenuHTML() {
    var lang = JD.i18n.lang();
    var items = [{ id: 'inicio', href: 'index.html' }].concat(PAGES).map(function (p, i) {
      return '<li><a href="' + p.href + '" style="--i:' + i + '"' + current(p.id) + '>' + u.esc(t('nav.' + p.id)) + '</a></li>';
    }).join('');
    var langs = JD.i18n.supported.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-label="' + u.esc(JD.LANG_NAMES[l]) + '"' + (l === lang ? ' aria-current="true"' : '') + '>' + l.toUpperCase() + '</button>';
    }).join('');
    var c = JD.hotel.contacto;
    return '<nav aria-label="' + u.esc(t('a11y.navPrincipal')) + '"><ol>' + items + '</ol></nav>' +
      '<div class="mobile-menu__foot">' +
        '<div class="mobile-menu__langs" role="group" aria-label="' + u.esc(t('a11y.idioma')) + '">' + langs + '</div>' +
        u.bookingLink('btn btn--gold', t('nav.reservar')) +
        '<div class="mobile-menu__contact"><a href="' + u.tel(c.telefono) + '">' + u.esc(c.telefono) + '</a><a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a></div>' +
      '</div>';
  }

  /* ---------- Footer ---------- */
  function footerHTML() {
    var h = JD.hotel, c = h.contacto, d = h.direccion;
    var links = [{ id: 'inicio', href: 'index.html' }].concat(PAGES).map(function (p) {
      return '<li><a href="' + p.href + '">' + u.esc(t('nav.' + p.id)) + '</a></li>';
    }).join('');
    var social = ['instagram', 'facebook', 'tiktok'].filter(function (k) { return h.redes[k]; }).map(function (k) {
      return '<a href="' + u.esc(h.redes[k]) + '" target="_blank" rel="noopener" aria-label="' + k.charAt(0).toUpperCase() + k.slice(1) + '">' + u.icon(k) + '</a>';
    }).join('');

    return '<div class="container">' +
      '<div class="footer__top">' +
        '<div class="footer__brand">' + u.logo('', h.nombre) + '<p class="footer__tagline">' + u.esc(t('footer.tagline')) + '</p></div>' +
        '<div class="footer__cols">' +
          '<nav class="footer__col" aria-label="' + u.esc(t('a11y.navPie')) + '"><h2>' + u.esc(t('footer.explorar')) + '</h2><ul>' + links + '</ul></nav>' +
          '<div class="footer__col"><h2>' + u.esc(t('footer.contacto')) + '</h2><ul>' +
            '<li>' + u.esc(d.calle) + '<br>' + u.esc(d.ciudad + ', ' + d.region) + '</li>' +
            '<li><a href="' + u.tel(c.telefono) + '">' + u.esc(c.telefono) + '</a></li>' +
            '<li><a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a></li>' +
          '</ul></div>' +
          '<div class="footer__col"><h2>' + u.esc(t('footer.horarios')) + '</h2><ul>' +
            '<li>' + u.esc(t('footer.checkIn')) + ' · ' + u.esc(h.horarios.checkIn) + '</li>' +
            '<li>' + u.esc(t('footer.checkOut')) + ' · ' + u.esc(h.horarios.checkOut) + '</li>' +
            '<li>' + u.esc(t('footer.recepcion')) + ' · ' + u.esc(h.horarios.recepcion) + '</li>' +
          '</ul></div>' +
          '<div class="footer__col"><h2>' + u.esc(t('footer.siguenos')) + '</h2><div class="footer__social" aria-label="' + u.esc(t('a11y.redes')) + '">' + social + '</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="footer__bottom">' +
        '<p>© <span data-year>' + new Date().getFullYear() + '</span> ' + u.esc(h.nombre) + '. ' + u.esc(t('footer.derechos')) + '</p>' +
        '<p class="footer__demo">' + u.esc(t('footer.demo')) + '</p>' +
        '<p>' + u.esc(t('footer.creditos')) + '</p>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Reserva (WhatsApp): se pinta al abrirla, con las fechas del día ---------- */
  function iso(d) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }

  function bookingHTML() {
    var today = new Date();
    var tomorrow = new Date(today.getTime() + 864e5);
    var after = new Date(today.getTime() + 2 * 864e5);
    var rooms = JD.habitaciones.map(function (h) {
      return '<option value="' + h.ref + '">' + h.ref + ' · ' + u.esc(h.nombre) + ' — ' + u.esc(t('tipos.' + h.tipo)) + '</option>';
    }).join('');
    var guests = [1, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (n === 2 ? ' selected' : '') + '>' + n + '</option>'; }).join('');

    return '<button type="button" class="dialog-close" data-close aria-label="' + u.esc(t('a11y.cerrar')) + '">' + u.icon('close') + '</button>' +
      '<div class="booking__inner">' +
        '<span class="eyebrow">' + u.esc(JD.hotel.nombre) + '</span>' +
        '<h2 id="booking-title">' + u.esc(t('reserva.titulo')) + '</h2>' +
        '<p class="muted">' + u.esc(t('reserva.intro')) + '</p>' +
        '<form novalidate>' +
          '<div class="field-row">' +
            '<div class="field"><label for="bk-in">' + u.esc(t('reserva.llegada')) + '</label><input id="bk-in" name="llegada" type="date" required min="' + iso(today) + '" value="' + iso(tomorrow) + '"></div>' +
            '<div class="field"><label for="bk-out">' + u.esc(t('reserva.salida')) + '</label><input id="bk-out" name="salida" type="date" required min="' + iso(tomorrow) + '" value="' + iso(after) + '"></div>' +
          '</div>' +
          '<div class="field"><label for="bk-guests">' + u.esc(t('reserva.huespedes')) + '</label><select id="bk-guests" name="huespedes">' + guests + '</select></div>' +
          '<div class="field"><label for="bk-room">' + u.esc(t('reserva.habitacion')) + '</label><select id="bk-room" name="habitacion"><option value="">' + u.esc(t('reserva.cualquiera')) + '</option>' + rooms + '</select></div>' +
          '<p class="form-error" role="alert" aria-live="polite"></p>' +
          '<button type="submit" class="btn btn--gold">' + u.icon('whatsapp') + u.esc(t('reserva.enviar')) + '</button>' +
          '<p class="booking__note">' + u.esc(t('reserva.nota')) + '</p>' +
        '</form>' +
      '</div>';
  }

  function bookingDialog() {
    var dlg = u.$('#booking');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'booking'; dlg.id = 'booking';
      dlg.setAttribute('aria-labelledby', 'booking-title');
      document.body.appendChild(dlg);
      dlg.addEventListener('submit', onBookingSubmit);
      dlg.addEventListener('change', onBookingChange);
    }
    if (dlg.getAttribute('data-lang') !== JD.i18n.lang()) {
      dlg.innerHTML = bookingHTML();
      dlg.setAttribute('data-lang', JD.i18n.lang());
    }
    return dlg;
  }

  function openBooking(ref) {
    var dlg = bookingDialog();
    u.$$('dialog[open]').forEach(function (d) { if (d !== dlg) d.close(); });
    if (ref) u.$('#bk-room', dlg).value = ref;
    if (!dlg.open) dlg.showModal();
  }

  function onBookingSubmit(e) {
    e.preventDefault();
    var f = e.target;
    var err = u.$('.form-error', f);
    var a = f.llegada.value, b = f.salida.value;
    if (!a || !b || b <= a) { err.textContent = t('reserva.errorFechas'); return; }
    err.textContent = '';
    var opt = f.habitacion.options[f.habitacion.selectedIndex];
    var df = function (s) {
      try { return new Date(s + 'T12:00:00').toLocaleDateString(JD.i18n.locale(), { day: 'numeric', month: 'long', year: 'numeric' }); } catch (x) { return s; }
    };
    var msg = t('reserva.mensaje', { llegada: df(a), salida: df(b), huespedes: f.huespedes.value, habitacion: opt.textContent });
    window.open(u.whatsapp(msg), '_blank', 'noopener');
  }

  function onBookingChange(e) {
    if (e.target.name !== 'llegada') return;
    var out = u.$('#bk-out', e.currentTarget);
    var next = new Date(new Date(e.target.value + 'T12:00:00').getTime() + 864e5);
    out.min = iso(next);
    if (out.value <= e.target.value) out.value = iso(next);
  }

  /* ---------- Menú y selector de idioma ---------- */
  function closeLang() {
    var tg = u.$('.lang__toggle');
    if (!tg) return;
    tg.setAttribute('aria-expanded', 'false');
    u.$('#lang-menu').classList.remove('is-open');
  }

  function setMenu(open) {
    var menu = u.$('#mobile-menu'), tg = u.$('.menu-toggle');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    menu.inert = !open;
    tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    tg.setAttribute('aria-label', t(open ? 'a11y.menuCerrar' : 'a11y.menuAbrir'));
    document.documentElement.classList.toggle('is-locked', open);
    u.$('#site-header').classList.toggle('is-menu-open', open);
    if (open) u.$('#site-header').classList.remove('is-hidden');
  }

  function loadMap(btn) {
    var box = btn.closest('[data-map-src]');
    if (!box) return;
    var f = document.createElement('iframe');
    f.title = t('ubicacion.mapaTitulo');
    f.src = box.getAttribute('data-map-src');
    f.referrerPolicy = 'no-referrer-when-downgrade';
    box.innerHTML = '';
    box.appendChild(f);
    box.classList.add('is-loaded');
    f.focus();
  }

  /* Un solo juego de listeners por documento (delegación). */
  function bindOnce() {
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var closer = e.target.closest('[data-close]');
      if (closer) { var d = closer.closest('dialog'); if (d) d.close(); return; }
      if (e.target.tagName === 'DIALOG' && e.target.open) {
        var r = e.target.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
        return;
      }

      var b = e.target.closest('[data-booking]');
      if (b) { e.preventDefault(); if (u.$('#mobile-menu').classList.contains('is-open')) setMenu(false); openBooking(b.getAttribute('data-room')); return; }

      var m = e.target.closest('[data-load-map]');
      if (m) { loadMap(m); return; }

      var l = e.target.closest('button[data-lang]');
      if (l) { closeLang(); JD.i18n.set(l.getAttribute('data-lang')); return; }

      if (e.target.closest('.lang__toggle')) {
        var tg = u.$('.lang__toggle'), open = tg.getAttribute('aria-expanded') !== 'true';
        tg.setAttribute('aria-expanded', String(open));
        u.$('#lang-menu').classList.toggle('is-open', open);
        if (open) u.$('.lang__option[aria-current="true"]').focus();
        return;
      }
      if (!e.target.closest('.lang')) closeLang();

      if (e.target.closest('.menu-toggle')) { setMenu(!u.$('#mobile-menu').classList.contains('is-open')); return; }
      if (e.target.closest('#mobile-menu a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (u.$('#lang-menu.is-open')) { closeLang(); u.$('.lang__toggle').focus(); }
        if (u.$('#mobile-menu.is-open')) { setMenu(false); u.$('.menu-toggle').focus(); }
        return;
      }
      if (!e.target.classList || !e.target.classList.contains('lang__option')) return;
      var opts = u.$$('.lang__option'), i = opts.indexOf(e.target);
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
    });
  }

  /* ---------- Sección de ubicación (inicio y nosotros) ---------- */
  function ubicacionHTML() {
    var h = JD.hotel, c = h.contacto, d = h.direccion, g = h.coordenadas;
    var dl = 0.012, dlat = 0.008;
    var embed = 'https://www.openstreetmap.org/export/embed.html?bbox=' + (g.lng - dl) + '%2C' + (g.lat - dlat) + '%2C' + (g.lng + dl) + '%2C' + (g.lat + dlat) + '&layer=mapnik&marker=' + g.lat + '%2C' + g.lng;
    var dir = 'https://www.google.com/maps/dir/?api=1&destination=' + g.lat + ',' + g.lng;
    var item = function (icon, label, value) {
      return '<div>' + u.icon(icon) + '<dt>' + u.esc(label) + '</dt><dd>' + value + '</dd></div>';
    };
    return '<section class="section" id="ubicacion" aria-labelledby="ubicacion-title"><div class="container location">' +
      '<div class="location__info">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('ubicacion.eyebrow')) + '</span>' +
        '<h2 class="title-lg" id="ubicacion-title" data-reveal style="--d:60ms">' + u.esc(t('ubicacion.titulo')) + '</h2>' +
        '<p class="lead" data-reveal style="--d:100ms">' + u.esc(t('ubicacion.texto')) + '</p>' +
        '<dl class="contact-list" data-reveal style="--d:140ms">' +
          item('pin', t('ubicacion.direccion'), u.esc(d.calle + ', ' + d.ciudad + ', ' + d.region)) +
          item('phone', t('ubicacion.telefono'), '<a href="' + u.whatsapp() + '" target="_blank" rel="noopener">' + u.esc(c.telefono) + '</a>') +
          item('mail', t('ubicacion.correo'), '<a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a>') +
          item('clock', t('ubicacion.horario'), u.esc(h.horarios.checkIn + ' / ' + h.horarios.checkOut)) +
        '</dl>' +
        '<p class="demo-tag">' + u.esc(t('comun.datoDemo')) + '</p>' +
        '<div><a class="link-arrow" href="' + dir + '" target="_blank" rel="noopener">' + u.esc(t('ubicacion.comoLlegar')) + u.icon('arrow') + '</a></div>' +
      '</div>' +
      '<div class="location__map" data-map-src="' + u.esc(embed) + '">' +
        '<div class="map-placeholder" aria-hidden="true"><span class="map-placeholder__pin">' + u.icon('pin') + '</span></div>' +
        '<div class="map-placeholder__cta">' +
          '<p>' + u.esc(d.ciudad + ', ' + d.region) + '</p>' +
          '<button type="button" class="btn btn--gold btn--sm" data-load-map>' + u.esc(t('ubicacion.verMapa')) + '</button>' +
          '<small>' + u.esc(t('ubicacion.mapaAviso')) + '</small>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  /* ---------- JSON-LD tipo Hotel ---------- */
  function jsonldData() {
    var h = JD.hotel, d = h.direccion;
    var base = h.url.valor;
    var precios = JD.habitaciones.map(function (x) { return x.precio.valor; });
    return {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: h.nombre,
      slogan: h.concepto,
      description: t('meta.inicio.description'),
      url: base,
      logo: base + JD.imagenes.logo,
      image: [base + JD.imagenes.og],
      telephone: h.contacto.telefono,
      email: h.contacto.email,
      address: { '@type': 'PostalAddress', streetAddress: d.calle, addressLocality: d.ciudad, addressRegion: d.region, postalCode: d.codigoPostal, addressCountry: d.paisCodigo },
      geo: { '@type': 'GeoCoordinates', latitude: h.coordenadas.lat, longitude: h.coordenadas.lng },
      checkinTime: h.horarios.checkIn,
      checkoutTime: h.horarios.checkOut,
      numberOfRooms: JD.habitaciones.length,
      priceRange: 'COP ' + Math.min.apply(null, precios) + ' - ' + Math.max.apply(null, precios),
      currenciesAccepted: h.moneda,
      availableLanguage: JD.i18n.supported,
      amenityFeature: h.servicios.lista.map(function (s) { return { '@type': 'LocationFeatureSpecification', name: t('servicios.' + s), value: true }; }),
      sameAs: [h.redes.instagram, h.redes.facebook, h.redes.tiktok].filter(Boolean)
    };
  }

  /* Nombres de idioma en su propia lengua (no dependen del archivo cargado). */
  JD.LANG_NAMES = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch' };

  JD.layout = {
    /* fresh = true cuando el HTML estático no está en el idioma activo y hay que repintar. */
    init: function (fresh) {
      if (fresh) JD.layout.render();
      var y = u.$('[data-year]');
      if (y) y.textContent = new Date().getFullYear();
      bindOnce();
    },

    render: function () {
      var skip = u.$('.skip-link');
      if (skip) skip.textContent = t('a11y.saltar');
      u.$('#site-header').innerHTML = headerHTML();
      var menu = u.$('#mobile-menu');
      var wasOpen = menu.classList.contains('is-open');
      menu.innerHTML = mobileMenuHTML();
      if (wasOpen) setMenu(true);
      u.$('#site-footer').innerHTML = footerHTML();
      var dlg = u.$('#booking');
      if (dlg && dlg.open) dlg.close();
      var ld = u.$('#jsonld');
      if (ld) ld.textContent = JSON.stringify(jsonldData());
    },

    setPage: function (id) { currentPage = id; },
    headerHTML: headerHTML,
    mobileMenuHTML: mobileMenuHTML,
    footerHTML: footerHTML,
    jsonldData: jsonldData,
    openBooking: openBooking,
    ubicacion: ubicacionHTML
  };
})(window.JD);
