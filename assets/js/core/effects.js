/* Efectos: header al hacer scroll, apariciones, texto letra a letra, contadores y parallax.
   Solo se animan transform y opacity. Respeta prefers-reduced-motion. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var io = null;
  var parallaxEls = [];
  var ticking = false;
  var lastY = 0;

  /* ---------- Header ---------- */
  function updateHeader() {
    var header = u.$('#site-header');
    if (!header) return;
    var y = window.scrollY;
    var hero = u.$('.hero');
    var heroH = hero ? hero.offsetHeight : 0;
    header.classList.toggle('is-over-hero', !!hero && y < heroH - 80);
    header.classList.toggle('is-solid', y > 40);
    var menuOpen = header.classList.contains('is-menu-open');
    var dialogOpen = !!u.$('dialog[open]');
    if (!menuOpen && !dialogOpen) {
      if (y > lastY + 6 && y > 240) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 240) header.classList.remove('is-hidden');
    }
    lastY = y;
  }

  /* ---------- Parallax ---------- */
  function updateParallax() {
    if (u.reducedMotion()) return;
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
      var offset = (r.top + r.height / 2 - vh / 2) * -speed;
      el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
    });
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateHeader(); updateParallax(); ticking = false; });
  }

  /* ---------- Texto dividido en letras ---------- */
  function split(el) {
    if (el.getAttribute('data-split-done') === el.textContent) return;
    var text = el.textContent.trim();
    var ci = 0;
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map(function (word) {
      return '<span class="w" aria-hidden="true">' + Array.prototype.map.call(word, function (ch) {
        return '<span class="c"><span style="--ci:' + (ci++) + '">' + u.esc(ch) + '</span></span>';
      }).join('') + '</span>';
    }).join(' ');
    el.classList.add('split');
    el.setAttribute('data-split-done', el.textContent);
  }

  /* ---------- Contadores ---------- */
  function count(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (u.reducedMotion()) { el.textContent = target; return; }
    var start = null, dur = 1800;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function reveal(el) {
    el.classList.add('is-in');
    if (el.hasAttribute('data-count') && !el.__counted) { el.__counted = true; count(el); }
    u.$$('[data-count]', el).forEach(function (c) { if (!c.__counted) { c.__counted = true; count(c); } });
    el.dispatchEvent(new CustomEvent('jd:in'));
  }

  function observe(instant) {
    if (io) io.disconnect();
    var els = u.$$('[data-reveal], .split-on-view, [data-count]');
    u.$$('[data-split]').forEach(split);
    if (instant || u.reducedMotion() || !('IntersectionObserver' in window)) {
      document.documentElement.classList.add('no-anim');
      els.forEach(reveal);
      requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.remove('no-anim'); }); });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { reveal(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  JD.fx = {
    init: function () {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    },

    /* Vuelve a enlazar efectos tras pintar contenido. instant = sin animación (cambio de idioma). */
    refresh: function (instant) {
      parallaxEls = u.$$('[data-parallax]');
      updateHeader();
      updateParallax();
      var preloading = document.documentElement.classList.contains('is-preloading');
      if (preloading && !instant) {
        document.addEventListener('jd:ready', function () { observe(false); }, { once: true });
      } else {
        observe(instant);
      }
    },

    split: split
  };
})(window.JD);
