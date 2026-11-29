/* JD Hotel Boutique — arranque.
   Orden: idioma → layout compartido → página → efectos → chatbot.
   Al cambiar de idioma se vuelve a pintar todo desde los datos, sin recargar. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  function renderPage(instant) {
    var id = document.body.getAttribute('data-page');
    var page = JD.pages[id];
    var main = document.getElementById('main');
    if (!page || !main) return;
    if (page.teardown) page.teardown();
    main.innerHTML = page.render();
    if (page.init) page.init(main, instant);
    JD.fx.refresh(instant);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.remove('no-js');
    JD.i18n.init();
    JD.layout.init();
    JD.fx.init();
    renderPage(false);
    JD.chatbot.init();

    document.addEventListener('jd:lang', function () {
      var y = window.scrollY;
      JD.layout.render();
      renderPage(true);
      JD.chatbot.render();
      window.scrollTo(0, y);
    });
  });
})(window.JD);
