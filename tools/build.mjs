#!/usr/bin/env node
/*
 * Genera el sitio estático a partir de los datos:
 *   - index.html, habitaciones.html, restaurante.html, nosotros.html con el contenido YA escrito en español
 *     (usa las mismas funciones de render que el navegador: una sola fuente de verdad);
 *   - assets/dist/site.css (reset + variables + estilos);
 *   - assets/dist/core.js (datos + núcleo) y assets/dist/<página>.js.
 * Uso:  node tools/build.mjs
 * Correrlo cada vez que cambien assets/js/data/*, assets/js/i18n/*, el JS o el CSS.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true }); fs.writeFileSync(path.join(ROOT, p), s); };
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---------- Fuentes ---------- */
const CSS = ['assets/css/reset.css', 'assets/css/variables.css', 'assets/css/styles.css'];
const DATA = ['hotel', 'habitaciones', 'restaurante', 'faq', 'imagenes'].map((f) => `assets/js/data/${f}.js`);
const CORE = [
  ...DATA,
  'assets/js/core/utils.js',
  'assets/js/core/i18n.js',
  'assets/js/components/logo-paths.js',
  'assets/js/components/plaque.js',
  'assets/js/components/room-card.js',
  'assets/js/core/layout.js',
  'assets/js/core/effects.js',
  'assets/js/chatbot.js',
  'assets/js/main.js',
];
const LANGS = ['es', 'en', 'pt', 'fr', 'de'];
const PAGES = {
  inicio: { file: 'index.html', js: ['assets/js/components/narino-shape.js', 'assets/js/components/map.js', 'assets/js/pages/inicio.js'], hero: 'fachada' },
  habitaciones: { file: 'habitaciones.html', js: ['assets/js/components/narino-shape.js', 'assets/js/pages/habitaciones.js'], hero: null },
  restaurante: { file: 'restaurante.html', js: ['assets/js/pages/restaurante.js'], hero: 'restaurante' },
  nosotros: { file: 'nosotros.html', js: ['assets/js/pages/nosotros.js'], hero: 'entrada' },
};

const bundle = (files) => files.map((f) => `/* ${f} */\n${read(f).trim()}\n`).join(';\n');
const HEAD = '/* Generado por tools/build.mjs — no editar: editar las fuentes en assets/ y volver a correr el script. */\n';

/* ---------- CSS ---------- */
const css = HEAD + CSS.map((f) => `/* ${f} */\n${read(f)}`).join('\n');
const cssV = hash(css);
write('assets/dist/site.css', css);

/* ---------- JS ---------- */
const i18nV = hash(LANGS.map((l) => read(`assets/js/i18n/${l}.js`)).join(''));
const core = HEAD + `window.JD = window.JD || {}; window.JD.BUILD = { i18n: '${i18nV}' };\n` + bundle(CORE);
const coreV = hash(core);
write('assets/dist/core.js', core);
const pageV = {};
for (const [id, p] of Object.entries(PAGES)) {
  const js = HEAD + bundle(p.js);
  pageV[id] = hash(js);
  write(`assets/dist/${id}.js`, js);
}

/* ---------- Render en Node (mismas funciones que el navegador) ---------- */
const ctx = {
  console, Intl, Date, Math, JSON,
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  navigator: { languages: ['es'] },
};
ctx.window = ctx;
vm.createContext(ctx);
const run = (f) => vm.runInContext(read(f), ctx, { filename: f });
[...CORE.filter((f) => f !== 'assets/js/main.js'), 'assets/js/i18n/es.js', ...new Set(Object.values(PAGES).flatMap((p) => p.js))].forEach(run);
const JD = ctx.JD;
JD.i18n.use('es');
const es = JD.locales.es;
const IMG = JD.imagenes.hotel;

/* Script en línea del <head>: activa .js, elige idioma y precarga solo ese archivo de idioma.
   Si el JS no arranca en 4 s, se quita .js y todo queda visible (modo estático). */
const inlineHead = `(function(d,w){var h=d.documentElement;h.className=h.className.replace('no-js','js');` +
  `var L=${JSON.stringify(LANGS)},l='es';try{var s=localStorage.getItem('jd-lang');if(L.indexOf(s)>-1)l=s;else{var n=navigator.languages||[navigator.language];` +
  `for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>-1){l=c;break}}}}catch(e){}` +
  `w.JD_LANG=l;var p=d.createElement('link');p.rel='preload';p.as='script';p.href='assets/js/i18n/'+l+'.js?v=${i18nV}';d.head.appendChild(p);` +
  `try{var nav=performance.getEntriesByType('navigation')[0],re=nav&&nav.type==='reload';` +
  `if((re||!sessionStorage.getItem('jd-intro'))&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('is-intro');sessionStorage.setItem('jd-intro','1')}}catch(e){}` +
  `setTimeout(function(){if(!w.JD||!w.JD.booted)h.classList.remove('js')},4000)})(document,window);`;

/* Logo que se dibuja al entrar: solo CSS (pathLength=1), no espera al JS. */
const introLogo = `<div class="intro-logo" aria-hidden="true"><svg viewBox="${JD.logoPaths.monoViewBox}"><path pathLength="1" d="${JD.logoPaths.j}"/><path pathLength="1" d="${JD.logoPaths.d}"/></svg></div>`;

function heroPreload(key) {
  if (!key) return '';
  const im = IMG[key];
  const srcset = im.fuentes.map(([src, w]) => `${src} ${w}w`).join(', ');
  const mq = JD.u.MOBILE_MQ;
  /* Celular vertical: recorte liviano; resto: srcset normal. Media excluyentes = una sola descarga. */
  const mobile = im.movil ? `  <link rel="preload" as="image" href="${im.movil[0]}" media="${mq}" fetchpriority="high">\n` : '';
  return mobile + `  <link rel="preload" as="image" href="${im.fuentes.at(-1)[0]}" imagesrcset="${srcset}" imagesizes="${JD.u.coverSizes(im)}"${im.movil ? ` media="not all and ${mq}"` : ''} fetchpriority="high">\n`;
}

for (const [id, p] of Object.entries(PAGES)) {
  JD.layout.setPage(id);
  const meta = es.meta[id];
  const html = `<!DOCTYPE html>
<!-- Generado por tools/build.mjs a partir de assets/js/data e i18n. No editar a mano: correr  node tools/build.mjs -->
<html lang="es" class="no-js">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escText(meta.title)}</title>
  <meta name="description" content="${escAttr(meta.description)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#F4EFE7" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#161514" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escAttr(JD.hotel.nombre)}">
  <meta property="og:locale" content="es_CO">
  <meta property="og:title" content="${escAttr(meta.title)}">
  <meta property="og:description" content="${escAttr(meta.description)}">
  <meta property="og:image" content="${escAttr(JD.hotel.url.valor + JD.imagenes.og)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(meta.title)}">
  <meta name="twitter:description" content="${escAttr(meta.description)}">
  <link rel="icon" href="assets/icons/favicon.ico" sizes="any">
  <link rel="icon" href="assets/icons/favicon-32x32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
  <script>${inlineHead}</script>
${heroPreload(p.hero)}  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/cormorant-garamond-300.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/manrope-variable.woff2" crossorigin>
  <link rel="stylesheet" href="assets/dist/site.css?v=${cssV}">
  <script src="assets/dist/core.js?v=${coreV}" defer></script>
  <script src="assets/dist/${id}.js?v=${pageV[id]}" defer></script>
  <script type="application/ld+json" id="jsonld">${JSON.stringify(JD.layout.jsonldData()).replace(/</g, '\\u003c')}</script>
</head>
<body data-page="${id}" data-html-lang="es">
  ${introLogo}
  <a class="skip-link" href="#main">${escText(es.a11y.saltar)}</a>
  <header class="site-header is-over-hero" id="site-header">${JD.layout.headerHTML()}</header>
  <div class="mobile-menu" id="mobile-menu" aria-hidden="true" inert>${JD.layout.mobileMenuHTML()}</div>
  <main id="main" tabindex="-1">${JD.pages[id].render()}</main>
  <footer class="site-footer" id="site-footer">${JD.layout.footerHTML()}</footer>
</body>
</html>
`;
  write(p.file, html);
  console.log(`✓ ${p.file}  (${(html.length / 1024).toFixed(0)} KB)`);
}
console.log(`✓ assets/dist  css ${cssV} · core ${coreV} · i18n ${i18nV}`);
