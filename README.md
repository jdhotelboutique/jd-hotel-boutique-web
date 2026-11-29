# JD Hotel Boutique

Sitio web estático de JD Hotel Boutique, San Juan de Pasto (HTML, CSS y JS puros, sin build). Cinco idiomas y modo claro/oscuro automático.

## Estructura

```
.
├── index.html · habitaciones.html · restaurante.html · nosotros.html
├── netlify.toml
└── assets/
    ├── css/        reset.css · variables.css (tokens y modo oscuro) · styles.css
    ├── fonts/      Cormorant Garamond y Manrope (self-hosted)
    ├── icons/      favicon
    ├── img/        hotel/ (fotos reales) · demo/ (referencias) · logo-jd.svg · og-image.jpg
    └── js/
        ├── data/        hotel.js · habitaciones.js · restaurante.js · faq.js · imagenes.js
        ├── i18n/        es.js · en.js · pt.js · fr.js · de.js
        ├── core/        utils.js · i18n.js · layout.js · effects.js
        ├── components/  plaque.js · map.js · logo-paths.js · narino-shape.js
        ├── pages/       inicio.js · habitaciones.js · restaurante.js · nosotros.js
        ├── chatbot.js
        └── main.js
```

Los datos de ejemplo están marcados con `demo: true` en `assets/js/data/`.
