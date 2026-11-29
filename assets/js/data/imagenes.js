/*
 * MANIFIESTO DE IMÁGENES
 * ---------------------------------------------------------------
 * Único lugar con rutas de imágenes. Para cambiar una foto:
 *   1) Copiar los archivos .webp a assets/img/...
 *   2) Actualizar aquí `fuentes` (ruta + ancho real en px), `ancho` y `alto`.
 *   `movil` (opcional): recorte vertical para celulares en vertical [ruta, ancho, alto].
 *   3) Correr  node tools/build.mjs
 * `alt` es una clave de i18n (alt.*). `demo: true` = foto de referencia (Unsplash).
 */
window.JD = window.JD || {};

window.JD.imagenes = {
  logo: 'assets/img/logo-jd.svg',
  og: 'assets/img/og-image.jpg',

  hotel: {
    fachada:     { alt: 'fachada', ancho: 1535, alto: 1024, movil: ['assets/img/hotel/fachada-m.webp', 614, 1024], fuentes: [['assets/img/hotel/fachada-800.webp', 800], ['assets/img/hotel/fachada-1535.webp', 1535]] },
    entrada:     { alt: 'entrada', ancho: 1086, alto: 1448, movil: ['assets/img/hotel/entrada-m.webp', 780, 1300], fuentes: [['assets/img/hotel/entrada-800.webp', 800], ['assets/img/hotel/entrada-1086.webp', 1086]] },
    recepcion:   { alt: 'recepcion', ancho: 1137, alto: 733, fuentes: [['assets/img/hotel/recepcion-800.webp', 800], ['assets/img/hotel/recepcion-1137.webp', 1137]] },
    restaurante: { alt: 'restaurante', ancho: 1448, alto: 1086, movil: ['assets/img/hotel/restaurante-m.webp', 652, 1086], fuentes: [['assets/img/hotel/restaurante-800.webp', 800], ['assets/img/hotel/restaurante-1448.webp', 1448]] }
  },

  /* Fotos de habitaciones: referencias genéricas (Unsplash) hasta tener las reales. */
  habitaciones: {
    'suite-1':    { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/suite-1-640.webp', 640], ['assets/img/demo/suite-1-1200.webp', 1200]] },
    'suite-2':    { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/suite-2-640.webp', 640], ['assets/img/demo/suite-2-1200.webp', 1200]] },
    'suite-3':    { alt: 'sala', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/suite-3-640.webp', 640], ['assets/img/demo/suite-3-1200.webp', 1200]] },
    'doble-1':    { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/doble-1-640.webp', 640], ['assets/img/demo/doble-1-1200.webp', 1200]] },
    'doble-2':    { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/doble-2-640.webp', 640], ['assets/img/demo/doble-2-1200.webp', 1200]] },
    'doble-3':    { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/doble-3-640.webp', 640], ['assets/img/demo/doble-3-1200.webp', 1200]] },
    'sencilla-1': { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/sencilla-1-640.webp', 640], ['assets/img/demo/sencilla-1-1200.webp', 1200]] },
    'sencilla-2': { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/sencilla-2-640.webp', 640], ['assets/img/demo/sencilla-2-1200.webp', 1200]] },
    'sencilla-3': { alt: 'habitacion', demo: true, ancho: 1200, alto: 800, fuentes: [['assets/img/demo/sencilla-3-640.webp', 640], ['assets/img/demo/sencilla-3-1200.webp', 1200]] }
  },

  /* Galería de la página Nosotros (claves del grupo hotel). */
  galeria: ['fachada', 'entrada', 'recepcion', 'restaurante']
};
