/* JD Hotel Boutique — arranque.
   El HTML ya viene escrito en español (tools/build.mjs). Aquí el JS solo mejora:
   - si el idioma activo es el del HTML, hidrata (enlaza eventos y efectos) sin repintar;
   - si es otro, carga solo ese idioma y repinta desde los datos.
   Si algo falla, la página queda visible tal cual, en español. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  function renderPage(fresh, instant) {
    var id = document.body.getAttribute('data-page');
    var page = JD.pages[id];
    var main = document.getElementById('main');
    if (!page || !main) return;
    if (fresh) main.innerHTML = page.render();
    if (page.init) page.init(main, instant);
  }

  /* Cede el hilo principal entre pasos para no generar tareas largas. */
  function yieldThen(fn) { setTimeout(fn, 0); }
  function whenIdle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(fn, { timeout: 1500 }); }

  function fail(err) {
    document.documentElement.classList.remove('js');
    if (window.console) console.warn('JD: modo estático', err);
  }

  document.addEventListener('DOMContentLoaded', function () {
    JD.i18n.init().then(function (lang) {
      var fresh = lang !== document.body.getAttribute('data-html-lang');
      JD.layout.init(fresh);
      JD.fx.init();
      JD.booted = true;
      /* En otro idioma: header/footer primero y el contenido en otra tarea (sin tareas largas) */
      (fresh ? yieldThen : function (f) { f(); })(function () {
        renderPage(fresh, false);
        yieldThen(function () {
          JD.fx.refresh(false);
          whenIdle(function () { JD.chatbot.init(); });
        });
      });

      document.addEventListener('jd:lang', function () {
        var y = window.scrollY;
        JD.layout.render();
        renderPage(true, true);
        JD.fx.refresh(true);
        if (JD.chatbot.ready) JD.chatbot.render();
        window.scrollTo(0, y);
      });
    }).catch(fail);
  });
})(window.JD);
