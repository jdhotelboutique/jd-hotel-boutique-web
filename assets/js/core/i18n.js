/* Idiomas: detección, traducción, persistencia y metadatos por página. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var SUPPORTED = ['es', 'en', 'pt', 'fr', 'de'];
  var LOCALES = { es: 'es-CO', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE' };
  var OG_LOCALES = { es: 'es_CO', en: 'en_US', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE' };
  var KEY = 'jd-lang';
  var current = 'es';

  function lookup(dict, key) {
    return key.split('.').reduce(function (o, k) { return o && o[k] != null ? o[k] : undefined; }, dict);
  }

  function detect() {
    var saved = JD.u.storage.get(KEY);
    if (saved && SUPPORTED.indexOf(saved) > -1) return saved;
    var prefs = navigator.languages || [navigator.language || 'es'];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) > -1) return code;
    }
    return 'es';
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  var i18n = {
    supported: SUPPORTED,

    lang: function () { return current; },
    locale: function () { return LOCALES[current]; },

    /* t('inicio.hero.titulo', { n: 3 }) — cae a español si falta la clave. */
    t: function (key, vars) {
      var v = lookup(JD.locales[current], key);
      if (v == null) v = lookup(JD.locales.es, key);
      if (v == null) return key;
      return typeof v === 'string' && vars ? JD.u.fmt(v, vars) : v;
    },

    /* Elige el texto del idioma activo en objetos { es, en, pt, fr, de }. */
    pick: function (obj) {
      if (obj == null || typeof obj !== 'object') return obj == null ? '' : obj;
      return obj[current] || obj.es || '';
    },

    init: function () {
      current = detect();
      i18n.applyDocument();
    },

    set: function (lang) {
      if (SUPPORTED.indexOf(lang) === -1 || lang === current) return;
      current = lang;
      JD.u.storage.set(KEY, lang);
      i18n.applyDocument();
      document.dispatchEvent(new CustomEvent('jd:lang', { detail: { lang: lang } }));
    },

    /* <html lang>, <title>, description y Open Graph de la página actual. */
    applyDocument: function () {
      var page = document.body.getAttribute('data-page') || 'inicio';
      var meta = i18n.t('meta.' + page);
      document.documentElement.lang = current;
      if (meta && meta.title) {
        document.title = meta.title;
        setMeta('meta[name="description"]', 'content', meta.description);
        setMeta('meta[property="og:title"]', 'content', meta.title);
        setMeta('meta[property="og:description"]', 'content', meta.description);
        setMeta('meta[name="twitter:title"]', 'content', meta.title);
        setMeta('meta[name="twitter:description"]', 'content', meta.description);
      }
      setMeta('meta[property="og:locale"]', 'content', OG_LOCALES[current]);
    }
  };

  JD.i18n = i18n;
  JD.t = i18n.t;
  JD.pick = i18n.pick;
})(window.JD);
