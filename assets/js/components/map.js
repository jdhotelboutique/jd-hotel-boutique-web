/* Mapa "Un recorrido por Nariño": contorno real del departamento + 16 destinos
   ubicados con las coordenadas de las placas (assets/js/data/habitaciones.js). */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var SPREAD = 20;   // separación (px del viewBox) para destinos que coinciden

  function project(lat, lng) {
    var N = JD.narino, b = N.bounds;
    return {
      x: (lng - b.west) / (b.east - b.west) * N.width,
      y: (b.north - lat) / (b.north - b.south) * N.height
    };
  }

  /* Coloca los puntos y separa los que caen casi en el mismo sitio. */
  function layout(hotel) {
    var pts = JD.habitaciones.map(function (h) {
      var p = project(h.coordenadas.latDec, h.coordenadas.lngDec);
      return { h: h, x: p.x, y: p.y, ox: p.x, oy: p.y };
    });
    var groups = [];
    pts.forEach(function (p) {
      var g = groups.find(function (gr) { return Math.hypot(gr[0].ox - p.ox, gr[0].oy - p.oy) < SPREAD; });
      if (g) g.push(p); else groups.push([p]);
    });
    groups.forEach(function (g) {
      var nearHotel = Math.hypot(g[0].ox - hotel.x, g[0].oy - hotel.y) < SPREAD;
      if (g.length === 1 && !nearHotel) return;
      var n = g.length + (nearHotel ? 1 : 0);
      g.forEach(function (p, i) {
        var a = -Math.PI / 2 + (2 * Math.PI * (i + (nearHotel ? 1 : 0))) / n + (nearHotel ? Math.PI / 4 : 0);
        p.x = g[0].ox + Math.cos(a) * SPREAD * (nearHotel ? 1.4 : 1);
        p.y = g[0].oy + Math.sin(a) * SPREAD * (nearHotel ? 1.4 : 1);
      });
    });
    return pts;
  }

  function route(from, to) {
    var mx = (from.x + to.x) / 2, my = (from.y + to.y) / 2;
    var dx = to.x - from.x, dy = to.y - from.y;
    var k = 0.18;
    return 'M' + from.x.toFixed(1) + ' ' + from.y.toFixed(1) + 'Q' + (mx - dy * k).toFixed(1) + ' ' + (my + dx * k).toFixed(1) + ' ' + to.x.toFixed(1) + ' ' + to.y.toFixed(1);
  }

  function graticule() {
    var N = JD.narino, b = N.bounds, out = '';
    var west = ['en', 'de'].indexOf(JD.i18n.lang()) > -1 ? 'W' : 'O';
    for (var lat = Math.ceil(b.south * 2) / 2; lat < b.north; lat += 0.5) {
      var y = project(lat, b.west).y;
      out += '<path class="map__grid" d="M0 ' + y.toFixed(1) + 'H' + N.width + '"/>';
      out += '<text class="map__grid-label" x="' + (N.width - 6) + '" y="' + (y - 8).toFixed(1) + '" text-anchor="end">' + lat.toFixed(1).replace('.0', '') + '° N</text>';
    }
    for (var lng = Math.ceil(b.west * 2) / 2; lng < b.east; lng += 0.5) {
      var x = project(b.north, lng).x;
      out += '<path class="map__grid" d="M' + x.toFixed(1) + ' 0V' + N.height + '"/>';
      out += '<text class="map__grid-label" x="' + (x + 8).toFixed(1) + '" y="' + (N.height - 10) + '">' + Math.abs(lng).toFixed(1).replace('.0', '') + '° ' + west + '</text>';
    }
    return out;
  }

  function panelHTML(h) {
    var lugar = JD.i18n.pick(h.lugar);
    return '<div class="map-panel__plaque">' + JD.plaque.html(h, { className: 'plaque--sm' }) + '</div>' +
      '<div class="map-panel__info">' +
        '<span class="eyebrow">' + u.esc(t('tipos.' + h.tipo)) + '</span>' +
        '<h3>' + u.esc(h.nombre) + '</h3>' +
        '<p class="map-panel__lugar">' + u.esc(lugar) + '</p>' +
        '<p>' + u.esc(JD.i18n.pick(h.historia)) + '</p>' +
        '<p class="map-panel__meta">' + u.esc(t('comun.desde')) + ' ' + u.esc(u.precio(h.precio.valor)) + ' ' + u.esc(t('comun.porNoche')) + ' · <span class="demo-tag">' + u.esc(t('comun.tarifaDemo')) + '</span></p>' +
        '<a class="link-arrow" href="habitaciones.html#hab-' + h.ref + '">' + u.esc(t('inicio.mapa.ver')) + u.icon('arrow') + '</a>' +
      '</div>';
  }

  JD.map = {
    html: function () {
      var N = JD.narino, H = JD.hotel;
      var hotel = project(H.coordenadas.lat, H.coordenadas.lng);
      var pts = layout(hotel);
      var labelPos = project(2.33, -78.97);
      var ecPos = project(0.5, -78.62);

      var routes = pts.map(function (p) {
        return '<path class="map__route" data-ref="' + p.h.ref + '" d="' + route(hotel, p) + '"/>';
      }).join('');
      var leaders = pts.filter(function (p) { return p.x !== p.ox || p.y !== p.oy; }).map(function (p) {
        return '<path d="M' + p.ox.toFixed(1) + ' ' + p.oy.toFixed(1) + 'L' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + '" stroke="var(--accent)" stroke-width="1" opacity="0.6"/>';
      }).join('');

      var svg = '<svg viewBox="0 0 ' + N.width + ' ' + N.height + '" aria-hidden="true" focusable="false">' +
        '<g>' + graticule() + '</g>' +
        '<text class="map__label" x="' + labelPos.x.toFixed(0) + '" y="' + labelPos.y.toFixed(0) + '" transform="rotate(-62 ' + labelPos.x.toFixed(0) + ' ' + labelPos.y.toFixed(0) + ')">' + u.esc(t('inicio.mapa.pacifico')) + '</text>' +
        '<text class="map__label" x="' + ecPos.x.toFixed(0) + '" y="' + ecPos.y.toFixed(0) + '">' + u.esc(t('inicio.mapa.ecuador')) + '</text>' +
        '<path class="map__land" d="' + N.path + '"/>' +
        '<path class="map__land-draw" d="' + N.path + '"/>' +
        '<g>' + routes + '</g>' +
        '<g>' + leaders + '</g>' +
        '<circle class="map__hotel-ring" cx="' + hotel.x.toFixed(1) + '" cy="' + hotel.y.toFixed(1) + '" r="10"/>' +
        '<circle class="map__hotel-dot" cx="' + hotel.x.toFixed(1) + '" cy="' + hotel.y.toFixed(1) + '" r="6"/>' +
        '<text class="map__hotel-label" x="' + (hotel.x + 46).toFixed(1) + '" y="' + (hotel.y + 6).toFixed(1) + '">PASTO · JD</text>' +
      '</svg>';

      var pins = pts.map(function (p, i) {
        var h = p.h;
        return '<button type="button" class="map__pin" data-ref="' + h.ref + '" data-tipo="' + h.tipo + '" style="--i:' + i + ';left:' + (p.x / N.width * 100).toFixed(3) + '%;top:' + (p.y / N.height * 100).toFixed(3) + '%"' +
          ' aria-label="' + u.esc(h.ref + ' ' + h.nombre + ', ' + JD.i18n.pick(h.lugar)) + '" aria-pressed="false">' +
          '<span class="map__pin-label" aria-hidden="true"><b>' + h.ref + '</b><span class="map__pin-name">' + u.esc(h.nombre) + '</span></span></button>';
      }).join('');

      var chips = JD.habitaciones.map(function (h) {
        return '<button type="button" data-ref="' + h.ref + '" aria-pressed="false"><b>' + h.ref + '</b>' + u.esc(h.nombre) + '</button>';
      }).join('');

      return '<div class="map" data-reveal="fade" data-anim>' + svg + pins + '</div>' +
        '<div class="map-chips" role="group" aria-label="' + u.esc(t('inicio.mapa.destinos')) + '">' + chips + '</div>';
    },

    panel: panelHTML,

    init: function (root) {
      var map = u.$('.map', root);
      var panel = u.$('.map-panel', root);
      if (!map || !panel) return;
      var land = u.$('.map__land-draw', map);
      land.style.setProperty('--len', Math.ceil(land.getTotalLength()));

      var active = null;
      function select(ref, force) {
        if (ref === active && !force) return;
        active = ref;
        JD.map.lastRef = ref;
        var h = JD.habitaciones.find(function (x) { return x.ref === ref; });
        u.$$('.map__pin', map).forEach(function (p) {
          var on = p.getAttribute('data-ref') === ref;
          p.classList.toggle('is-active', on);
          p.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        u.$$('.map__route', map).forEach(function (r) { r.classList.toggle('is-active', r.getAttribute('data-ref') === ref); });
        u.$$('.map-chips button', root).forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-ref') === ref)); });
        /* El panel ya viene pintado en el HTML: solo se repinta si cambia el destino */
        if (panel.getAttribute('data-ref') !== ref) {
          panel.innerHTML = panelHTML(h);
          panel.setAttribute('data-ref', ref);
        }
      }

      var chipsRow = u.$('.map-chips', root);
      if (chipsRow) chipsRow.addEventListener('click', function (e) {
        var c = e.target.closest('button[data-ref]');
        if (c) select(c.getAttribute('data-ref'));
      });

      map.addEventListener('pointerover', function (e) {
        var pin = e.target.closest('.map__pin');
        if (pin && e.pointerType === 'mouse') select(pin.getAttribute('data-ref'));
      });
      map.addEventListener('focusin', function (e) {
        var pin = e.target.closest('.map__pin');
        if (pin) select(pin.getAttribute('data-ref'));
      });
      map.addEventListener('click', function (e) {
        var pin = e.target.closest('.map__pin');
        if (!pin) return;
        select(pin.getAttribute('data-ref'));
        if (window.matchMedia('(max-width: 999px)').matches) {
          var r = panel.getBoundingClientRect();
          if (r.top > window.innerHeight * 0.6) panel.scrollIntoView({ behavior: u.reducedMotion() ? 'auto' : 'smooth', block: 'center' });
        }
      });

      select(JD.map.lastRef || '01', true);
    }
  };
})(window.JD);
