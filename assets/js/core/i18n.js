/* Idiomas: detección, carga bajo demanda (solo el idioma activo), traducción y metadatos. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var SUPPORTED = ['es', 'en', 'pt', 'fr', 'de'];
  var LOCALES = { es: 'es-CO', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE' };
  var OG_LOCALES = { es: 'es_CO', en: 'en_US', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE' };
  var KEY = 'jd-lang';
  var current = 'es';
  var loading = {};

  JD.locales = JD.locales || {};

  function lookup(dict, key) {
    return key.split('.').reduce(function (o, k) { return o && o[k] != null ? o[k] : undefined; }, dict);
  }

  function detect() {
    if (window.JD_LANG && SUPPORTED.indexOf(window.JD_LANG) > -1) return window.JD_LANG;   // calculado en el <head>
    var saved = JD.u.storage.get(KEY);
    if (saved && SUPPORTED.indexOf(saved) > -1) return saved;
    var prefs = navigator.languages || [navigator.language || 'es'];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) > -1) return code;
    }
    return 'es';
  }

  /* Carga assets/js/i18n/<lang>.js una sola vez. */
  function load(lang) {
    if (JD.locales[lang]) return Promise.resolve(lang);
    if (loading[lang]) return loading[lang];
    loading[lang] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = i18n.url(lang);
      s.onload = function () { JD.locales[lang] ? resolve(lang) : reject(new Error('i18n ' + lang)); };
      s.onerror = function () { delete loading[lang]; reject(new Error('i18n ' + lang)); };
      document.head.appendChild(s);
    });
    return loading[lang];
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  var i18n = {
    supported: SUPPORTED,
    lang: function () { return current; },
    locale: function () { return LOCALES[current]; },
    url: function (lang) { return 'assets/js/i18n/' + lang + '.js' + (JD.BUILD ? '?v=' + JD.BUILD.i18n : ''); },

    /* t('inicio.hero.titulo', { n: 3 }) — cae a español si está cargado y falta la clave. */
    t: function (key, vars) {
      var v = lookup(JD.locales[current], key);
      if (v == null && JD.locales.es) v = lookup(JD.locales.es, key);
      if (v == null) return key;
      return typeof v === 'string' && vars ? JD.u.fmt(v, vars) : v;
    },

    /* Elige el texto del idioma activo en objetos { es, en, pt, fr, de }. */
    pick: function (obj) {
      if (obj == null || typeof obj !== 'object') return obj == null ? '' : obj;
      return obj[current] || obj.es || '';
    },

    /* Solo para la generación de HTML en Node (tools/build.mjs). */
    use: function (lang) { current = lang; },

    /* Detecta y carga el idioma activo. Si falla, se queda en español (el HTML ya está en español). */
    init: function () {
      var lang = detect();
      return load(lang).catch(function () { return lang === 'es' ? Promise.reject() : load('es'); }).then(function (l) {
        current = l;
        i18n.applyDocument();
        return l;
      });
    },

    /* Cambia de idioma: carga el archivo si hace falta y avisa con el evento jd:lang. */
    set: function (lang) {
      if (SUPPORTED.indexOf(lang) === -1 || lang === current) return Promise.resolve(current);
      document.documentElement.classList.add('is-switching');
      return load(lang).then(function () {
        current = lang;
        JD.u.storage.set(KEY, lang);
        i18n.applyDocument();
        document.dispatchEvent(new CustomEvent('jd:lang', { detail: { lang: lang } }));
        return lang;
      }).finally(function () { document.documentElement.classList.remove('is-switching'); });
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
