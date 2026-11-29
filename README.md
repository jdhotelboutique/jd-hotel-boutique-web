# JD Hotel Boutique

Sitio web estático de JD Hotel Boutique, San Juan de Pasto (HTML, CSS y JS puros, sin build en Netlify). Cinco idiomas y modo claro/oscuro automático.

Tras cambiar datos, textos, JS o CSS, regenerar los HTML y `assets/dist/`:  `node tools/build.mjs`

## Estructura

```
.
├── index.html · habitaciones.html · restaurante.html · nosotros.html   (generados, en español)
├── netlify.toml
├── tools/build.mjs        genera los HTML y assets/dist a partir de assets/
└── assets/
    ├── dist/       site.css · core.js · <página>.js   (generados)
    ├── css/        reset.css · variables.css · styles.css
    ├── fonts/      Cormorant Garamond y Manrope (self-hosted)
    ├── icons/      favicon
    ├── img/        hotel/ (fotos reales) · demo/ (referencias) · logo-jd.svg · og-image.jpg
    └── js/
        ├── data/        hotel.js · habitaciones.js · restaurante.js · faq.js · imagenes.js
        ├── i18n/        es.js · en.js · pt.js · fr.js · de.js   (se carga solo el idioma activo)
        ├── core/        utils.js · i18n.js · layout.js · effects.js
        ├── components/  plaque.js · map.js · logo-paths.js · narino-shape.js
        ├── pages/       inicio.js · habitaciones.js · restaurante.js · nosotros.js
        ├── chatbot.js
        └── main.js
```

Los datos de ejemplo están marcados con `demo: true` en `assets/js/data/`.
