/* Chatbot de preguntas frecuentes.
   - JD.CHATBOT_ENABLED = false (hotel.js): muestra el estado bloqueado + botón de WhatsApp.
   - JD.CHATBOT_ENABLED = true: botones rápidos, búsqueda por palabras clave en faq.js,
     respuestas sobre habitaciones leídas de habitaciones.js y respaldo por WhatsApp. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var history = [];   // { from: 'bot'|'user', html }
  var isOpen = false;

  /* ---------- Motor de respuestas ---------- */
  function words(list) {
    return String(list || '').split(',').map(function (w) { return u.normalize(w.trim()); }).filter(Boolean);
  }

  function hits(q, list) {
    return list.reduce(function (n, w) { return n + (q.indexOf(w) > -1 ? 1 : 0); }, 0);
  }

  function intentAnswer(intent) {
    var H = JD.habitaciones, h = JD.hotel;
    var by = function (tipo) { return H.filter(function (x) { return x.tipo === tipo; }); };
    var min = function (tipo) { return u.precio(Math.min.apply(null, by(tipo).map(function (x) { return x.precio.valor; }))); };
    switch (intent) {
      case 'habitaciones':
        return u.esc(t('chat.respHabitaciones', { total: H.length, suites: by('suite').length, dobles: by('doble').length, sencillas: by('sencilla').length })) +
          ' <a href="habitaciones.html">' + u.esc(t('nav.habitaciones')) + '</a>';
      case 'precios':
        return u.esc(t('chat.respPrecios', { sencilla: min('sencilla'), doble: min('doble'), suite: min('suite') }));
      case 'ubicacion':
        return u.esc(t('chat.respUbicacion', { direccion: h.direccion.calle, ciudad: h.direccion.ciudad + ', ' + h.direccion.region }));
      case 'restaurante':
        return u.esc(t('chat.respRestaurante', {
          horarios: JD.restaurante.horarios.lista.map(function (x) { return t('rest.horarios.' + x.clave) + ' ' + x.desde + '–' + x.hasta; }).join(' · ')
        })) + ' <a href="restaurante.html">' + u.esc(t('nav.restaurante')) + '</a>';
      case 'horarios':
        return u.esc(t('chat.respHorarios', { 'in': h.horarios.checkIn, out: h.horarios.checkOut }));
    }
    return null;
  }

  function answer(question) {
    var q = u.normalize(question);

    /* 1) Una habitación por su nombre */
    var room = JD.habitaciones.find(function (h) { return q.indexOf(u.normalize(h.nombre)) > -1; });
    if (room) {
      return u.esc(t('chat.respHabitacion', {
        nombre: room.nombre, tipo: t('tipos.' + room.tipo), lugar: JD.i18n.pick(room.lugar),
        precio: u.precio(room.precio.valor), capacidad: room.capacidad.valor
      })) + ' <a href="habitaciones.html#hab-' + room.ref + '">' + u.esc(t('hab.eyebrow')) + ' ' + room.ref + '</a>';
    }

    /* 2) Preguntas frecuentes (faq.js) */
    var best = null, score = 0;
    (JD.faq || []).forEach(function (f) {
      var s = hits(q, words((f.palabras || []).join(','))) * 2 + hits(q, words(JD.i18n.pick(f.pregunta).replace(/[¿?¡!.,]/g, '').split(' ').filter(function (w) { return w.length > 4; }).join(',')));
      if (s > score) { score = s; best = f; }
    });
    if (best && score >= 2) return u.esc(JD.i18n.pick(best.respuesta));

    /* 3) Intenciones conocidas (palabras clave del idioma activo + español) */
    var intents = ['habitaciones', 'precios', 'ubicacion', 'restaurante', 'horarios'];
    var top = null, topScore = 0;
    intents.forEach(function (i) {
      var list = words(t('chat.palabras.' + i)).concat(JD.locales.es ? words(JD.locales.es.chat.palabras[i]) : []);
      var s = hits(q, list);
      if (s > topScore) { topScore = s; top = i; }
    });
    if (top) return intentAnswer(top);

    /* 4) Respaldo: WhatsApp */
    return u.esc(t('chat.fallback')) + ' <a href="' + u.whatsapp(question) + '" target="_blank" rel="noopener">WhatsApp</a>';
  }

  /* ---------- Interfaz ---------- */
  function lockedHTML() {
    return '<div class="chat-locked">' +
      '<div class="chat-locked__icon">' + u.icon('lock') + '</div>' +
      '<h3>' + u.esc(t('chat.bloqueadoTitulo')) + '</h3>' +
      '<p>' + u.esc(t('chat.bloqueado')) + '</p>' +
      '<a class="btn btn--gold btn--sm" href="' + u.whatsapp() + '" target="_blank" rel="noopener">' + u.icon('whatsapp') + u.esc(t('chat.whatsapp')) + '</a>' +
      '<span class="demo-tag">' + u.esc(t('comun.datoDemo')) + '</span>' +
    '</div>';
  }

  function liveHTML() {
    var quick = ['habitaciones', 'precios', 'ubicacion', 'restaurante', 'horarios'].map(function (k) {
      return '<button type="button" data-intent="' + k + '">' + u.esc(t('chat.rapidas.' + k)) + '</button>';
    }).join('');
    if (!history.length) history.push({ from: 'bot', html: u.esc(t('chat.saludo')) });
    return '<div class="chat-log" role="log" aria-live="polite">' + history.map(msgHTML).join('') + '</div>' +
      '<div class="chat-quick">' + quick + '</div>' +
      '<form class="chat-form"><label class="visually-hidden" for="chat-input">' + u.esc(t('chat.placeholder')) + '</label>' +
        '<input id="chat-input" name="q" autocomplete="off" placeholder="' + u.esc(t('chat.placeholder')) + '">' +
        '<button type="submit" aria-label="' + u.esc(t('chat.enviar')) + '">' + u.icon('send') + '</button></form>';
  }

  function msgHTML(m) { return '<div class="msg msg--' + m.from + '">' + m.html + '</div>'; }

  function push(from, html) {
    history.push({ from: from, html: html });
    var log = u.$('.chat-log');
    if (!log) return;
    log.insertAdjacentHTML('beforeend', msgHTML({ from: from, html: html }));
    log.scrollTop = log.scrollHeight;
  }

  function render() {
    var root = u.$('#chatbot');
    if (!root) return;
    root.innerHTML =
      '<button type="button" class="chat-bubble" aria-expanded="' + isOpen + '" aria-controls="chat-panel" aria-label="' + u.esc(t('chat.abrir')) + '">' + u.icon('chat') + '</button>' +
      '<section class="chat-panel' + (isOpen ? ' is-open' : '') + '" id="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title"' + (isOpen ? '' : ' inert') + '>' +
        '<header class="chat-panel__head">' + u.monogram('brand__mark') +
          '<div><strong id="chat-title">' + u.esc(t('chat.titulo')) + '</strong><small>' + u.esc(t('chat.subtitulo')) + '</small></div>' +
          '<button type="button" data-chat-close aria-label="' + u.esc(t('chat.cerrar')) + '">' + u.icon('close') + '</button>' +
        '</header>' +
        (JD.CHATBOT_ENABLED ? liveHTML() : lockedHTML()) +
      '</section>';
  }

  function setOpen(open) {
    isOpen = open;
    var panel = u.$('#chat-panel'), bubble = u.$('.chat-bubble');
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
    bubble.setAttribute('aria-expanded', String(open));
    if (open) {
      var focus = u.$('#chat-input') || u.$('.chat-locked .btn') || u.$('[data-chat-close]');
      setTimeout(function () { focus.focus(); }, 60);
    } else {
      bubble.focus();
    }
  }

  function bind() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('.chat-bubble')) { setOpen(true); return; }
      if (e.target.closest('[data-chat-close]')) { setOpen(false); return; }
      var q = e.target.closest('[data-intent]');
      if (q) {
        push('user', u.esc(q.textContent));
        push('bot', intentAnswer(q.getAttribute('data-intent')));
      }
    });
    document.addEventListener('submit', function (e) {
      if (!e.target.classList.contains('chat-form')) return;
      e.preventDefault();
      var input = e.target.q, val = input.value.trim();
      if (!val) return;
      push('user', u.esc(val));
      input.value = '';
      setTimeout(function () { push('bot', answer(val)); }, 250);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen && !u.$('dialog[open]')) setOpen(false);
    });
  }

  JD.chatbot = {
    init: function () {
      if (JD.chatbot.ready) return;
      var root = document.createElement('div');
      root.id = 'chatbot';
      document.body.appendChild(root);
      render();
      bind();
      JD.chatbot.ready = true;
    },
    ready: false,
    /* Al cambiar de idioma se vuelve a pintar (la conversación queda en el idioma en que ocurrió). */
    render: render,
    answer: answer
  };
})(window.JD);
