/* Utilidades compartidas: DOM, plantillas, imágenes, precios e íconos. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  var locks = {};
  var lockedY = 0;

  var u = {
    $: function (sel, root) { return (root || document).querySelector(sel); },
    $$: function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); },

    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); },

    /* "Hola {nombre}" + { nombre: 'Ana' } */
    fmt: function (tpl, vars) {
      return String(tpl).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
    },

    /* Texto sin tildes y en minúsculas (para búsquedas). */
    normalize: function (s) {
      return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    },

    reducedMotion: function () {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    storage: {
      get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* modo privado */ } }
    },
    session: {
      get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* modo privado */ } }
    },

    /* Precio en COP con el formato del idioma activo. */
    precio: function (valor) {
      try {
        return new Intl.NumberFormat(JD.i18n.locale(), { style: 'currency', currency: (JD.hotel && JD.hotel.moneda) || 'COP', maximumFractionDigits: 0 }).format(valor);
      } catch (e) { return '$' + valor; }
    },

    /* <img> responsive desde el manifiesto (assets/js/data/imagenes.js). */
    img: function (grupo, clave, opts) {
      opts = opts || {};
      var data = JD.imagenes[grupo] && JD.imagenes[grupo][clave];
      if (!data) return u.placeholder(opts.label);
      var srcset = data.fuentes.map(function (f) { return f[0] + ' ' + f[1] + 'w'; }).join(', ');
      var src = data.fuentes[data.fuentes.length - 1][0];
      var alt = opts.alt != null ? opts.alt : JD.i18n.t('alt.' + data.alt);
      var sizes = opts.cover ? u.coverSizes(data) : (opts.sizes || '100vw');
      var img = '<img src="' + src + '" srcset="' + srcset + '" sizes="' + sizes + '"' +
        ' width="' + data.ancho + '" height="' + data.alto + '" alt="' + u.esc(alt) + '"' +
        (opts.priority ? ' fetchpriority="high"' : ' loading="lazy" fetchpriority="low"') + ' decoding="async"' +
        (opts.className ? ' class="' + opts.className + '"' : '') + '>';
      /* A pantalla completa en celular vertical: recorte vertical mucho más liviano */
      if (opts.cover && data.movil) {
        return '<picture><source media="' + u.MOBILE_MQ + '" srcset="' + data.movil[0] + '" width="' + data.movil[1] + '" height="' + data.movil[2] + '">' + img + '</picture>';
      }
      return img;
    },

    MOBILE_MQ: '(max-aspect-ratio: 3/5)',

    /* Bloqueo de scroll del fondo (menú móvil y diálogos). Fija el body y restaura la posición:
       funciona también en iOS, donde overflow:hidden no basta. Varios bloqueos se acumulan por clave. */
    lockScroll: function (key, on) {
      var had = Object.keys(locks).length > 0;
      if (on) locks[key] = true; else delete locks[key];
      var has = Object.keys(locks).length > 0;
      if (has === had) return;
      var html = document.documentElement, body = document.body;
      if (has) {
        lockedY = window.scrollY;
        body.style.top = -lockedY + 'px';
        html.classList.add('is-scroll-locked');
      } else {
        html.style.scrollBehavior = 'auto';
        html.classList.remove('is-scroll-locked');
        body.style.top = '';
        window.scrollTo(0, lockedY);
        html.style.scrollBehavior = '';
      }
    },
    isScrollLocked: function () { return Object.keys(locks).length > 0; },

    /* Abre un <dialog> modal bloqueando el fondo; al cerrarse lo desbloquea. */
    showDialog: function (d) {
      if (!d.__lockBound) {
        d.__lockBound = true;
        d.addEventListener('close', function () { u.lockScroll('dialog-' + d.id, false); });
      }
      if (!d.open) { d.showModal(); u.lockScroll('dialog-' + d.id, true); }
    },

    /* Ejecuta fn una sola vez cuando el elemento se acerca a la pantalla
       (evita forzar el layout de secciones que content-visibility está saltando). */
    onVisible: function (el, fn, margin) {
      if (!el) return;
      if (!('IntersectionObserver' in window)) { fn(); return; }
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
      }, { rootMargin: margin || '300px 0px' });
      io.observe(el);
    },

    /* sizes para imágenes a pantalla completa con object-fit: cover:
       en pantallas más "altas" que la foto, el ancho necesario depende de la altura. */
    coverSizes: function (data) {
      return '(max-aspect-ratio: ' + data.ancho + '/' + data.alto + ') ' + Math.ceil(data.ancho / data.alto * 100) + 'vh, 100vw';
    },

    /* Placeholder elegante cuando falta una foto. */
    placeholder: function (label) {
      return '<div class="photo-placeholder" role="img" aria-label="' + u.esc(JD.i18n.t('comun.fotoProximamente')) + '">' +
        '<span>' + u.esc(label || '') + '</span><small>' + u.esc(JD.i18n.t('comun.fotoProximamente')) + '</small></div>';
    },

    whatsapp: function (texto) {
      var n = JD.hotel.contacto.whatsapp;
      return 'https://wa.me/' + n + (texto ? '?text=' + encodeURIComponent(texto) : '');
    },

    tel: function (t) { return 'tel:' + String(t).replace(/[^\d+]/g, ''); },

    /* Botón "Reservar": enlace real a WhatsApp (funciona sin JS); con JS abre el panel de reserva. */
    bookingLink: function (cls, label, ref) {
      return '<a class="' + cls + '" href="' + u.whatsapp(JD.i18n.t('reserva.mensaje', { llegada: '', salida: '', huespedes: '', habitacion: ref || '' }).split('\n')[0]) + '"' +
        ' data-booking' + (ref ? ' data-room="' + ref + '"' : '') + ' target="_blank" rel="noopener">' + u.esc(label) + '</a>';
    },

    /* Íconos de interfaz (trazo fino, heredan currentColor). */
    icon: function (name) {
      var p = ICONS[name] || '';
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + p + '</svg>';
    },

    /* Monograma JD con los trazos del logo. */
    monogram: function (cls) {
      var L = JD.logoPaths;
      return '<svg class="' + (cls || '') + '" viewBox="' + L.monoViewBox + '" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + L.j + '"/><path d="' + L.d + '"/></svg>';
    },

    /* Logo completo (monograma + filetes + HOTEL BOUTIQUE). */
    logo: function (cls, label) {
      var L = JD.logoPaths;
      var rule = function (y) {
        return '<path d="M289 ' + y + 'H543M571 ' + y + 'H825" stroke="currentColor" stroke-width="3" fill="none"/>' +
          '<path d="M557 ' + (y - 11) + 'c3 4 6 7 11 11c-5 4-8 7-11 11c-3-4-6-7-11-11c5-4 8-7 11-11z"/>';
      };
      return '<svg class="' + (cls || '') + '" viewBox="' + L.viewBox + '" fill="currentColor" role="img" aria-label="' + u.esc(label || 'JD Hotel Boutique') + '">' +
        '<path d="' + L.j + '"/><path d="' + L.d + '"/>' + rule(L.rules[0]) + '<path d="' + L.text + '"/>' + rule(L.rules[1]) + '</svg>';
    }
  };

  var ICONS = {
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    send: '<path d="M4 12l16-8-6 16-3-7z"/><path d="M11 13l9-9"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.8-1-1 .7a4 4 0 0 1-2.2-2.2l.7-1-1-1.8z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.4 4.6 5 5"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    diamond: '<path d="M12 3c2 3 4 5 9 9-5 4-7 6-9 9-2-3-4-5-9-9 5-4 7-6 9-9z" fill="currentColor" stroke="none"/>'
  };

  JD.u = u;
})(window.JD);
