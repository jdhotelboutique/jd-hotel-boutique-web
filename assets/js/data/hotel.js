/*
 * DATOS DEL HOTEL
 * ---------------------------------------------------------------
 * Todo lo marcado con `demo: true` es un dato de EJEMPLO.
 * Al recibir la información real: reemplazar el valor y borrar `demo: true`.
 * Los textos con { es, en, pt, fr, de } se muestran según el idioma elegido.
 */
window.JD = window.JD || {};

/* Chatbot: en false muestra el estado "bloqueado".
   Pasar a true cuando assets/js/data/faq.js tenga preguntas reales. */
window.JD.CHATBOT_ENABLED = false;

window.JD.hotel = {
  nombre: 'JD Hotel Boutique',
  concepto: 'Un recorrido por Nariño',
  url: { valor: 'https://jdhotelboutique.netlify.app/', demo: true },

  direccion: {
    calle: 'Calle 00 # 00-00',
    ciudad: 'San Juan de Pasto',
    region: 'Nariño',
    pais: 'Colombia',
    paisCodigo: 'CO',
    codigoPostal: '520001',
    demo: true
  },

  /* Ubicación del hotel (para el mapa embebido y "Cómo llegar"). Hoy: centro de Pasto. */
  coordenadas: { lat: 1.2140, lng: -77.2785, demo: true },

  contacto: {
    telefono: '+57 300 000 0000',
    whatsapp: '573000000000',          // solo dígitos, con indicativo de país
    email: 'reservas@ejemplo.com',
    demo: true
  },

  redes: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/',
    demo: true
  },

  horarios: {
    checkIn: '15:00',
    checkOut: '12:00',
    recepcion: '24/7',
    demo: true
  },

  /* Pisos del hotel: la imagen es una clave de assets/js/data/imagenes.js (grupo hotel). */
  pisos: [
    { numero: 1, clave: 'entrada', imagen: 'entrada' },
    { numero: 2, clave: 'recepcion', imagen: 'recepcion' },
    { numero: 3, clave: 'restaurante', imagen: 'restaurante' }
  ],

  /* Servicios: claves traducidas en i18n (servicios.*). */
  servicios: {
    lista: ['recepcion', 'wifi', 'desayuno', 'restaurante', 'parqueadero', 'lavanderia', 'traslados', 'tours', 'equipaje'],
    demo: true
  },

  politicas: {
    demo: true,
    lista: [
      {
        es: 'Cancelación sin costo hasta 48 horas antes de la llegada.',
        en: 'Free cancellation up to 48 hours before arrival.',
        pt: 'Cancelamento sem custo até 48 horas antes da chegada.',
        fr: 'Annulation gratuite jusqu\'à 48 heures avant l\'arrivée.',
        de: 'Kostenlose Stornierung bis 48 Stunden vor der Anreise.'
      },
      {
        es: 'Niños menores de 6 años se alojan sin costo compartiendo cama.',
        en: 'Children under 6 stay free when sharing a bed.',
        pt: 'Crianças menores de 6 anos se hospedam sem custo compartilhando a cama.',
        fr: 'Les enfants de moins de 6 ans séjournent gratuitement en partageant un lit.',
        de: 'Kinder unter 6 Jahren übernachten kostenlos im Bett der Eltern.'
      },
      {
        es: 'Hotel libre de humo en todas sus áreas.',
        en: 'Smoke-free hotel in all areas.',
        pt: 'Hotel livre de fumo em todas as áreas.',
        fr: 'Hôtel entièrement non-fumeur.',
        de: 'Rauchfreies Hotel in allen Bereichen.'
      },
      {
        es: 'Mascotas pequeñas bienvenidas con aviso previo.',
        en: 'Small pets welcome with prior notice.',
        pt: 'Animais de pequeno porte são bem-vindos com aviso prévio.',
        fr: 'Petits animaux acceptés sur demande préalable.',
        de: 'Kleine Haustiere nach vorheriger Absprache willkommen.'
      }
    ]
  },

  moneda: 'COP'
};
