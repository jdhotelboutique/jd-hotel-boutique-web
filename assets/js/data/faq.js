/*
 * PREGUNTAS FRECUENTES DEL CHATBOT
 * ---------------------------------------------------------------
 * Vacío hasta recibir la información real del hotel.
 * Formato de cada pregunta:
 *
 * {
 *   id: 'checkin',
 *   palabras: ['check-in', 'llegada', 'entrada', 'arrival', 'chegada', 'arrivée', 'anreise'],
 *   pregunta:  { es: '¿A qué hora es el check-in?', en: '...', pt: '...', fr: '...', de: '...' },
 *   respuesta: { es: 'El check-in es desde las 15:00.', en: '...', pt: '...', fr: '...', de: '...' }
 * }
 *
 * Luego activar window.JD.CHATBOT_ENABLED = true en assets/js/data/hotel.js.
 */
window.JD = window.JD || {};
window.JD.faq = [];
