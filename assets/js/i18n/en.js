/* English. Room names are proper names and are not translated. */
window.JD = window.JD || {};
window.JD.locales = window.JD.locales || {};
window.JD.locales.en = {
  meta: {
    inicio: { title: 'JD Hotel Boutique · A journey through Nariño | Pasto, Colombia', description: 'Boutique hotel in San Juan de Pasto with 16 rooms named after destinations in Nariño, a restaurant overlooking the city and the warm hospitality of southern Colombia.' },
    habitaciones: { title: 'Rooms · JD Hotel Boutique', description: 'Suites, twin rooms and single-bed rooms: sixteen destinations in Nariño, each with its own plaque, coordinates and story.' },
    restaurante: { title: 'Restaurant · JD Hotel Boutique', description: 'Nariño cuisine on the third floor of JD Hotel Boutique, overlooking Pasto. Opening hours, menu and reservations.' },
    nosotros: { title: 'About us · JD Hotel Boutique', description: 'The story, concept and values of JD Hotel Boutique in San Juan de Pasto, Nariño.' }
  },
  idiomas: { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch' },
  a11y: {
    saltar: 'Skip to content',
    inicio: 'JD Hotel Boutique, go to home page',
    menuAbrir: 'Open menu',
    menuCerrar: 'Close menu',
    idioma: 'Language',
    navPrincipal: 'Main navigation',
    navPie: 'Site links',
    redes: 'Social media',
    cerrar: 'Close',
    anterior: 'Previous',
    siguiente: 'Next',
    cargando: 'Loading JD Hotel Boutique',
    latitud: 'Latitude',
    longitud: 'Longitude'
  },
  nav: { habitaciones: 'Rooms', restaurante: 'Restaurant', nosotros: 'About', inicio: 'Home', reservar: 'Book' },
  comun: {
    tarifaDemo: 'Reference rate · demo',
    datoDemo: 'Sample data · demo',
    desde: 'From',
    porNoche: '/ night',
    verDetalle: 'View details',
    reservar: 'Book',
    huespedes: '{n} guests',
    hasta: 'Up to {n} guests',
    m2: '{n} m²',
    fotoReferencia: 'Reference photo',
    fotoProximamente: 'Photo coming soon',
    piso: 'Floor',
    desliza: 'Scroll'
  },
  tipos: { suite: 'Suite', doble: 'Twin', sencilla: 'Single bed', todas: 'All', suites: 'Suites' },
  camas: { king: 'One king bed', queen: 'One queen bed', dosCamas: 'Two double beds' },
  comodidades: {
    wifi: 'High-speed Wi-Fi', tv: 'Smart TV', calefaccion: 'Heating', minibar: 'Minibar',
    cafe: 'Coffee and herbal tea station', sala: 'Sitting area', tina: 'Bathtub', amenidades: 'Bath amenities',
    caja: 'In-room safe', escritorio: 'Desk', ducha: 'Rain shower'
  },
  servicios: {
    recepcion: '24-hour front desk', wifi: 'Wi-Fi throughout the hotel', desayuno: 'Breakfast included',
    restaurante: 'Restaurant with city views', parqueadero: 'Parking', lavanderia: 'Laundry service',
    traslados: 'Airport transfers', tours: 'Tours around Nariño', equipaje: 'Luggage storage'
  },
  alt: {
    logo: 'JD Hotel Boutique',
    fachada: 'Façade of JD Hotel Boutique at dusk, with the illuminated logo',
    entrada: 'Entrance staircase with the message "Your journey through Nariño begins here"',
    recepcion: 'Reception and lobby with wooden panels and warm light',
    restaurante: 'Third-floor restaurant with warm light and city views',
    habitacion: 'Reference room with warm light',
    sala: 'Reference sitting area'
  },
  reserva: {
    titulo: 'Book your stay',
    intro: 'Tell us your dates and we will confirm availability and rates via WhatsApp.',
    llegada: 'Check-in',
    salida: 'Check-out',
    huespedes: 'Guests',
    habitacion: 'Room',
    cualquiera: 'Any room',
    enviar: 'Ask via WhatsApp',
    nota: 'No online payment: a team member will reply to you personally.',
    errorFechas: 'The check-out date must be after the check-in date.',
    mensaje: 'Hello, I would like to book a stay at JD Hotel Boutique.\nCheck-in: {llegada}\nCheck-out: {salida}\nGuests: {huespedes}\nRoom: {habitacion}',
    mesa: 'Hello, I would like to book a table at the JD Hotel Boutique restaurant.'
  },
  footer: {
    tagline: 'Every encounter, a new story.',
    explorar: 'Explore',
    contacto: 'Contact',
    horarios: 'Hours',
    siguenos: 'Follow us',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    recepcion: 'Front desk',
    derechos: 'All rights reserved.',
    demo: 'Demo website: contact details, rates, menu and room photos are samples.',
    creditos: 'Reference room photos: Unsplash. Nariño outline: geoBoundaries (IGAC, CC BY 4.0).'
  },
  chat: {
    abrir: 'Open assistant',
    cerrar: 'Close assistant',
    titulo: 'JD Assistant',
    subtitulo: 'Frequently asked questions',
    bloqueadoTitulo: 'Coming soon',
    bloqueado: 'We are waiting for the hotel\'s information before we can start working.',
    whatsapp: 'Message us on WhatsApp',
    placeholder: 'Type your question…',
    enviar: 'Send',
    saludo: 'Hello, I am the JD Hotel Boutique assistant. How can I help you?',
    rapidas: { habitaciones: 'Rooms', precios: 'Rates', ubicacion: 'Location', restaurante: 'Restaurant', horarios: 'Check-in' },
    palabras: {
      habitaciones: 'room,rooms,suite,suites,bed,beds,twin',
      precios: 'price,prices,rate,rates,cost,how much,night',
      ubicacion: 'location,address,where,directions,map,get there',
      restaurante: 'restaurant,food,breakfast,lunch,dinner,menu,eat',
      horarios: 'check-in,checkin,check-out,checkout,time,hours,arrival,departure'
    },
    fallback: 'I could not find an exact answer. Message us on WhatsApp and we will help you right away.',
    respHabitaciones: 'We have {total} rooms: {suites} suites, {dobles} twin rooms and {sencillas} single-bed rooms. Each one is named after a destination in Nariño.',
    respPrecios: 'Nightly rates from {sencilla} (single bed), {doble} (twin) and {suite} (suite).',
    respUbicacion: 'We are at {direccion}, {ciudad}.',
    respRestaurante: 'The restaurant is on the third floor. Hours: {horarios}.',
    respHorarios: 'Check-in from {in} and check-out until {out}.',
    respHabitacion: '{nombre} ({tipo}) · {lugar}. From {precio} per night, up to {capacidad} guests.'
  },
  ubicacion: {
    eyebrow: 'Location',
    titulo: 'In the heart of Pasto',
    texto: 'A few minutes from Plaza de Nariño, the ideal starting point to explore the city and southern Colombia.',
    direccion: 'Address',
    telefono: 'Phone and WhatsApp',
    correo: 'Email',
    horario: 'Check-in / Check-out',
    comoLlegar: 'Get directions',
    verMapa: 'View map',
    mapaAviso: 'Interactive map by OpenStreetMap',
    mapaTitulo: 'Map showing the location of JD Hotel Boutique in Pasto'
  },
  inicio: {
    hero: {
      eyebrow: 'San Juan de Pasto · Nariño · Colombia',
      titulo: 'Your journey through Nariño begins here.',
      sub: 'A boutique hotel with sixteen rooms, each dedicated to a destination in Nariño.',
      cta: 'Book',
      cta2: 'View rooms'
    },
    intro: {
      eyebrow: 'The hotel',
      titulo: 'A journey through Nariño',
      texto: 'In the heart of Pasto, JD Hotel Boutique brings together, across three floors, the warmth of wood, golden light and the hospitality of southern Colombia. Every door bears the name of a volcano, a lake, a canyon or a town in Nariño: sleeping here is the start of the journey.',
      stats: { habitaciones: 'Rooms', pisos: 'Floors', destinos: 'Nariño destinations' }
    },
    pisos: {
      eyebrow: 'Three floors, one journey',
      titulo: 'Going up is where the journey begins',
      entrada: { etiqueta: 'Entrance', titulo: 'The threshold', texto: 'A staircase of warm light and grey stone welcomes travellers with a promise written on the wall: your journey through Nariño begins here.' },
      recepcion: { etiqueta: 'Reception and lobby', titulo: 'The welcome', texto: 'Wooden panels, soft indirect light and a serene lobby to rest from the road, plan the route or simply talk.' },
      restaurante: { etiqueta: 'Restaurant', titulo: 'The table', texto: 'At the very top, a dining room overlooking the city where Nariño cuisine is served unhurriedly. Every encounter, a new story.' }
    },
    habitaciones: {
      eyebrow: 'Rooms',
      titulo: 'Sleep in a destination',
      texto: 'Sixteen plaques, sixteen places in Nariño. Suites, twin rooms and single-bed rooms designed for rest.',
      cta: 'View all 16 rooms'
    },
    mapa: {
      eyebrow: 'A journey through Nariño',
      titulo: 'Sixteen destinations, one map',
      texto: 'Each point is a room. Hover over or tap a destination to reveal its plaque.',
      hotel: 'JD Hotel Boutique',
      pacifico: 'Pacific Ocean',
      ecuador: 'Ecuador',
      nota: 'Reference coordinates for each destination, as shown on the plaques.',
      ver: 'View room',
      destinos: 'Destinations'
    },
    restaurante: {
      eyebrow: 'Restaurant · Floor 3',
      cita: 'Every encounter, a new story.',
      texto: 'Nariño cuisine made with local produce, served before the lights of Pasto.',
      cta: 'Discover the restaurant'
    }
  },
  hab: {
    eyebrow: 'Rooms',
    titulo: 'Sixteen doors, sixteen destinations',
    texto: 'Each room carries the plaque of a place in Nariño with its coordinates. Turn the plaque to discover its story.',
    filtrar: 'Filter rooms',
    girar: 'Turn the {nombre} plaque',
    resultados: '{n} rooms',
    capacidad: 'Capacity',
    camas: 'Beds',
    tamano: 'Size',
    comodidades: 'Amenities',
    historia: 'The destination',
    galeria: 'Photos of {nombre}',
    coordenadas: 'Destination coordinates',
    fotoDemo: 'Reference photos · demo',
    reservarEsta: 'Book this room',
    provisional: 'Provisional numbering'
  },
  rest: {
    eyebrow: 'Floor 3 · City views',
    titulo: 'Restaurant',
    cita: 'Every encounter, a new story.',
    concepto: {
      eyebrow: 'Concept',
      titulo: 'Nariño cuisine, unhurried',
      texto: 'Regional recipes told with contemporary technique: corn from the plateau, native potatoes, trout from La Cocha and sweets from copper pans. A table to linger at, look out over the city and talk.',
      pilares: [
        { titulo: 'Regional produce', texto: 'Ingredients from the gardens, lakes and markets of Nariño.' },
        { titulo: 'Family recipes', texto: 'Timeless flavours, served with care and without haste.' },
        { titulo: 'City views', texto: 'On the third floor, facing the rooftops of Pasto.' }
      ]
    },
    horarios: { eyebrow: 'Hours', titulo: 'Open all day', desayuno: 'Breakfast', almuerzo: 'Lunch', cena: 'Dinner' },
    carta: {
      eyebrow: 'Menu',
      titulo: 'Flavours of Nariño',
      nota: 'Sample menu and prices · demo',
      secciones: { entradas: 'Starters', fuertes: 'Main courses', postres: 'Desserts', bebidas: 'Drinks' }
    },
    reservar: { titulo: 'Book your table', texto: 'For hotel guests and visitors. Message us and we will save you a seat by the window.', cta: 'Book a table' }
  },
  nos: {
    eyebrow: 'About us',
    titulo: 'A home from which to explore Nariño',
    historia: {
      eyebrow: 'Our story',
      titulo: 'Born from a wish to share the south',
      parrafos: [
        'JD Hotel Boutique was born from a simple idea: that anyone arriving in Pasto should feel, from the very door, that they are entering Nariño. That is why the building was conceived as a journey, from the street to the table on the third floor.',
        'Wood, stone and warm light accompany every space. And on every door, a destination: volcanoes, lakes, canyons and towns that invite you to continue the journey beyond the hotel.'
      ],
      demo: 'Sample text · demo'
    },
    concepto: {
      eyebrow: 'The concept',
      titulo: 'A journey through Nariño',
      texto: 'The sixteen rooms are named after places in the department. Each plaque shows its number, the real coordinates of the destination and a hand-drawn symbol: a way to travel across Nariño without leaving the corridor.'
    },
    valores: {
      eyebrow: 'What drives us',
      titulo: 'Values',
      items: [
        { titulo: 'Southern hospitality', texto: 'We welcome you as if at home: by name, with a hot drink and time to talk.' },
        { titulo: 'Roots', texto: 'We celebrate the culture, cuisine and landscapes of Nariño in every detail.' },
        { titulo: 'Calm', texto: 'Quiet, warm spaces for truly restful stays.' },
        { titulo: 'Detail', texto: 'Small things matter: the light, the texture of the wood, the plaque on the door.' }
      ]
    },
    servicios: { eyebrow: 'Services', titulo: 'Everything for your stay' },
    politicas: { titulo: 'Policies' },
    galeria: { eyebrow: 'Gallery', titulo: 'The hotel', abrir: 'Enlarge image: {alt}' }
  }
};
