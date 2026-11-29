/* Efectos: header al hacer scroll, apariciones, contadores, parallax (solo escritorio)
   y pausa de animaciones infinitas fuera de pantalla o con la pestaña oculta.
   Solo se animan transform y opacity. Respeta prefers-reduced-motion. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var revealIO = null, animIO = null, parallaxIO = null;
  var parallaxEls = [];
  var ticking = false;
  var lastY = 0;
  var desktopMQ = window.matchMedia('(min-width: 900px) and (hover: hover)');

  /* ---------- Header ---------- */
  function updateHeader() {
    var header = u.$('#site-header');
    if (!header || u.isScrollLocked()) return;   /* fondo bloqueado: el scroll es artificial */
    var y = window.scrollY;
    var hero = u.$('.hero');
    var heroH = hero ? hero.offsetHeight : 0;
    header.classList.toggle('is-over-hero', !!hero && y < heroH - 80);
    header.classList.toggle('is-solid', y > 40);
    if (!header.classList.contains('is-menu-open') && !u.$('dialog[open]')) {
      if (y > lastY + 6 && y > 240) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 240) header.classList.remove('is-hidden');
    }
    lastY = y;
  }

  /* ---------- Parallax: solo escritorio, solo elementos visibles ---------- */
  function parallaxOn() { return desktopMQ.matches && !u.reducedMotion(); }

  function updateParallax() {
    if (!parallaxOn()) return;
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      if (!el.__visible) return;
      var r = el.parentElement.getBoundingClientRect();
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
      el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1) + 'px,0)';
    });
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateHeader(); updateParallax(); ticking = false; });
  }

  /* ---------- Contadores ---------- */
  function count(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (u.reducedMotion()) { el.textContent = target; return; }
    var start = null, dur = 1000;
    el.textContent = '0';
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function reveal(el, animate) {
    el.classList.add('is-in');
    var counters = el.hasAttribute('data-count') ? [el] : u.$$('[data-count]', el);
    counters.forEach(function (c) {
      if (c.__counted) return;
      c.__counted = true;
      if (animate) count(c);
    });
  }

  function observeReveals(instant) {
    if (revealIO) revealIO.disconnect();
    var els = u.$$('[data-reveal]:not(.is-in)');
    if (instant || u.reducedMotion() || !('IntersectionObserver' in window)) {
      document.documentElement.classList.add('no-anim');
      els.forEach(function (el) { reveal(el, false); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.remove('no-anim'); }); });
      return;
    }
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { reveal(entry.target, true); revealIO.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- Animaciones infinitas: corren solo si se ven ---------- */
  function observeAnims() {
    if (animIO) animIO.disconnect();
    var els = u.$$('[data-anim]');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-playing'); }); return; }
    animIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-playing', e.isIntersecting); });
    });
    els.forEach(function (el) { animIO.observe(el); });
  }

  function observeParallax() {
    if (parallaxIO) parallaxIO.disconnect();
    parallaxEls = u.$$('[data-parallax]');
    parallaxEls.forEach(function (el) { el.style.transform = ''; el.style.willChange = ''; });
    if (!parallaxOn() || !('IntersectionObserver' in window)) return;
    parallaxIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var el = e.target.__parallaxEl;
        el.__visible = e.isIntersecting;
        el.style.willChange = e.isIntersecting ? 'transform' : '';   // solo mientras se anima
      });
      updateParallax();
    });
    parallaxEls.forEach(function (el) { el.parentElement.__parallaxEl = el; parallaxIO.observe(el.parentElement); });
  }

  JD.fx = {
    init: function () {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', observeParallax);
      document.addEventListener('visibilitychange', function () {
        document.documentElement.classList.toggle('is-tab-hidden', document.hidden);
      });
    },

    /* Vuelve a enlazar efectos tras pintar contenido. instant = sin animación (cambio de idioma). */
    refresh: function (instant) {
      updateHeader();
      observeReveals(instant);
      observeAnims();
      observeParallax();
    }
  };
})(window.JD);
