/* Generado por tools/build.mjs — no editar: editar las fuentes en assets/ y volver a correr el script. */
window.JD = window.JD || {}; window.JD.BUILD = { i18n: '0cc6177e' };
/* assets/js/data/hotel.js */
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
;
/* assets/js/data/habitaciones.js */
/*
 * HABITACIONES — "Un recorrido por Nariño"
 * ---------------------------------------------------------------
 * Fuente: PDF de señalización del hotel (16 habitaciones).
 *
 * ref          Numeración PROVISIONAL 01-16 (no es el número real de puerta).
 * tipo         'suite' | 'doble' | 'sencilla'  (filtros y textos traducidos).
 * nombre       Nombre en placa. Nombre propio: NO se traduce.
 * icono        'agua' | 'iglesia' | 'volcan' | 'isla' | 'sombrero' | 'ciudad' | 'canon'
 * lugar        Lugar de referencia (por idioma).
 * coordenadas  Del DESTINO, no del hotel (tal como aparecen en la placa).
 * historia     2-3 líneas sobre el destino (por idioma).
 * precio       COP por noche.                       -> demo
 * capacidad    Huéspedes máximos.                   -> demo
 * camas        Texto corto de camas (clave i18n).    -> demo
 * tamano       m² aproximados.                       -> demo
 * comodidades  Claves traducidas en i18n (comodidades.*). -> demo
 * imagenes     Claves del manifiesto assets/js/data/imagenes.js -> demo
 *
 * Cuando lleguen los datos reales: reemplazar valores y quitar `demo: true`.
 */
window.JD = window.JD || {};

(function () {
  var COMODIDADES = {
    suite:    ['wifi', 'tv', 'calefaccion', 'minibar', 'cafe', 'sala', 'tina', 'amenidades', 'caja'],
    doble:    ['wifi', 'tv', 'calefaccion', 'cafe', 'escritorio', 'ducha', 'amenidades', 'caja'],
    sencilla: ['wifi', 'tv', 'calefaccion', 'cafe', 'escritorio', 'ducha', 'amenidades']
  };
  var BASE = {
    suite:    { precio: { valor: 420000, demo: true }, capacidad: { valor: 3, demo: true }, camas: { clave: 'king', demo: true }, tamano: { valor: 38, demo: true }, imagenes: { lista: ['suite-1', 'suite-2', 'suite-3'], demo: true } },
    doble:    { precio: { valor: 290000, demo: true }, capacidad: { valor: 3, demo: true }, camas: { clave: 'dosCamas', demo: true }, tamano: { valor: 28, demo: true }, imagenes: { lista: ['doble-1', 'doble-2', 'doble-3'], demo: true } },
    sencilla: { precio: { valor: 220000, demo: true }, capacidad: { valor: 2, demo: true }, camas: { clave: 'queen', demo: true }, tamano: { valor: 22, demo: true }, imagenes: { lista: ['sencilla-1', 'sencilla-2', 'sencilla-3'], demo: true } }
  };

  var habitaciones = [
    {
      ref: '01', tipo: 'suite', nombre: 'LA COCHA', icono: 'agua',
      coordenadas: { lat: '01°05\'49" N', lng: '77°08\'55" O', latDec: 1.09694, lngDec: -77.14861 },
      lugar: { es: 'Laguna de La Cocha', en: 'La Cocha Lake', pt: 'Laguna de La Cocha', fr: 'Lagune de La Cocha', de: 'Laguna de La Cocha' },
      historia: {
        es: 'La Laguna de La Cocha, a unos 2.760 metros de altura y a menos de una hora de Pasto, es uno de los lagos de alta montaña más grandes de Colombia. Protegida como humedal Ramsar, sus aguas rodean la isla de La Corota y las casas de colores de El Encano.',
        en: 'La Cocha Lake, at about 2,760 metres and less than an hour from Pasto, is one of the largest high-mountain lakes in Colombia. Protected as a Ramsar wetland, its waters surround La Corota island and the colourful houses of El Encano.',
        pt: 'A Laguna de La Cocha, a cerca de 2.760 metros de altitude e a menos de uma hora de Pasto, é um dos maiores lagos de alta montanha da Colômbia. Protegida como zona úmida Ramsar, suas águas cercam a ilha de La Corota e as casas coloridas de El Encano.',
        fr: 'La lagune de La Cocha, à environ 2 760 mètres d\'altitude et à moins d\'une heure de Pasto, est l\'un des plus grands lacs de haute montagne de Colombie. Protégées comme zone humide Ramsar, ses eaux entourent l\'île de La Corota et les maisons colorées d\'El Encano.',
        de: 'Die Laguna de La Cocha liegt auf rund 2.760 Metern, weniger als eine Stunde von Pasto entfernt, und ist einer der größten Hochgebirgsseen Kolumbiens. Das als Ramsar-Feuchtgebiet geschützte Gewässer umgibt die Insel La Corota und die bunten Häuser von El Encano.'
      }
    },
    {
      ref: '02', tipo: 'suite', nombre: 'LAS LAJAS', icono: 'iglesia',
      coordenadas: { lat: '00°48\'20" N', lng: '77°35\'10" O', latDec: 0.80556, lngDec: -77.58611 },
      lugar: { es: 'Santuario de Las Lajas', en: 'Las Lajas Sanctuary', pt: 'Santuário de Las Lajas', fr: 'Sanctuaire de Las Lajas', de: 'Heiligtum Las Lajas' },
      historia: {
        es: 'El Santuario de Las Lajas, cerca de Ipiales, parece suspendido sobre el cañón del río Guáitara. Su templo neogótico de piedra gris y blanca se construyó entre 1916 y 1949 en el lugar donde, según la tradición, apareció la imagen de la Virgen sobre una laja de roca.',
        en: 'Las Lajas Sanctuary, near Ipiales, seems to hang above the Guáitara River canyon. Its neo-Gothic church of grey and white stone was built between 1916 and 1949 on the spot where, according to tradition, an image of the Virgin appeared on a slab of rock.',
        pt: 'O Santuário de Las Lajas, perto de Ipiales, parece suspenso sobre o cânion do rio Guáitara. Seu templo neogótico de pedra cinza e branca foi construído entre 1916 e 1949 no lugar onde, segundo a tradição, a imagem da Virgem apareceu sobre uma laje de rocha.',
        fr: 'Le sanctuaire de Las Lajas, près d\'Ipiales, semble suspendu au-dessus du canyon du Guáitara. Son église néogothique en pierre grise et blanche a été bâtie entre 1916 et 1949 à l\'endroit où, selon la tradition, l\'image de la Vierge apparut sur une dalle de roche.',
        de: 'Das Heiligtum Las Lajas bei Ipiales scheint über der Schlucht des Río Guáitara zu schweben. Die neugotische Kirche aus grauem und weißem Stein entstand zwischen 1916 und 1949 dort, wo der Überlieferung nach ein Bild der Jungfrau Maria auf einer Felsplatte erschien.'
      }
    },
    {
      ref: '03', tipo: 'doble', nombre: 'GALERAS', icono: 'volcan',
      coordenadas: { lat: '01°13\'17" N', lng: '77°21\'33" O', latDec: 1.22139, lngDec: -77.35917 },
      lugar: { es: 'Volcán Galeras', en: 'Galeras Volcano', pt: 'Vulcão Galeras', fr: 'Volcan Galeras', de: 'Vulkan Galeras' },
      historia: {
        es: 'El Galeras, de unos 4.270 metros, vigila Pasto desde el occidente y es uno de los volcanes más activos de Colombia. Sus laderas forman parte del Santuario de Fauna y Flora Galeras, refugio de páramo y bosque andino.',
        en: 'Galeras, at about 4,270 metres, watches over Pasto from the west and is one of Colombia\'s most active volcanoes. Its slopes belong to the Galeras Fauna and Flora Sanctuary, a refuge of páramo and Andean forest.',
        pt: 'O Galeras, com cerca de 4.270 metros, vigia Pasto a oeste e é um dos vulcões mais ativos da Colômbia. Suas encostas fazem parte do Santuário de Fauna e Flora Galeras, refúgio de páramo e floresta andina.',
        fr: 'Le Galeras, haut d\'environ 4 270 mètres, veille sur Pasto depuis l\'ouest et compte parmi les volcans les plus actifs de Colombie. Ses pentes font partie du sanctuaire de faune et de flore Galeras, refuge de páramo et de forêt andine.',
        de: 'Der rund 4.270 Meter hohe Galeras wacht im Westen über Pasto und zählt zu den aktivsten Vulkanen Kolumbiens. Seine Hänge gehören zum Fauna- und Flora-Schutzgebiet Galeras, einem Rückzugsort aus Páramo und Andenwald.'
      }
    },
    {
      ref: '04', tipo: 'doble', nombre: 'CUMBAL', icono: 'volcan',
      coordenadas: { lat: '00°57\'22" N', lng: '77°53\'06" O', latDec: 0.95611, lngDec: -77.88500 },
      lugar: { es: 'Volcán Cumbal', en: 'Cumbal Volcano', pt: 'Vulcão Cumbal', fr: 'Volcan Cumbal', de: 'Vulkan Cumbal' },
      historia: {
        es: 'Con cerca de 4.760 metros, el Cumbal es la cumbre más alta de Nariño. A sus pies, la laguna de La Bolsa y el resguardo indígena de Cumbal guardan la memoria del pueblo de los Pastos.',
        en: 'At nearly 4,760 metres, Cumbal is the highest peak in Nariño. At its foot, La Bolsa lake and the Cumbal indigenous reserve keep alive the memory of the Pastos people.',
        pt: 'Com quase 4.760 metros, o Cumbal é o pico mais alto de Nariño. Ao seu pé, a lagoa de La Bolsa e a reserva indígena de Cumbal guardam a memória do povo dos Pastos.',
        fr: 'Culminant à près de 4 760 mètres, le Cumbal est le plus haut sommet du Nariño. À son pied, la lagune de La Bolsa et la réserve indigène de Cumbal gardent la mémoire du peuple des Pastos.',
        de: 'Mit fast 4.760 Metern ist der Cumbal der höchste Gipfel Nariños. An seinem Fuß bewahren die Lagune La Bolsa und das indigene Reservat Cumbal die Erinnerung an das Volk der Pastos.'
      }
    },
    {
      ref: '05', tipo: 'doble', nombre: 'CHILES', icono: 'volcan',
      coordenadas: { lat: '00°48\'59" N', lng: '77°56\'18" O', latDec: 0.81639, lngDec: -77.93833 },
      lugar: { es: 'Volcán Chiles', en: 'Chiles Volcano', pt: 'Vulcão Chiles', fr: 'Volcan Chiles', de: 'Vulkan Chiles' },
      historia: {
        es: 'El volcán Chiles, de unos 4.700 metros, marca la frontera entre Colombia y Ecuador. Entre sus páramos de frailejones brotan aguas termales que los viajeros visitan desde hace generaciones.',
        en: 'Chiles volcano, about 4,700 metres high, marks the border between Colombia and Ecuador. Among its páramos of frailejones rise hot springs that travellers have visited for generations.',
        pt: 'O vulcão Chiles, com cerca de 4.700 metros, marca a fronteira entre a Colômbia e o Equador. Entre seus páramos de frailejones brotam águas termais visitadas por viajantes há gerações.',
        fr: 'Le volcan Chiles, d\'environ 4 700 mètres, marque la frontière entre la Colombie et l\'Équateur. Dans ses páramos de frailejones jaillissent des sources chaudes que les voyageurs fréquentent depuis des générations.',
        de: 'Der etwa 4.700 Meter hohe Vulkan Chiles markiert die Grenze zwischen Kolumbien und Ecuador. In seinen Páramos voller Frailejones sprudeln heiße Quellen, die Reisende seit Generationen besuchen.'
      }
    },
    {
      ref: '06', tipo: 'doble', nombre: 'AZUFRAL', icono: 'volcan',
      coordenadas: { lat: '01°05\'24" N', lng: '77°43\'19" O', latDec: 1.09000, lngDec: -77.72194 },
      lugar: { es: 'Volcán Azufral', en: 'Azufral Volcano', pt: 'Vulcão Azufral', fr: 'Volcan Azufral', de: 'Vulkan Azufral' },
      historia: {
        es: 'El Azufral, cerca de Túquerres, debe su nombre a los depósitos de azufre de su cráter. Dentro de él descansa la Laguna Verde, uno de los paisajes más fotografiados del sur de Colombia.',
        en: 'Azufral, near Túquerres, owes its name to the sulphur deposits in its crater. Inside it lies Laguna Verde, one of the most photographed landscapes in southern Colombia.',
        pt: 'O Azufral, perto de Túquerres, deve seu nome aos depósitos de enxofre de sua cratera. Dentro dela repousa a Laguna Verde, uma das paisagens mais fotografadas do sul da Colômbia.',
        fr: 'L\'Azufral, près de Túquerres, doit son nom aux dépôts de soufre de son cratère. Il abrite la Laguna Verde, l\'un des paysages les plus photographiés du sud de la Colombie.',
        de: 'Der Azufral bei Túquerres verdankt seinen Namen den Schwefelablagerungen in seinem Krater. Darin ruht die Laguna Verde, eine der meistfotografierten Landschaften im Süden Kolumbiens.'
      }
    },
    {
      ref: '07', tipo: 'sencilla', nombre: 'LA COROTA', icono: 'isla',
      coordenadas: { lat: '01°07\'56" N', lng: '77°09\'11" O', latDec: 1.13222, lngDec: -77.15306 },
      lugar: { es: 'Isla de La Corota', en: 'La Corota Island', pt: 'Ilha de La Corota', fr: 'Île de La Corota', de: 'Insel La Corota' },
      historia: {
        es: 'En medio de La Cocha flota la isla de La Corota, protegida como Santuario de Flora. Con unas 16 hectáreas de bosque andino, es una de las áreas más pequeñas de los Parques Nacionales de Colombia.',
        en: 'In the middle of La Cocha floats La Corota island, protected as a Flora Sanctuary. With about 16 hectares of Andean forest, it is one of the smallest areas in Colombia\'s National Parks system.',
        pt: 'No meio de La Cocha flutua a ilha de La Corota, protegida como Santuário de Flora. Com cerca de 16 hectares de floresta andina, é uma das menores áreas dos Parques Nacionais da Colômbia.',
        fr: 'Au milieu de La Cocha flotte l\'île de La Corota, protégée comme sanctuaire de flore. Avec environ 16 hectares de forêt andine, c\'est l\'une des plus petites aires des parcs nationaux de Colombie.',
        de: 'Mitten in La Cocha liegt die Insel La Corota, geschützt als Pflanzenschutzgebiet. Mit rund 16 Hektar Andenwald ist sie eines der kleinsten Gebiete der kolumbianischen Nationalparks.'
      }
    },
    {
      ref: '08', tipo: 'sencilla', nombre: 'SANDONÁ', icono: 'sombrero',
      coordenadas: { lat: '01°17\'05" N', lng: '77°28\'16" O', latDec: 1.28472, lngDec: -77.47111 },
      lugar: { es: 'Municipio de tradición artesanal', en: 'Town of craft tradition', pt: 'Município de tradição artesanal', fr: 'Village de tradition artisanale', de: 'Ort mit Handwerkstradition' },
      historia: {
        es: 'Sandoná, en las faldas del Galeras, es tierra de tejedoras de paja toquilla que convierten la fibra en sombreros finos. Su basílica de piedra, levantada por la propia comunidad, domina la plaza del pueblo.',
        en: 'Sandoná, on the slopes of Galeras, is a land of weavers who turn toquilla straw into fine hats. Its stone basilica, built by the community itself, presides over the town square.',
        pt: 'Sandoná, nas encostas do Galeras, é terra de tecelãs de palha toquilla que transformam a fibra em chapéus finos. Sua basílica de pedra, erguida pela própria comunidade, domina a praça da cidade.',
        fr: 'Sandoná, sur les flancs du Galeras, est une terre de tisserandes qui transforment la paille toquilla en chapeaux fins. Sa basilique de pierre, élevée par la communauté elle-même, domine la place du village.',
        de: 'Sandoná an den Hängen des Galeras ist das Land der Weberinnen, die Toquilla-Stroh zu feinen Hüten flechten. Die steinerne Basilika, von der Gemeinde selbst errichtet, prägt den Dorfplatz.'
      }
    },
    {
      ref: '09', tipo: 'sencilla', nombre: 'TUMACO', icono: 'agua',
      coordenadas: { lat: '01°47\'28" N', lng: '78°47\'34" O', latDec: 1.79111, lngDec: -78.79278 },
      lugar: { es: 'Costa pacífica nariñense', en: 'Nariño\'s Pacific coast', pt: 'Costa do Pacífico de Nariño', fr: 'Côte pacifique du Nariño', de: 'Pazifikküste Nariños' },
      historia: {
        es: 'San Andrés de Tumaco es el puerto de Nariño sobre el océano Pacífico. Sus playas y manglares acompañan una cultura afrocolombiana viva, con la música de marimba y los cantos tradicionales del Pacífico Sur, reconocidos por la UNESCO.',
        en: 'San Andrés de Tumaco is Nariño\'s port on the Pacific Ocean. Its beaches and mangroves are home to a vibrant Afro-Colombian culture, with the marimba music and traditional chants of the South Pacific recognised by UNESCO.',
        pt: 'San Andrés de Tumaco é o porto de Nariño no oceano Pacífico. Suas praias e manguezais acompanham uma cultura afro-colombiana viva, com a música de marimba e os cantos tradicionais do Pacífico Sul, reconhecidos pela UNESCO.',
        fr: 'San Andrés de Tumaco est le port du Nariño sur l\'océan Pacifique. Ses plages et ses mangroves accueillent une culture afro-colombienne vivante, avec la musique de marimba et les chants traditionnels du Pacifique Sud, reconnus par l\'UNESCO.',
        de: 'San Andrés de Tumaco ist Nariños Hafen am Pazifik. Strände und Mangroven begleiten eine lebendige afrokolumbianische Kultur mit Marimba-Musik und traditionellen Gesängen des Südpazifiks, die von der UNESCO anerkannt sind.'
      }
    },
    {
      ref: '10', tipo: 'sencilla', nombre: 'PASTO', icono: 'ciudad',
      coordenadas: { lat: '01°12\'52" N', lng: '77°16\'42" O', latDec: 1.21444, lngDec: -77.27833 },
      lugar: { es: 'Capital de Nariño', en: 'Capital of Nariño', pt: 'Capital de Nariño', fr: 'Capitale du Nariño', de: 'Hauptstadt Nariños' },
      historia: {
        es: 'San Juan de Pasto, capital de Nariño, se extiende en el valle de Atriz a los pies del Galeras. Cada enero celebra el Carnaval de Negros y Blancos, Patrimonio Cultural Inmaterial de la Humanidad, y conserva el antiguo oficio del barniz de Pasto.',
        en: 'San Juan de Pasto, capital of Nariño, spreads across the Atriz valley at the foot of Galeras. Every January it celebrates the Blacks and Whites Carnival, Intangible Cultural Heritage of Humanity, and keeps alive the ancient craft of Pasto varnish.',
        pt: 'San Juan de Pasto, capital de Nariño, estende-se pelo vale de Atriz, aos pés do Galeras. Todo janeiro celebra o Carnaval de Negros e Brancos, Patrimônio Cultural Imaterial da Humanidade, e preserva o antigo ofício do verniz de Pasto.',
        fr: 'San Juan de Pasto, capitale du Nariño, s\'étend dans la vallée d\'Atriz au pied du Galeras. Chaque janvier, elle célèbre le Carnaval des Noirs et des Blancs, patrimoine culturel immatériel de l\'humanité, et perpétue l\'art ancien du vernis de Pasto.',
        de: 'San Juan de Pasto, die Hauptstadt Nariños, erstreckt sich im Atriz-Tal am Fuß des Galeras. Jeden Januar feiert sie den Karneval der Schwarzen und Weißen, immaterielles Kulturerbe der Menschheit, und pflegt das alte Handwerk des Pasto-Lacks.'
      }
    },
    {
      ref: '11', tipo: 'sencilla', nombre: 'IPIALES', icono: 'ciudad',
      coordenadas: { lat: '00°49\'30" N', lng: '77°38\'23" O', latDec: 0.82500, lngDec: -77.63972 },
      lugar: { es: 'Ciudad fronteriza', en: 'Border city', pt: 'Cidade fronteiriça', fr: 'Ville frontalière', de: 'Grenzstadt' },
      historia: {
        es: 'Ipiales, a casi 2.900 metros de altura, es la puerta de Colombia hacia Ecuador por el puente de Rumichaca. Conocida como «la ciudad de las nubes verdes», es el punto de partida hacia el Santuario de Las Lajas.',
        en: 'Ipiales, at almost 2,900 metres, is Colombia\'s gateway to Ecuador across the Rumichaca bridge. Known as "the city of green clouds", it is the starting point for the Las Lajas Sanctuary.',
        pt: 'Ipiales, a quase 2.900 metros de altitude, é a porta da Colômbia para o Equador pela ponte de Rumichaca. Conhecida como «a cidade das nuvens verdes», é o ponto de partida para o Santuário de Las Lajas.',
        fr: 'Ipiales, à près de 2 900 mètres d\'altitude, est la porte de la Colombie vers l\'Équateur par le pont de Rumichaca. Surnommée « la ville des nuages verts », elle est le point de départ vers le sanctuaire de Las Lajas.',
        de: 'Ipiales auf fast 2.900 Metern ist über die Rumichaca-Brücke Kolumbiens Tor nach Ecuador. Bekannt als „Stadt der grünen Wolken“, ist sie der Ausgangspunkt zum Heiligtum Las Lajas.'
      }
    },
    {
      ref: '12', tipo: 'sencilla', nombre: 'TÚQUERRES', icono: 'volcan',
      coordenadas: { lat: '01°05\'14" N', lng: '77°37\'08" O', latDec: 1.08722, lngDec: -77.61889 },
      lugar: { es: 'Sabana de Túquerres', en: 'Túquerres plateau', pt: 'Planalto de Túquerres', fr: 'Plateau de Túquerres', de: 'Hochebene von Túquerres' },
      historia: {
        es: 'Túquerres, a más de 3.000 metros de altura, es una de las ciudades más altas de Colombia. Su sabana, un mosaico de cultivos, es el punto de partida para subir al volcán Azufral.',
        en: 'Túquerres, at over 3,000 metres, is one of the highest cities in Colombia. Its plateau, a patchwork of fields, is the starting point for the climb to Azufral volcano.',
        pt: 'Túquerres, a mais de 3.000 metros de altitude, é uma das cidades mais altas da Colômbia. Seu planalto, um mosaico de plantações, é o ponto de partida para subir ao vulcão Azufral.',
        fr: 'Túquerres, à plus de 3 000 mètres d\'altitude, est l\'une des villes les plus hautes de Colombie. Son plateau, mosaïque de cultures, est le point de départ de l\'ascension du volcan Azufral.',
        de: 'Túquerres liegt auf über 3.000 Metern und ist eine der höchstgelegenen Städte Kolumbiens. Ihre Hochebene, ein Mosaik aus Feldern, ist Ausgangspunkt für den Aufstieg zum Vulkan Azufral.'
      }
    },
    {
      ref: '13', tipo: 'sencilla', nombre: 'LAGUNA VERDE', icono: 'agua',
      coordenadas: { lat: '01°05\'20" N', lng: '77°43\'28" O', latDec: 1.08889, lngDec: -77.72444 },
      lugar: { es: 'Laguna del volcán Azufral', en: 'Crater lake of Azufral volcano', pt: 'Lagoa do vulcão Azufral', fr: 'Lagune du volcan Azufral', de: 'Kratersee des Vulkans Azufral' },
      historia: {
        es: 'La Laguna Verde ocupa el cráter del volcán Azufral, a unos 3.900 metros de altura. Los minerales de sus aguas le dan un color esmeralda que cambia con la luz y las nubes.',
        en: 'Laguna Verde fills the crater of Azufral volcano, at about 3,900 metres. The minerals in its water give it an emerald colour that shifts with the light and the clouds.',
        pt: 'A Laguna Verde ocupa a cratera do vulcão Azufral, a cerca de 3.900 metros de altitude. Os minerais de suas águas lhe dão uma cor esmeralda que muda com a luz e as nuvens.',
        fr: 'La Laguna Verde occupe le cratère du volcan Azufral, à environ 3 900 mètres. Les minéraux de ses eaux lui donnent une couleur émeraude qui change avec la lumière et les nuages.',
        de: 'Die Laguna Verde füllt den Krater des Vulkans Azufral auf rund 3.900 Metern. Die Mineralien im Wasser verleihen ihr eine smaragdgrüne Farbe, die sich mit Licht und Wolken wandelt.'
      }
    },
    {
      ref: '14', tipo: 'sencilla', nombre: 'JUANAMBÚ', icono: 'canon',
      coordenadas: { lat: '01°26\'32" N', lng: '77°08\'26" O', latDec: 1.44222, lngDec: -77.14056 },
      lugar: { es: 'Cañón del río Juanambú', en: 'Juanambú River canyon', pt: 'Cânion do rio Juanambú', fr: 'Canyon du Juanambú', de: 'Schlucht des Río Juanambú' },
      historia: {
        es: 'Al norte de Pasto, el río Juanambú abre un cañón profundo de paredes secas y vegetación de clima cálido. En 1814 fue escenario de la Batalla de Juanambú, durante la Campaña del Sur de Antonio Nariño.',
        en: 'North of Pasto, the Juanambú River carves a deep canyon of dry walls and warm-climate vegetation. In 1814 it was the scene of the Battle of Juanambú, during Antonio Nariño\'s Southern Campaign.',
        pt: 'Ao norte de Pasto, o rio Juanambú abre um cânion profundo de paredes secas e vegetação de clima quente. Em 1814 foi palco da Batalha de Juanambú, durante a Campanha do Sul de Antonio Nariño.',
        fr: 'Au nord de Pasto, le Juanambú creuse un canyon profond aux parois sèches et à la végétation de climat chaud. En 1814, il fut le théâtre de la bataille du Juanambú, pendant la campagne du Sud d\'Antonio Nariño.',
        de: 'Nördlich von Pasto gräbt der Río Juanambú eine tiefe Schlucht mit trockenen Wänden und Vegetation warmer Lagen. 1814 war sie Schauplatz der Schlacht von Juanambú während des Südfeldzugs von Antonio Nariño.'
      }
    },
    {
      ref: '15', tipo: 'sencilla', nombre: 'GUÁITARA', icono: 'canon',
      coordenadas: { lat: '00°48\'20" N', lng: '77°35\'10" O', latDec: 0.80556, lngDec: -77.58611 },
      lugar: { es: 'Cañón del río Guáitara', en: 'Guáitara River canyon', pt: 'Cânion do rio Guáitara', fr: 'Canyon du Guáitara', de: 'Schlucht des Río Guáitara' },
      historia: {
        es: 'El Guáitara, que en la frontera con Ecuador se llama río Carchi, talla uno de los cañones más impresionantes de Nariño. Sobre sus paredes de roca se levanta el Santuario de Las Lajas.',
        en: 'The Guáitara, known as the Carchi River along the border with Ecuador, carves one of the most striking canyons in Nariño. The Las Lajas Sanctuary rises from its rock walls.',
        pt: 'O Guáitara, que na fronteira com o Equador se chama rio Carchi, esculpe um dos cânions mais impressionantes de Nariño. Sobre suas paredes de rocha ergue-se o Santuário de Las Lajas.',
        fr: 'Le Guáitara, appelé río Carchi à la frontière avec l\'Équateur, creuse l\'un des canyons les plus saisissants du Nariño. Le sanctuaire de Las Lajas s\'élève sur ses parois rocheuses.',
        de: 'Der Guáitara, der an der Grenze zu Ecuador Río Carchi heißt, formt eine der eindrucksvollsten Schluchten Nariños. Auf seinen Felswänden erhebt sich das Heiligtum Las Lajas.'
      }
    },
    {
      ref: '16', tipo: 'sencilla', nombre: 'CHACHAGÜÍ', icono: 'volcan',
      coordenadas: { lat: '01°21\'38" N', lng: '77°17\'00" O', latDec: 1.36056, lngDec: -77.28333 },
      lugar: { es: 'Municipio y paisajes', en: 'Town and landscapes', pt: 'Município e paisagens', fr: 'Village et paysages', de: 'Ort und Landschaften' },
      historia: {
        es: 'Chachagüí, al norte de Pasto, ofrece clima templado, fincas y paisajes de montaña. Allí funciona el aeropuerto Antonio Nariño, la puerta aérea de la capital.',
        en: 'Chachagüí, north of Pasto, offers a mild climate, country estates and mountain scenery. It is home to Antonio Nariño Airport, the capital\'s air gateway.',
        pt: 'Chachagüí, ao norte de Pasto, oferece clima ameno, sítios e paisagens de montanha. Ali funciona o aeroporto Antonio Nariño, a porta aérea da capital.',
        fr: 'Chachagüí, au nord de Pasto, offre un climat doux, des fermes et des paysages de montagne. On y trouve l\'aéroport Antonio Nariño, porte aérienne de la capitale.',
        de: 'Chachagüí nördlich von Pasto bietet mildes Klima, Landgüter und Berglandschaften. Hier liegt der Flughafen Antonio Nariño, das Tor der Hauptstadt zur Welt.'
      }
    }
  ];

  habitaciones.forEach(function (h) {
    var b = BASE[h.tipo];
    h.precio = h.precio || b.precio;
    h.capacidad = h.capacidad || b.capacidad;
    h.camas = h.camas || b.camas;
    h.tamano = h.tamano || b.tamano;
    h.comodidades = h.comodidades || { lista: COMODIDADES[h.tipo], demo: true };
    h.imagenes = h.imagenes || b.imagenes;
  });

  window.JD.habitaciones = habitaciones;
})();
;
/* assets/js/data/restaurante.js */
/*
 * RESTAURANTE (piso 3)
 * ---------------------------------------------------------------
 * Horarios y carta. Todo es de DEMO (`demo: true`) hasta recibir la carta real.
 * Los nombres de los platos son nombres propios y no se traducen;
 * la descripción sí (es, en, pt, fr, de).
 * secciones[].clave se traduce en i18n (restaurante.carta.secciones.*).
 */
window.JD = window.JD || {};

window.JD.restaurante = {
  horarios: {
    demo: true,
    lista: [
      { clave: 'desayuno', desde: '06:30', hasta: '10:00' },
      { clave: 'almuerzo', desde: '12:00', hasta: '15:00' },
      { clave: 'cena', desde: '18:30', hasta: '22:00' }
    ]
  },

  carta: {
    demo: true,
    secciones: [
      {
        clave: 'entradas',
        platos: [
          {
            nombre: 'Empanadas de añejo', precio: 16000,
            descripcion: {
              es: 'Masa de maíz fermentado, rellena de guiso de cerdo y arroz, con ají de maní.',
              en: 'Fermented corn dough filled with pork and rice stew, served with peanut ají.',
              pt: 'Massa de milho fermentado, recheada com guisado de porco e arroz, com molho de amendoim.',
              fr: 'Pâte de maïs fermenté farcie d\'un ragoût de porc et de riz, sauce piquante aux cacahuètes.',
              de: 'Teig aus fermentiertem Mais, gefüllt mit Schweinefleisch und Reis, dazu Erdnuss-Ají.'
            }
          },
          {
            nombre: 'Choclo con quesillo', precio: 14000,
            descripcion: {
              es: 'Mazorca tierna de la sabana con quesillo campesino y mantequilla de hierbas.',
              en: 'Tender corn on the cob with fresh farm cheese and herb butter.',
              pt: 'Espiga de milho macia com queijo fresco do campo e manteiga de ervas.',
              fr: 'Épi de maïs tendre, fromage frais fermier et beurre aux herbes.',
              de: 'Zarter Maiskolben mit frischem Bauernkäse und Kräuterbutter.'
            }
          }
        ]
      },
      {
        clave: 'fuertes',
        platos: [
          {
            nombre: 'Cuy asado', precio: 68000,
            descripcion: {
              es: 'Preparación tradicional de Nariño, asado al carbón, con papa, mote y ají de maní.',
              en: 'Nariño\'s traditional guinea pig, charcoal-roasted, with potatoes, hominy and peanut ají.',
              pt: 'Preparo tradicional de Nariño, assado no carvão, com batata, mote e molho de amendoim.',
              fr: 'Cochon d\'Inde, préparation traditionnelle du Nariño, rôti au charbon, pommes de terre, mote et sauce aux cacahuètes.',
              de: 'Traditionelles Meerschweinchen aus Nariño, über Holzkohle gegrillt, mit Kartoffeln, Mote und Erdnuss-Ají.'
            }
          },
          {
            nombre: 'Frito pastuso', precio: 38000,
            descripcion: {
              es: 'Cerdo frito en su punto, papa amarilla, mote, maíz tostado y ají de maní.',
              en: 'Crispy fried pork, yellow potatoes, hominy, toasted corn and peanut ají.',
              pt: 'Porco frito no ponto, batata amarela, mote, milho tostado e molho de amendoim.',
              fr: 'Porc frit croustillant, pommes de terre jaunes, mote, maïs grillé et sauce aux cacahuètes.',
              de: 'Knusprig gebratenes Schweinefleisch, gelbe Kartoffeln, Mote, gerösteter Mais und Erdnuss-Ají.'
            }
          },
          {
            nombre: 'Trucha de La Cocha', precio: 42000,
            descripcion: {
              es: 'Trucha arcoíris a la plancha con hierbas de huerta y papas criollas.',
              en: 'Grilled rainbow trout with garden herbs and baby yellow potatoes.',
              pt: 'Truta arco-íris grelhada com ervas da horta e batatas crioulas.',
              fr: 'Truite arc-en-ciel à la plancha, herbes du potager et pommes de terre créoles.',
              de: 'Gegrillte Regenbogenforelle mit Gartenkräutern und kleinen gelben Kartoffeln.'
            }
          }
        ]
      },
      {
        clave: 'postres',
        platos: [
          {
            nombre: 'Helado de paila', precio: 12000,
            descripcion: {
              es: 'Helado de fruta batido a mano en paila de cobre sobre hielo, como en Pasto.',
              en: 'Fruit ice cream hand-churned in a copper pan over ice, the Pasto way.',
              pt: 'Sorvete de fruta batido à mão em tacho de cobre sobre gelo, como em Pasto.',
              fr: 'Glace aux fruits battue à la main dans une bassine en cuivre sur la glace, comme à Pasto.',
              de: 'Fruchteis, von Hand in einer Kupferpfanne auf Eis geschlagen, wie in Pasto.'
            }
          },
          {
            nombre: 'Quimbolito', precio: 9000,
            descripcion: {
              es: 'Bizcocho de maíz al vapor envuelto en hoja de achira, con pasas.',
              en: 'Steamed corn cake wrapped in achira leaf, with raisins.',
              pt: 'Bolo de milho cozido no vapor, envolto em folha de achira, com passas.',
              fr: 'Gâteau de maïs cuit à la vapeur dans une feuille d\'achira, aux raisins secs.',
              de: 'Gedämpfter Maiskuchen im Achira-Blatt, mit Rosinen.'
            }
          }
        ]
      },
      {
        clave: 'bebidas',
        platos: [
          {
            nombre: 'Hervido', precio: 14000,
            descripcion: {
              es: 'Bebida caliente de fruta (lulo, maracuyá o mora); con o sin aguardiente.',
              en: 'Hot fruit drink (lulo, passion fruit or blackberry), with or without aguardiente.',
              pt: 'Bebida quente de fruta (lulo, maracujá ou amora), com ou sem aguardente.',
              fr: 'Boisson chaude aux fruits (lulo, maracuja ou mûre), avec ou sans aguardiente.',
              de: 'Heißes Fruchtgetränk (Lulo, Maracuja oder Brombeere), mit oder ohne Aguardiente.'
            }
          },
          {
            nombre: 'Café de Nariño', precio: 8000,
            descripcion: {
              es: 'Café de altura de origen nariñense, en método filtrado.',
              en: 'High-altitude single-origin Nariño coffee, filter-brewed.',
              pt: 'Café de altitude de origem nariñense, em método filtrado.',
              fr: 'Café d\'altitude du Nariño, préparé en filtre.',
              de: 'Hochlandkaffee aus Nariño, als Filterkaffee zubereitet.'
            }
          }
        ]
      }
    ]
  }
};
;
/* assets/js/data/faq.js */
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
;
/* assets/js/data/imagenes.js */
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
;
/* assets/js/core/utils.js */
/* Utilidades compartidas: DOM, plantillas, imágenes, precios e íconos. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  var locks = {};
  var lockedY = 0;

  var u = {
    $: function (sel, root) { return (root || document).querySelector(sel); },
    $$: function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); },

    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); },

    /* "Hola {nombre}" + { nombre: 'Ana' } */
    fmt: function (tpl, vars) {
      return String(tpl).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
    },

    /* Texto sin tildes y en minúsculas (para búsquedas). */
    normalize: function (s) {
      return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    },

    reducedMotion: function () {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    storage: {
      get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* modo privado */ } }
    },
    session: {
      get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* modo privado */ } }
    },

    /* Precio en COP con el formato del idioma activo. */
    precio: function (valor) {
      try {
        return new Intl.NumberFormat(JD.i18n.locale(), { style: 'currency', currency: (JD.hotel && JD.hotel.moneda) || 'COP', maximumFractionDigits: 0 }).format(valor);
      } catch (e) { return '$' + valor; }
    },

    /* <img> responsive desde el manifiesto (assets/js/data/imagenes.js). */
    img: function (grupo, clave, opts) {
      opts = opts || {};
      var data = JD.imagenes[grupo] && JD.imagenes[grupo][clave];
      if (!data) return u.placeholder(opts.label);
      var srcset = data.fuentes.map(function (f) { return f[0] + ' ' + f[1] + 'w'; }).join(', ');
      var src = data.fuentes[data.fuentes.length - 1][0];
      var alt = opts.alt != null ? opts.alt : JD.i18n.t('alt.' + data.alt);
      var sizes = opts.cover ? u.coverSizes(data) : (opts.sizes || '100vw');
      var img = '<img src="' + src + '" srcset="' + srcset + '" sizes="' + sizes + '"' +
        ' width="' + data.ancho + '" height="' + data.alto + '" alt="' + u.esc(alt) + '"' +
        (opts.priority ? ' fetchpriority="high"' : ' loading="lazy" fetchpriority="low"') + ' decoding="async"' +
        (opts.className ? ' class="' + opts.className + '"' : '') + '>';
      /* A pantalla completa en celular vertical: recorte vertical mucho más liviano */
      if (opts.cover && data.movil) {
        return '<picture><source media="' + u.MOBILE_MQ + '" srcset="' + data.movil[0] + '" width="' + data.movil[1] + '" height="' + data.movil[2] + '">' + img + '</picture>';
      }
      return img;
    },

    MOBILE_MQ: '(max-aspect-ratio: 3/5)',

    /* Bloqueo de scroll del fondo (menú móvil y diálogos). Fija el body y restaura la posición:
       funciona también en iOS, donde overflow:hidden no basta. Varios bloqueos se acumulan por clave. */
    lockScroll: function (key, on) {
      var had = Object.keys(locks).length > 0;
      if (on) locks[key] = true; else delete locks[key];
      var has = Object.keys(locks).length > 0;
      if (has === had) return;
      var html = document.documentElement, body = document.body;
      if (has) {
        lockedY = window.scrollY;
        body.style.top = -lockedY + 'px';
        html.classList.add('is-scroll-locked');
      } else {
        html.style.scrollBehavior = 'auto';
        html.classList.remove('is-scroll-locked');
        body.style.top = '';
        window.scrollTo(0, lockedY);
        html.style.scrollBehavior = '';
      }
    },
    isScrollLocked: function () { return Object.keys(locks).length > 0; },

    /* Abre un <dialog> modal bloqueando el fondo; al cerrarse lo desbloquea. */
    showDialog: function (d) {
      if (!d.__lockBound) {
        d.__lockBound = true;
        d.addEventListener('close', function () { u.lockScroll('dialog-' + d.id, false); });
      }
      if (!d.open) { d.showModal(); u.lockScroll('dialog-' + d.id, true); }
    },

    /* Ejecuta fn una sola vez cuando el elemento se acerca a la pantalla
       (evita forzar el layout de secciones que content-visibility está saltando). */
    onVisible: function (el, fn, margin) {
      if (!el) return;
      if (!('IntersectionObserver' in window)) { fn(); return; }
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
      }, { rootMargin: margin || '300px 0px' });
      io.observe(el);
    },

    /* sizes para imágenes a pantalla completa con object-fit: cover:
       en pantallas más "altas" que la foto, el ancho necesario depende de la altura. */
    coverSizes: function (data) {
      return '(max-aspect-ratio: ' + data.ancho + '/' + data.alto + ') ' + Math.ceil(data.ancho / data.alto * 100) + 'vh, 100vw';
    },

    /* Placeholder elegante cuando falta una foto. */
    placeholder: function (label) {
      return '<div class="photo-placeholder" role="img" aria-label="' + u.esc(JD.i18n.t('comun.fotoProximamente')) + '">' +
        '<span>' + u.esc(label || '') + '</span><small>' + u.esc(JD.i18n.t('comun.fotoProximamente')) + '</small></div>';
    },

    whatsapp: function (texto) {
      var n = JD.hotel.contacto.whatsapp;
      return 'https://wa.me/' + n + (texto ? '?text=' + encodeURIComponent(texto) : '');
    },

    tel: function (t) { return 'tel:' + String(t).replace(/[^\d+]/g, ''); },

    /* Botón "Reservar": enlace real a WhatsApp (funciona sin JS); con JS abre el panel de reserva. */
    bookingLink: function (cls, label, ref) {
      return '<a class="' + cls + '" href="' + u.whatsapp(JD.i18n.t('reserva.mensaje', { llegada: '', salida: '', huespedes: '', habitacion: ref || '' }).split('\n')[0]) + '"' +
        ' data-booking' + (ref ? ' data-room="' + ref + '"' : '') + ' target="_blank" rel="noopener">' + u.esc(label) + '</a>';
    },

    /* Íconos de interfaz (trazo fino, heredan currentColor). */
    icon: function (name) {
      var p = ICONS[name] || '';
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + p + '</svg>';
    },

    /* Monograma JD con los trazos del logo. */
    monogram: function (cls) {
      var L = JD.logoPaths;
      return '<svg class="' + (cls || '') + '" viewBox="' + L.monoViewBox + '" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + L.j + '"/><path d="' + L.d + '"/></svg>';
    },

    /* Logo completo (monograma + filetes + HOTEL BOUTIQUE). */
    logo: function (cls, label) {
      var L = JD.logoPaths;
      var rule = function (y) {
        return '<path d="M289 ' + y + 'H543M571 ' + y + 'H825" stroke="currentColor" stroke-width="3" fill="none"/>' +
          '<path d="M557 ' + (y - 11) + 'c3 4 6 7 11 11c-5 4-8 7-11 11c-3-4-6-7-11-11c5-4 8-7 11-11z"/>';
      };
      return '<svg class="' + (cls || '') + '" viewBox="' + L.viewBox + '" fill="currentColor" role="img" aria-label="' + u.esc(label || 'JD Hotel Boutique') + '">' +
        '<path d="' + L.j + '"/><path d="' + L.d + '"/>' + rule(L.rules[0]) + '<path d="' + L.text + '"/>' + rule(L.rules[1]) + '</svg>';
    }
  };

  var ICONS = {
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    send: '<path d="M4 12l16-8-6 16-3-7z"/><path d="M11 13l9-9"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.8-1-1 .7a4 4 0 0 1-2.2-2.2l.7-1-1-1.8z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.4 4.6 5 5"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    diamond: '<path d="M12 3c2 3 4 5 9 9-5 4-7 6-9 9-2-3-4-5-9-9 5-4 7-6 9-9z" fill="currentColor" stroke="none"/>'
  };

  JD.u = u;
})(window.JD);
;
/* assets/js/core/i18n.js */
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
;
/* assets/js/components/logo-paths.js */
/* Trazos del logo JD (generados a partir de Cormorant Garamond). No editar a mano. */
window.JD = window.JD || {};
window.JD.logoPaths = {"j": "M507 375Q508 375 508 377.5Q508 379.9 507 379.9Q495 379.9 488.9 382.4Q482.8 384.8 480.8 390.9Q478.8 397.1 478.8 408.9V639Q478.8 680.3 459.1 705.1Q439.3 730 401.7 730Q387.3 730 378.7 724.7Q370.1 719.3 370.1 710.4Q370.1 704 374.2 699.2Q378.2 694.5 386.2 694.5Q394.5 694.5 398.8 698.6Q403.1 702.6 405.8 708.1Q408.5 713.5 411.7 717.7Q414.8 721.9 420.6 721.9Q433 721.9 439.4 706.1Q445.9 690.4 445.9 653.9V408.1Q445.9 396.3 443.1 390.3Q440.3 384.4 432.2 382.2Q424 379.9 407.5 379.9Q406.7 379.9 406.7 377.5Q406.7 375 407.5 375Q419.7 375 433.3 375.6Q447 376.2 461.9 376.2Q475.5 376.2 486.8 375.6Q498 375 507 375Z", "d": "M651.2 807.2Q635 807.2 611.1 805.5Q587.1 803.9 567 803.9Q548.6 803.9 531.6 804.5Q514.7 805 501.1 805Q500 805 500 801.7Q500 798.5 501.1 798.5Q519.9 798.5 529.6 795.8Q539.3 793.1 542.5 784.9Q545.7 776.8 545.7 761.1V510Q545.7 494.3 542.5 486.4Q539.3 478.6 530 475.6Q520.6 472.6 501.9 472.6Q500.5 472.6 500.5 469.3Q500.5 466.1 501.9 466.1Q515.4 466.1 532 466.9Q548.6 467.7 567 467.7Q585.5 467.7 606.9 466.4Q628.3 465 643.6 465Q700.9 465 743.5 486.7Q786.2 508.4 809.9 545.8Q833.7 583.2 833.7 629.8Q833.7 670.5 819.3 703.3Q804.9 736.1 779.5 759.2Q754.2 782.2 721.1 794.7Q688 807.2 651.2 807.2ZM645.7 797.7Q686.3 797.7 717.4 779.8Q748.5 761.8 766.4 726.9Q784.3 691.9 784.3 641.8Q784.3 594.8 767.6 556.9Q751 519.1 720.7 496.7Q690.5 474.2 648.7 474.2Q616.3 474.2 602.5 480.6Q588.6 487 588.6 511.1V755.1Q588.6 777 599.5 787.3Q610.3 797.7 645.7 797.7Z", "text": "M216.5 957Q216.5 954.9 216 953.9Q215.6 952.8 214.3 952.4Q213.1 952 210.4 952Q210.2 952 210.2 951.6Q210.2 951.1 210.4 951.1Q212.1 951.1 214.3 951.2Q216.5 951.4 219.3 951.4Q221.6 951.4 223.9 951.2Q226.2 951.1 227.9 951.1Q228.1 951.1 228.1 951.6Q228.1 952 227.9 952Q225.4 952 224.1 952.4Q222.8 952.8 222.4 953.8Q222 954.8 222 956.8V989.3Q222 991.4 222.4 992.4Q222.8 993.5 224.1 993.8Q225.4 994.2 227.9 994.2Q228.1 994.2 228.1 994.6Q228.1 995 227.9 995Q226.2 995 223.9 994.9Q221.6 994.9 219.3 994.9Q216.5 994.9 214.3 994.9Q212.1 995 210.4 995Q210.2 995 210.2 994.6Q210.2 994.2 210.4 994.2Q213.1 994.2 214.3 993.8Q215.6 993.5 216 992.4Q216.5 991.4 216.5 989.3ZM187.9 973V971.4H218.9V973ZM185.3 989.3V956.8Q185.3 954.8 184.9 953.8Q184.4 952.8 183.2 952.4Q181.9 952 179.4 952Q179.3 952 179.3 951.6Q179.3 951.1 179.4 951.1Q181.2 951.1 183.4 951.2Q185.6 951.4 187.9 951.4Q190.7 951.4 192.9 951.2Q195.2 951.1 196.9 951.1Q197.1 951.1 197.1 951.6Q197.1 952 196.9 952Q194.3 952 193 952.4Q191.7 952.8 191.3 953.9Q190.9 954.9 190.9 957V989.3Q190.9 991.4 191.3 992.4Q191.7 993.5 193 993.8Q194.3 994.2 196.9 994.2Q197.1 994.2 197.1 994.6Q197.1 995 196.9 995Q195.1 995 192.9 994.9Q190.7 994.9 187.9 994.9Q185.5 994.9 183.3 994.9Q181.1 995 179.3 995Q179.2 995 179.2 994.6Q179.2 994.2 179.3 994.2Q181.9 994.2 183.2 993.8Q184.4 993.5 184.9 992.4Q185.3 991.4 185.3 989.3ZM267.3 995.8Q262.3 995.8 258.2 994.1Q254.1 992.3 251.1 989.1Q248.2 985.9 246.7 981.8Q245.1 977.7 245.1 973.1Q245.1 967.4 247.3 963.1Q249.5 958.9 253.1 956Q256.8 953.2 261.1 951.8Q265.5 950.4 269.8 950.4Q275 950.4 279.1 952.2Q283.2 954.1 286.1 957.2Q288.9 960.4 290.4 964.4Q292 968.4 292 972.6Q292 977.5 290 981.7Q288 985.9 284.6 989.1Q281.2 992.3 276.8 994.1Q272.3 995.8 267.3 995.8ZM269.8 994.3Q274.2 994.3 277.8 992Q281.4 989.8 283.5 985.3Q285.6 980.9 285.6 974.6Q285.6 968 283.3 963Q281 957.9 276.8 955Q272.6 952.1 266.9 952.1Q259.5 952.1 255.5 957Q251.4 962 251.4 970.6Q251.4 975.6 252.8 979.9Q254.1 984.3 256.5 987.5Q259 990.7 262.3 992.5Q265.7 994.3 269.8 994.3ZM320.6 952.5Q316.2 952.5 313.8 955Q311.3 957.4 310.1 962.7Q310.1 962.9 309.7 962.9Q309.3 962.8 309.3 962.7Q309.5 961.8 309.6 960.1Q309.8 958.4 309.9 956.4Q310.1 954.4 310.2 952.6Q310.3 950.8 310.3 949.6Q310.3 949.2 310.7 949.2Q311.1 949.2 311.1 949.6Q311.1 950.3 311.8 950.6Q312.5 950.9 313.4 951Q314.3 951.1 314.9 951.1Q321 951.4 329.1 951.4Q334 951.4 336.9 951.2Q339.9 951.1 342.6 951.1Q345 951.1 346.3 950.8Q347.6 950.5 348 949.4Q348 949.1 348.4 949.1Q348.8 949.1 348.8 949.4Q348.7 950.5 348.5 952.3Q348.4 954.2 348.3 956.3Q348.2 958.3 348.2 960.1Q348.1 961.8 348.1 962.7Q348.1 962.8 347.7 962.8Q347.3 962.8 347.3 962.7Q346.8 957.2 344.5 954.9Q342.2 952.5 337.7 952.5Q335.2 952.5 334 952.8Q332.7 953.1 332.3 954.1Q331.9 955 331.9 957V989.3Q331.9 991.4 332.4 992.4Q332.9 993.5 334.2 993.8Q335.6 994.2 338.5 994.2Q338.6 994.2 338.6 994.6Q338.6 995 338.5 995Q336.6 995 334.2 994.9Q331.8 994.9 329.1 994.9Q326.4 994.9 324 994.9Q321.7 995 319.7 995Q319.6 995 319.6 994.6Q319.6 994.2 319.7 994.2Q322.5 994.2 323.9 993.8Q325.3 993.5 325.8 992.4Q326.3 991.4 326.3 989.3V956.8Q326.3 954.9 325.9 954Q325.5 953.1 324.2 952.8Q323 952.5 320.6 952.5ZM395.4 995H365.5Q365.4 995 365.4 994.6Q365.4 994.2 365.5 994.2Q368 994.2 369.2 993.8Q370.4 993.5 370.8 992.4Q371.2 991.4 371.2 989.3V956.8Q371.2 954.8 370.8 953.8Q370.4 952.8 369.2 952.4Q368 952 365.5 952Q365.4 952 365.4 951.6Q365.4 951.1 365.5 951.1H394.2Q394.9 951.1 394.9 951.8L395 960.6Q395 960.8 394.7 960.9Q394.3 960.9 394.2 960.7Q393.7 956.8 391.5 954.8Q389.2 952.8 385.6 952.8H382Q379.9 952.8 378.8 953.2Q377.7 953.5 377.2 954.5Q376.8 955.4 376.8 957.1V989Q376.8 990.7 377.2 991.7Q377.6 992.6 378.6 993Q379.7 993.4 381.6 993.4H386.2Q390.2 993.4 392.8 991Q395.4 988.7 396.4 984.3Q396.4 984.1 396.8 984.2Q397.2 984.3 397.2 984.4Q396.9 986.4 396.7 989Q396.5 991.7 396.5 993.9Q396.5 995 395.4 995ZM391.5 978.9Q391.5 975.9 389.8 974.4Q388.1 973 384.3 973H374.1V971.4H384.5Q388.1 971.4 389.8 970.1Q391.4 968.9 391.4 966.3Q391.4 966.1 391.8 966.1Q392.3 966.1 392.3 966.3Q392.3 968.5 392.2 969.7Q392.2 970.9 392.2 972.2Q392.2 973.8 392.3 975.4Q392.4 977 392.4 978.9Q392.4 979 391.9 979Q391.5 979 391.5 978.9ZM425.4 956.9V989Q425.4 990.9 425.8 991.8Q426.2 992.7 427.3 993.1Q428.4 993.4 430.5 993.4H436.5Q441.1 993.4 443.9 990.7Q446.8 988 447.7 983.6Q447.8 983.4 448.1 983.5Q448.5 983.5 448.5 983.7Q448.3 985.8 448.1 988.6Q447.9 991.5 447.9 993.9Q447.9 995 446.8 995H414.2Q414 995 414 994.6Q414 994.2 414.2 994.2Q416.6 994.2 417.8 993.8Q419 993.5 419.4 992.4Q419.9 991.4 419.9 989.3V956.8Q419.9 954.8 419.4 953.8Q419 952.8 417.8 952.4Q416.6 952 414.2 952Q414 952 414 951.6Q414 951.1 414.2 951.1Q415.8 951.1 418 951.2Q420.2 951.4 422.6 951.4Q425.1 951.4 427.3 951.2Q429.4 951.1 431.1 951.1Q431.3 951.1 431.3 951.6Q431.3 952 431.1 952Q428.7 952 427.5 952.4Q426.2 952.8 425.8 953.8Q425.4 954.9 425.4 956.9ZM527.5 971.1 528.3 970.2Q532.7 970.2 536 971.8Q539.2 973.3 541 976Q542.8 978.7 542.8 982.1Q542.8 985.9 540.9 988.9Q539 991.8 535.6 993.6Q532.3 995.3 528.1 995.3Q526 995.3 523.1 995.1Q520.3 994.9 517.9 994.9Q515.5 994.9 513.3 994.9Q511.1 995 509.4 995Q509.2 995 509.2 994.6Q509.2 994.2 509.4 994.2Q511.7 994.2 513 993.8Q514.2 993.5 514.7 992.4Q515.2 991.4 515.2 989.3V956.8Q515.2 954.8 514.7 953.8Q514.3 952.8 513.1 952.4Q511.8 952 509.5 952Q509.3 952 509.3 951.6Q509.3 951.1 509.5 951.1Q511.2 951.1 513.3 951.2Q515.5 951.4 517.9 951.4Q519.8 951.4 522.1 951.1Q524.4 950.9 526.3 950.9Q530.4 950.9 533.1 952.1Q535.9 953.3 537.2 955.3Q538.5 957.4 538.5 960.1Q538.5 964.1 535.6 967Q532.6 970 527.5 971.1ZM524.9 952.1Q523.4 952.1 522.4 952.5Q521.5 952.8 521.1 953.8Q520.7 954.8 520.7 957V970.7L518.4 970.2Q520.7 970.3 522.1 970.3Q523.6 970.4 523.8 970.4Q528.7 970.4 530.9 967.6Q533 964.8 533 960.7Q533 958.2 532.2 956.2Q531.3 954.3 529.6 953.2Q527.8 952.1 524.9 952.1ZM527 993.9Q532.2 993.9 534.5 991.2Q536.9 988.6 536.9 983.9Q536.9 978.6 534 975.3Q531.1 972 525.5 972Q524.1 971.9 522.3 972Q520.5 972 518.6 972.3L520.7 971.5V989.3Q520.7 990.9 521.2 991.9Q521.6 993 523 993.4Q524.3 993.9 527 993.9ZM583.3 995.8Q578.2 995.8 574.1 994.1Q570 992.3 567.1 989.1Q564.2 985.9 562.6 981.8Q561.1 977.7 561.1 973.1Q561.1 967.4 563.3 963.1Q565.5 958.9 569.1 956Q572.8 953.2 577.1 951.8Q581.5 950.4 585.8 950.4Q590.9 950.4 595.1 952.2Q599.2 954.1 602 957.2Q604.9 960.4 606.4 964.4Q607.9 968.4 607.9 972.6Q607.9 977.5 606 981.7Q604 985.9 600.6 989.1Q597.2 992.3 592.7 994.1Q588.3 995.8 583.3 995.8ZM585.7 994.3Q590.2 994.3 593.8 992Q597.4 989.8 599.5 985.3Q601.6 980.9 601.6 974.6Q601.6 968 599.3 963Q597 957.9 592.8 955Q588.6 952.1 582.9 952.1Q575.5 952.1 571.5 957Q567.4 962 567.4 970.6Q567.4 975.6 568.7 979.9Q570.1 984.3 572.5 987.5Q575 990.7 578.3 992.5Q581.7 994.3 585.7 994.3ZM662.7 959.2Q662.7 955.7 661.1 953.8Q659.6 952 656.5 952Q656.3 952 656.3 951.6Q656.3 951.1 656.5 951.1Q658.1 951.1 659.9 951.2Q661.6 951.4 663.7 951.4Q665.4 951.4 667.1 951.2Q668.9 951.1 670.3 951.1Q670.4 951.1 670.4 951.6Q670.4 952 670.3 952Q667.5 952 666.1 953.8Q664.6 955.7 664.6 959.2V979.1Q664.6 984.3 662.5 988.1Q660.4 991.9 656.6 993.9Q652.8 995.9 647.8 995.9Q642.6 995.9 638.7 993.9Q634.7 991.9 632.6 988.2Q630.4 984.5 630.4 979.3V956.8Q630.4 954.8 630 953.8Q629.6 952.8 628.3 952.4Q627.1 952 624.7 952Q624.5 952 624.5 951.6Q624.5 951.1 624.7 951.1Q626.4 951.1 628.6 951.2Q630.7 951.4 633.1 951.4Q635.6 951.4 637.8 951.2Q639.9 951.1 641.6 951.1Q641.8 951.1 641.8 951.6Q641.8 952 641.6 952Q639.1 952 637.9 952.4Q636.7 952.8 636.3 953.9Q635.9 954.9 635.9 957V976.9Q635.9 985.3 639.6 989.5Q643.3 993.7 649.7 993.7Q655.8 993.7 659.3 989.8Q662.7 986 662.7 979.1ZM696.9 952.5Q692.6 952.5 690.1 955Q687.7 957.4 686.5 962.7Q686.4 962.9 686 962.9Q685.6 962.8 685.6 962.7Q685.8 961.8 685.9 960.1Q686.1 958.4 686.3 956.4Q686.4 954.4 686.5 952.6Q686.6 950.8 686.6 949.6Q686.6 949.2 687 949.2Q687.4 949.2 687.4 949.6Q687.4 950.3 688.1 950.6Q688.8 950.9 689.7 951Q690.7 951.1 691.3 951.1Q697.3 951.4 705.4 951.4Q710.3 951.4 713.3 951.2Q716.2 951.1 718.9 951.1Q721.3 951.1 722.6 950.8Q723.9 950.5 724.3 949.4Q724.4 949.1 724.7 949.1Q725.1 949.1 725.1 949.4Q725 950.5 724.9 952.3Q724.7 954.2 724.7 956.3Q724.6 958.3 724.5 960.1Q724.4 961.8 724.4 962.7Q724.4 962.8 724 962.8Q723.7 962.8 723.6 962.7Q723.1 957.2 720.8 954.9Q718.5 952.5 714 952.5Q711.5 952.5 710.3 952.8Q709.1 953.1 708.7 954.1Q708.3 955 708.3 957V989.3Q708.3 991.4 708.7 992.4Q709.2 993.5 710.6 993.8Q712 994.2 714.8 994.2Q715 994.2 715 994.6Q715 995 714.8 995Q712.9 995 710.5 994.9Q708.2 994.9 705.4 994.9Q702.7 994.9 700.4 994.9Q698 995 696.1 995Q695.9 995 695.9 994.6Q695.9 994.2 696.1 994.2Q698.8 994.2 700.2 993.8Q701.7 993.5 702.2 992.4Q702.6 991.4 702.6 989.3V956.8Q702.6 954.9 702.2 954Q701.8 953.1 700.6 952.8Q699.3 952.5 696.9 952.5ZM753.5 989.3Q753.5 991.4 753.9 992.4Q754.2 993.5 755.5 993.8Q756.7 994.2 759.1 994.2Q759.3 994.2 759.3 994.6Q759.3 995 759.1 995Q757.4 995 755.3 994.9Q753.1 994.9 750.6 994.9Q748.2 994.9 746 994.9Q743.8 995 742.1 995Q741.9 995 741.9 994.6Q741.9 994.2 742.1 994.2Q744.5 994.2 745.8 993.8Q747 993.5 747.4 992.4Q747.8 991.4 747.8 989.3V956.8Q747.8 954.8 747.4 953.8Q747 952.8 745.8 952.4Q744.5 952 742.1 952Q741.9 952 741.9 951.6Q741.9 951.1 742.1 951.1Q743.8 951.1 746 951.2Q748.2 951.4 750.6 951.4Q753.1 951.4 755.3 951.2Q757.5 951.1 759.1 951.1Q759.3 951.1 759.3 951.6Q759.3 952 759.1 952Q756.7 952 755.5 952.4Q754.3 952.8 753.9 953.9Q753.5 954.9 753.5 957ZM806.7 994.4Q808.7 998 811.5 1000.9Q814.3 1003.7 817.4 1005.3Q820.6 1006.9 823.4 1006.9Q824.1 1006.9 824.7 1006.8Q825.4 1006.7 825.9 1006.7Q826.1 1006.6 826.2 1006.9Q826.3 1007.3 826.2 1007.4Q824.7 1007.7 823.3 1008Q821.8 1008.2 820.3 1008.2Q817 1008.2 813.2 1006.7Q809.5 1005.2 806 1002.2Q802.5 999.2 799.7 994.9ZM799.3 995.8Q794.3 995.8 790.2 994.1Q786 992.3 783.1 989.1Q780.2 985.9 778.6 981.8Q777.1 977.7 777.1 973.1Q777.1 967.4 779.3 963.1Q781.5 958.9 785.1 956Q788.8 953.2 793.1 951.8Q797.5 950.4 801.8 950.4Q807 950.4 811.1 952.2Q815.2 954.1 818 957.2Q820.9 960.4 822.4 964.4Q823.9 968.4 823.9 972.6Q823.9 977.5 822 981.7Q820 985.9 816.6 989.1Q813.2 992.3 808.7 994.1Q804.3 995.8 799.3 995.8ZM801.7 994.3Q806.2 994.3 809.8 992Q813.4 989.8 815.5 985.3Q817.6 980.9 817.6 974.6Q817.6 968 815.3 963Q813 957.9 808.8 955Q804.6 952.1 798.9 952.1Q791.5 952.1 787.5 957Q783.4 962 783.4 970.6Q783.4 975.6 784.7 979.9Q786.1 984.3 788.5 987.5Q791 990.7 794.3 992.5Q797.7 994.3 801.7 994.3ZM878.7 959.2Q878.7 955.7 877.2 953.8Q875.6 952 872.5 952Q872.3 952 872.3 951.6Q872.3 951.1 872.5 951.1Q874.1 951.1 875.9 951.2Q877.6 951.4 879.7 951.4Q881.4 951.4 883.2 951.2Q884.9 951.1 886.3 951.1Q886.5 951.1 886.5 951.6Q886.5 952 886.3 952Q883.5 952 882.1 953.8Q880.6 955.7 880.6 959.2V979.1Q880.6 984.3 878.5 988.1Q876.4 991.9 872.7 993.9Q868.9 995.9 863.8 995.9Q858.6 995.9 854.7 993.9Q850.7 991.9 848.6 988.2Q846.4 984.5 846.4 979.3V956.8Q846.4 954.8 846 953.8Q845.6 952.8 844.3 952.4Q843.1 952 840.7 952Q840.5 952 840.5 951.6Q840.5 951.1 840.7 951.1Q842.4 951.1 844.6 951.2Q846.7 951.4 849.1 951.4Q851.6 951.4 853.8 951.2Q855.9 951.1 857.6 951.1Q857.8 951.1 857.8 951.6Q857.8 952 857.6 952Q855.2 952 853.9 952.4Q852.7 952.8 852.3 953.9Q851.9 954.9 851.9 957V976.9Q851.9 985.3 855.6 989.5Q859.3 993.7 865.7 993.7Q871.9 993.7 875.3 989.8Q878.7 986 878.7 979.1ZM931.9 995H902Q901.8 995 901.8 994.6Q901.8 994.2 902 994.2Q904.4 994.2 905.6 993.8Q906.8 993.5 907.2 992.4Q907.6 991.4 907.6 989.3V956.8Q907.6 954.8 907.2 953.8Q906.8 952.8 905.6 952.4Q904.4 952 902 952Q901.8 952 901.8 951.6Q901.8 951.1 902 951.1H930.6Q931.3 951.1 931.3 951.8L931.4 960.6Q931.4 960.8 931.1 960.9Q930.7 960.9 930.6 960.7Q930.1 956.8 927.9 954.8Q925.6 952.8 922 952.8H918.4Q916.3 952.8 915.2 953.2Q914.1 953.5 913.6 954.5Q913.2 955.4 913.2 957.1V989Q913.2 990.7 913.6 991.7Q914 992.6 915 993Q916.1 993.4 918 993.4H922.6Q926.6 993.4 929.2 991Q931.8 988.7 932.8 984.3Q932.8 984.1 933.2 984.2Q933.6 984.3 933.6 984.4Q933.3 986.4 933.1 989Q932.9 991.7 932.9 993.9Q932.9 995 931.9 995ZM927.9 978.9Q927.9 975.9 926.2 974.4Q924.5 973 920.8 973H910.5V971.4H920.9Q924.5 971.4 926.2 970.1Q927.9 968.9 927.9 966.3Q927.9 966.1 928.3 966.1Q928.7 966.1 928.7 966.3Q928.7 968.5 928.6 969.7Q928.6 970.9 928.6 972.2Q928.6 973.8 928.7 975.4Q928.8 977 928.8 978.9Q928.8 979 928.3 979Q927.9 979 927.9 978.9Z", "viewBox": "150 330 920 760", "monoViewBox": "300 330 560 520", "rules": [897, 1045]};
;
/* assets/js/components/plaque.js */
/* Placa de puerta (réplica de la propuesta de señalización del PDF):
   ícono del lugar · número · coordenadas · SUITE (solo suites) · nombre. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;

  /* Íconos de trazo sencillo (viewBox 64x36), uno por tipo de lugar. */
  var ICONOS = {
    agua: '<path d="M6 10c6.5-5 13-5 19.5 0s13 5 19.5 0 13-5 13 0"/><path d="M6 18c6.5-5 13-5 19.5 0s13 5 19.5 0 13-5 13 0"/><path d="M6 26c6.5-5 13-5 19.5 0s13 5 19.5 0 13-5 13 0"/>',
    iglesia: '<path d="M14 34V17l6-7 6 7v17"/><path d="M38 34V17l6-7 6 7v17"/><path d="M26 34V19l6-6 6 6v15"/><path d="M32 3v9M28.5 6.5h7"/><path d="M29 34v-5a3 3 0 0 1 6 0v5"/><path d="M10 34h44"/>',
    volcan: '<path d="M6 32 22 8l12 18"/><path d="M28 17l9-11 21 26"/>',
    isla: '<ellipse cx="32" cy="30" rx="24" ry="4"/><path d="M23 28v-9M32 28V13M41 28v-8"/><circle cx="23" cy="15" r="4"/><circle cx="32" cy="8" r="5"/><circle cx="41" cy="16" r="4"/>',
    sombrero: '<path d="M21 23l2.5-15h17L43 23"/><ellipse cx="32" cy="25" rx="23" ry="5"/>',
    ciudad: '<path d="M8 33V18h10v15"/><path d="M18 33V5h11v28"/><path d="M29 33V14h9v19"/><path d="M38 33V22h12v11"/><path d="M5 33h48"/>',
    canon: '<path d="M8 4l12 16"/><path d="M56 4 44 20"/><path d="M33 6l-5 7 6 6-5 8"/>'
  };

  JD.plaque = {
    icon: function (name) {
      return '<svg class="plaque__icon" viewBox="0 0 64 36" aria-hidden="true" focusable="false">' + (ICONOS[name] || ICONOS.volcan) + '</svg>';
    },

    label: function (h) {
      return JD.i18n.t('hab.eyebrow') + ' ' + h.ref + ' · ' + h.nombre + ' · ' + JD.i18n.t('tipos.' + h.tipo) +
        ' · ' + JD.i18n.t('a11y.latitud') + ' ' + h.coordenadas.lat + ', ' + JD.i18n.t('a11y.longitud') + ' ' + h.coordenadas.lng;
    },

    html: function (h, opts) {
      opts = opts || {};
      return '<div class="plaque' + (opts.className ? ' ' + opts.className : '') + '" role="img" aria-label="' + u.esc(JD.plaque.label(h)) + '">' +
        JD.plaque.icon(h.icono) +
        '<span class="plaque__num" aria-hidden="true">' + u.esc(h.ref) + '</span>' +
        '<span class="plaque__rule" aria-hidden="true"></span>' +
        '<span class="plaque__coords" aria-hidden="true">' + u.esc(h.coordenadas.lat) + '<br>' + u.esc(h.coordenadas.lng) + '</span>' +
        '<span class="plaque__rule" aria-hidden="true"></span>' +
        '<span class="plaque__cat" aria-hidden="true">' + (h.tipo === 'suite' ? 'SUITE' : '') + '</span>' +
        '<span class="plaque__name" aria-hidden="true">' + u.esc(h.nombre) + '</span>' +
      '</div>';
    }
  };
})(window.JD);
;
/* assets/js/components/room-card.js */
/* Tarjeta de habitación que gira (frente = placa, reverso = foto, datos y acciones).
   La usan la página de Habitaciones (grilla) y el carrusel "Dormir en un destino" del inicio.
   - Toque / clic / Enter en la placa: gira y se levanta; las demás del mismo grupo vuelven a su frente.
   - Toque en el reverso (fuera de los botones): vuelve al frente.
   Sin JS, frente y reverso se ven uno debajo del otro (ver styles.css). */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var bound = false;

  function setFlipped(card, on) {
    card.classList.toggle('is-flipped', on);
    var btn = u.$('.room-card__flip', card);
    if (btn) btn.setAttribute('aria-pressed', String(on));
  }

  function onClick(e) {
    var flip = e.target.closest('.room-card__flip');
    if (flip) {
      var card = flip.closest('.room-card');
      var on = !card.classList.contains('is-flipped');
      var group = card.closest('.rooms-grid, .carousel__track');
      if (on && group) u.$$('.room-card.is-flipped', group).forEach(function (c) { if (c !== card) setFlipped(c, false); });
      setFlipped(card, on);
      /* Con teclado (detail 0) el foco pasa al primer botón del reverso */
      if (on && e.detail === 0) { var first = u.$('.room-card__actions .btn', card); if (first) first.focus(); }
      return;
    }
    var back = e.target.closest('.room-card__back');
    if (back && !e.target.closest('button, a')) setFlipped(back.closest('.room-card'), false);
  }

  JD.roomCard = {
    /* opts.teaser = carrusel del inicio (enlace a la habitación en lugar del detalle en modal) */
    html: function (h, opts) {
      opts = opts || {};
      var img = h.imagenes.lista[0];
      var lugar = JD.i18n.pick(h.lugar);
      var detalle = opts.teaser
        ? '<a class="btn btn--ghost" href="habitaciones.html#hab-' + h.ref + '">' + u.esc(t('inicio.mapa.ver')) + '</a>'
        : '<button type="button" class="btn btn--ghost" data-room-open="' + h.ref + '">' + u.esc(t('comun.verDetalle')) + '</button>';
      return '<article class="room-card' + (opts.teaser ? ' room-card--teaser' : '') + '"' +
          (opts.id ? ' id="hab-' + h.ref + '"' : '') + ' data-tipo="' + h.tipo + '"' + (opts.attrs || '') + '>' +
        '<div class="room-card__inner">' +
          '<div class="room-card__face room-card__front">' + JD.plaque.html(h) +
            '<button type="button" class="room-card__flip" aria-pressed="false" aria-label="' + u.esc(t('hab.girar', { nombre: h.nombre })) + '"></button>' +
          '</div>' +
          '<div class="room-card__face room-card__back">' +
            '<div class="media">' + (img ? u.img('habitaciones', img, { sizes: opts.sizes || '(min-width: 1100px) 22vw, (min-width: 720px) 30vw, 46vw', alt: t('comun.fotoReferencia') + ' · ' + h.nombre }) : u.placeholder(h.ref)) + '</div>' +
            '<div class="room-card__body">' +
              '<span class="room-card__eyebrow">' + u.esc(h.ref + ' · ' + t('tipos.' + h.tipo)) + '</span>' +
              '<h3>' + u.esc(h.nombre) + '</h3>' +
              (opts.teaser ? '<p class="room-card__lugar">' + u.esc(lugar) + '</p>' : '<p class="room-card__story">' + u.esc(JD.i18n.pick(h.historia)) + '</p>') +
              '<div class="room-card__price"><small>' + u.esc(t('comun.desde')) + '</small><strong>' + u.esc(u.precio(h.precio.valor)) + '</strong><small>' + u.esc(t('comun.porNoche')) + ' · ' + u.esc(t('comun.tarifaDemo')) + '</small></div>' +
              '<div class="room-card__actions">' + detalle +
                '<button type="button" class="btn btn--gold" data-booking data-room="' + h.ref + '">' + u.esc(t('comun.reservar')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    },

    /* Un solo listener por documento (delegación). */
    bind: function () {
      if (bound) return;
      bound = true;
      document.addEventListener('click', onClick);
    },

    setFlipped: setFlipped
  };
})(window.JD);
;
/* assets/js/core/layout.js */
/* Layout compartido: header, menú móvil, footer, reserva, ubicación y SEO.
   Las mismas funciones generan el HTML estático (tools/build.mjs) y lo repintan al cambiar de idioma. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var currentPage = null;
  var bound = false;

  var PAGES = [
    { id: 'habitaciones', href: 'habitaciones.html' },
    { id: 'restaurante', href: 'restaurante.html' },
    { id: 'nosotros', href: 'nosotros.html' }
  ];

  function page() { return currentPage || document.body.getAttribute('data-page'); }
  function current(id) { return page() === id ? ' aria-current="page"' : ''; }

  /* ---------- Header ---------- */
  function headerHTML() {
    var lang = JD.i18n.lang();
    var nav = PAGES.map(function (p) {
      return '<li><a href="' + p.href + '"' + current(p.id) + '>' + u.esc(t('nav.' + p.id)) + '</a></li>';
    }).join('');
    var langs = JD.i18n.supported.map(function (l) {
      return '<li><button type="button" class="lang__option" lang="' + l + '" data-lang="' + l + '"' +
        (l === lang ? ' aria-current="true"' : '') + '>' + u.esc(JD.LANG_NAMES[l]) + ' <b>' + l.toUpperCase() + '</b></button></li>';
    }).join('');

    return '<div class="site-header__inner">' +
      '<a class="brand" href="index.html" aria-label="' + u.esc(t('a11y.inicio')) + '">' +
        u.monogram('brand__mark') +
        '<span class="brand__text" aria-hidden="true"><span>JD</span><span>Hotel Boutique</span></span>' +
      '</a>' +
      '<nav class="nav" aria-label="' + u.esc(t('a11y.navPrincipal')) + '"><ul>' + nav + '</ul></nav>' +
      '<div class="header-actions">' +
        '<div class="lang">' +
          '<button type="button" class="lang__toggle" aria-expanded="false" aria-controls="lang-menu" aria-label="' + u.esc(t('a11y.idioma') + ': ' + JD.LANG_NAMES[lang]) + '">' +
            lang.toUpperCase() + u.icon('chevron') + '</button>' +
          '<ul class="lang__menu" id="lang-menu" role="list">' + langs + '</ul>' +
        '</div>' +
        u.bookingLink('btn btn--gold btn--sm', t('nav.reservar')) +
        '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="' + u.esc(t('a11y.menuAbrir')) + '"><span></span><span></span></button>' +
      '</div>' +
    '</div>';
  }

  function mobileMenuHTML() {
    var lang = JD.i18n.lang();
    var items = [{ id: 'inicio', href: 'index.html' }].concat(PAGES).map(function (p, i) {
      return '<li><a href="' + p.href + '" style="--i:' + i + '"' + current(p.id) + '>' + u.esc(t('nav.' + p.id)) + '</a></li>';
    }).join('');
    var langs = JD.i18n.supported.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-label="' + u.esc(JD.LANG_NAMES[l]) + '"' + (l === lang ? ' aria-current="true"' : '') + '>' + l.toUpperCase() + '</button>';
    }).join('');
    var c = JD.hotel.contacto;
    return '<nav aria-label="' + u.esc(t('a11y.navPrincipal')) + '"><ol>' + items + '</ol></nav>' +
      '<div class="mobile-menu__foot">' +
        '<div class="mobile-menu__langs" role="group" aria-label="' + u.esc(t('a11y.idioma')) + '">' + langs + '</div>' +
        u.bookingLink('btn btn--gold', t('nav.reservar')) +
        '<div class="mobile-menu__contact"><a href="' + u.tel(c.telefono) + '">' + u.esc(c.telefono) + '</a><a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a></div>' +
      '</div>';
  }

  /* ---------- Footer ---------- */
  function footerHTML() {
    var h = JD.hotel, c = h.contacto, d = h.direccion;
    var links = [{ id: 'inicio', href: 'index.html' }].concat(PAGES).map(function (p) {
      return '<li><a href="' + p.href + '">' + u.esc(t('nav.' + p.id)) + '</a></li>';
    }).join('');
    var social = ['instagram', 'facebook', 'tiktok'].filter(function (k) { return h.redes[k]; }).map(function (k) {
      return '<a href="' + u.esc(h.redes[k]) + '" target="_blank" rel="noopener" aria-label="' + k.charAt(0).toUpperCase() + k.slice(1) + '">' + u.icon(k) + '</a>';
    }).join('');

    return '<div class="container">' +
      '<div class="footer__top">' +
        '<div class="footer__brand">' + u.logo('', h.nombre) + '<p class="footer__tagline">' + u.esc(t('footer.tagline')) + '</p></div>' +
        '<div class="footer__cols">' +
          '<nav class="footer__col" aria-label="' + u.esc(t('a11y.navPie')) + '"><h2>' + u.esc(t('footer.explorar')) + '</h2><ul>' + links + '</ul></nav>' +
          '<div class="footer__col"><h2>' + u.esc(t('footer.contacto')) + '</h2><ul>' +
            '<li>' + u.esc(d.calle) + '<br>' + u.esc(d.ciudad + ', ' + d.region) + '</li>' +
            '<li><a href="' + u.tel(c.telefono) + '">' + u.esc(c.telefono) + '</a></li>' +
            '<li><a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a></li>' +
          '</ul></div>' +
          '<div class="footer__col"><h2>' + u.esc(t('footer.horarios')) + '</h2><ul>' +
            '<li>' + u.esc(t('footer.checkIn')) + ' · ' + u.esc(h.horarios.checkIn) + '</li>' +
            '<li>' + u.esc(t('footer.checkOut')) + ' · ' + u.esc(h.horarios.checkOut) + '</li>' +
            '<li>' + u.esc(t('footer.recepcion')) + ' · ' + u.esc(h.horarios.recepcion) + '</li>' +
          '</ul></div>' +
          '<div class="footer__col"><h2>' + u.esc(t('footer.siguenos')) + '</h2><div class="footer__social" aria-label="' + u.esc(t('a11y.redes')) + '">' + social + '</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="footer__bottom">' +
        '<p>© <span data-year>' + new Date().getFullYear() + '</span> ' + u.esc(h.nombre) + '. ' + u.esc(t('footer.derechos')) + '</p>' +
        '<p class="footer__demo">' + u.esc(t('footer.demo')) + '</p>' +
        '<p>' + u.esc(t('footer.creditos')) + '</p>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Reserva (WhatsApp): se pinta al abrirla, con las fechas del día ---------- */
  function iso(d) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }

  function bookingHTML() {
    var today = new Date();
    var tomorrow = new Date(today.getTime() + 864e5);
    var after = new Date(today.getTime() + 2 * 864e5);
    var rooms = JD.habitaciones.map(function (h) {
      return '<option value="' + h.ref + '">' + h.ref + ' · ' + u.esc(h.nombre) + ' — ' + u.esc(t('tipos.' + h.tipo)) + '</option>';
    }).join('');
    var guests = [1, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (n === 2 ? ' selected' : '') + '>' + n + '</option>'; }).join('');

    return '<button type="button" class="dialog-close" data-close aria-label="' + u.esc(t('a11y.cerrar')) + '">' + u.icon('close') + '</button>' +
      '<div class="booking__inner">' +
        '<span class="eyebrow">' + u.esc(JD.hotel.nombre) + '</span>' +
        '<h2 id="booking-title">' + u.esc(t('reserva.titulo')) + '</h2>' +
        '<p class="muted">' + u.esc(t('reserva.intro')) + '</p>' +
        '<form novalidate>' +
          '<div class="field-row">' +
            '<div class="field"><label for="bk-in">' + u.esc(t('reserva.llegada')) + '</label><input id="bk-in" name="llegada" type="date" required min="' + iso(today) + '" value="' + iso(tomorrow) + '"></div>' +
            '<div class="field"><label for="bk-out">' + u.esc(t('reserva.salida')) + '</label><input id="bk-out" name="salida" type="date" required min="' + iso(tomorrow) + '" value="' + iso(after) + '"></div>' +
          '</div>' +
          '<div class="field"><label for="bk-guests">' + u.esc(t('reserva.huespedes')) + '</label><select id="bk-guests" name="huespedes">' + guests + '</select></div>' +
          '<div class="field"><label for="bk-room">' + u.esc(t('reserva.habitacion')) + '</label><select id="bk-room" name="habitacion"><option value="">' + u.esc(t('reserva.cualquiera')) + '</option>' + rooms + '</select></div>' +
          '<p class="form-error" role="alert" aria-live="polite"></p>' +
          '<button type="submit" class="btn btn--gold">' + u.icon('whatsapp') + u.esc(t('reserva.enviar')) + '</button>' +
          '<p class="booking__note">' + u.esc(t('reserva.nota')) + '</p>' +
        '</form>' +
      '</div>';
  }

  function bookingDialog() {
    var dlg = u.$('#booking');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'booking'; dlg.id = 'booking';
      dlg.setAttribute('aria-labelledby', 'booking-title');
      document.body.appendChild(dlg);
      dlg.addEventListener('submit', onBookingSubmit);
      dlg.addEventListener('change', onBookingChange);
    }
    if (dlg.getAttribute('data-lang') !== JD.i18n.lang()) {
      dlg.innerHTML = bookingHTML();
      dlg.setAttribute('data-lang', JD.i18n.lang());
    }
    return dlg;
  }

  function openBooking(ref) {
    var dlg = bookingDialog();
    u.$$('dialog[open]').forEach(function (d) { if (d !== dlg) d.close(); });
    if (ref) u.$('#bk-room', dlg).value = ref;
    u.showDialog(dlg);
  }

  function onBookingSubmit(e) {
    e.preventDefault();
    var f = e.target;
    var err = u.$('.form-error', f);
    var a = f.llegada.value, b = f.salida.value;
    if (!a || !b || b <= a) { err.textContent = t('reserva.errorFechas'); return; }
    err.textContent = '';
    var opt = f.habitacion.options[f.habitacion.selectedIndex];
    var df = function (s) {
      try { return new Date(s + 'T12:00:00').toLocaleDateString(JD.i18n.locale(), { day: 'numeric', month: 'long', year: 'numeric' }); } catch (x) { return s; }
    };
    var msg = t('reserva.mensaje', { llegada: df(a), salida: df(b), huespedes: f.huespedes.value, habitacion: opt.textContent });
    window.open(u.whatsapp(msg), '_blank', 'noopener');
  }

  function onBookingChange(e) {
    if (e.target.name !== 'llegada') return;
    var out = u.$('#bk-out', e.currentTarget);
    var next = new Date(new Date(e.target.value + 'T12:00:00').getTime() + 864e5);
    out.min = iso(next);
    if (out.value <= e.target.value) out.value = iso(next);
  }

  /* ---------- Menú y selector de idioma ---------- */
  function closeLang() {
    var tg = u.$('.lang__toggle');
    if (!tg) return;
    tg.setAttribute('aria-expanded', 'false');
    u.$('#lang-menu').classList.remove('is-open');
  }

  function setMenu(open) {
    var menu = u.$('#mobile-menu'), tg = u.$('.menu-toggle');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    menu.inert = !open;
    tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    tg.setAttribute('aria-label', t(open ? 'a11y.menuCerrar' : 'a11y.menuAbrir'));
    u.lockScroll('menu', open);
    u.$('#site-header').classList.toggle('is-menu-open', open);
    if (open) u.$('#site-header').classList.remove('is-hidden');
  }

  function loadMap(btn) {
    var box = btn.closest('[data-map-src]');
    if (!box) return;
    var f = document.createElement('iframe');
    f.title = t('ubicacion.mapaTitulo');
    f.src = box.getAttribute('data-map-src');
    f.referrerPolicy = 'no-referrer-when-downgrade';
    box.innerHTML = '';
    box.appendChild(f);
    box.classList.add('is-loaded');
    f.focus();
  }

  /* Un solo juego de listeners por documento (delegación). */
  function bindOnce() {
    if (bound) return;
    bound = true;

    document.addEventListener('click', function (e) {
      var closer = e.target.closest('[data-close]');
      if (closer) { var d = closer.closest('dialog'); if (d) d.close(); return; }
      if (e.target.tagName === 'DIALOG' && e.target.open) {
        var r = e.target.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
        return;
      }

      var b = e.target.closest('[data-booking]');
      if (b) { e.preventDefault(); if (u.$('#mobile-menu').classList.contains('is-open')) setMenu(false); openBooking(b.getAttribute('data-room')); return; }

      var m = e.target.closest('[data-load-map]');
      if (m) { loadMap(m); return; }

      var l = e.target.closest('button[data-lang]');
      if (l) { closeLang(); JD.i18n.set(l.getAttribute('data-lang')); return; }

      if (e.target.closest('.lang__toggle')) {
        var tg = u.$('.lang__toggle'), open = tg.getAttribute('aria-expanded') !== 'true';
        tg.setAttribute('aria-expanded', String(open));
        u.$('#lang-menu').classList.toggle('is-open', open);
        if (open) u.$('.lang__option[aria-current="true"]').focus();
        return;
      }
      if (!e.target.closest('.lang')) closeLang();

      if (e.target.closest('.menu-toggle')) { setMenu(!u.$('#mobile-menu').classList.contains('is-open')); return; }
      if (e.target.closest('#mobile-menu a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (u.$('#lang-menu.is-open')) { closeLang(); u.$('.lang__toggle').focus(); }
        if (u.$('#mobile-menu.is-open')) { setMenu(false); u.$('.menu-toggle').focus(); }
        return;
      }
      if (!e.target.classList || !e.target.classList.contains('lang__option')) return;
      var opts = u.$$('.lang__option'), i = opts.indexOf(e.target);
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
    });
  }

  /* ---------- Sección de ubicación (inicio y nosotros) ---------- */
  function ubicacionHTML() {
    var h = JD.hotel, c = h.contacto, d = h.direccion, g = h.coordenadas;
    var dl = 0.012, dlat = 0.008;
    var embed = 'https://www.openstreetmap.org/export/embed.html?bbox=' + (g.lng - dl) + '%2C' + (g.lat - dlat) + '%2C' + (g.lng + dl) + '%2C' + (g.lat + dlat) + '&layer=mapnik&marker=' + g.lat + '%2C' + g.lng;
    var dir = 'https://www.google.com/maps/dir/?api=1&destination=' + g.lat + ',' + g.lng;
    var item = function (icon, label, value) {
      return '<div>' + u.icon(icon) + '<dt>' + u.esc(label) + '</dt><dd>' + value + '</dd></div>';
    };
    return '<section class="section" id="ubicacion" aria-labelledby="ubicacion-title"><div class="container location">' +
      '<div class="location__info">' +
        '<span class="eyebrow" data-reveal>' + u.esc(t('ubicacion.eyebrow')) + '</span>' +
        '<h2 class="title-lg" id="ubicacion-title" data-reveal style="--d:60ms">' + u.esc(t('ubicacion.titulo')) + '</h2>' +
        '<p class="lead" data-reveal style="--d:100ms">' + u.esc(t('ubicacion.texto')) + '</p>' +
        '<dl class="contact-list" data-reveal style="--d:140ms">' +
          item('pin', t('ubicacion.direccion'), u.esc(d.calle + ', ' + d.ciudad + ', ' + d.region)) +
          item('phone', t('ubicacion.telefono'), '<a href="' + u.whatsapp() + '" target="_blank" rel="noopener">' + u.esc(c.telefono) + '</a>') +
          item('mail', t('ubicacion.correo'), '<a href="mailto:' + u.esc(c.email) + '">' + u.esc(c.email) + '</a>') +
          item('clock', t('ubicacion.horario'), u.esc(h.horarios.checkIn + ' / ' + h.horarios.checkOut)) +
        '</dl>' +
        '<p class="demo-tag">' + u.esc(t('comun.datoDemo')) + '</p>' +
        '<div><a class="link-arrow" href="' + dir + '" target="_blank" rel="noopener">' + u.esc(t('ubicacion.comoLlegar')) + u.icon('arrow') + '</a></div>' +
      '</div>' +
      '<div class="location__map" data-map-src="' + u.esc(embed) + '">' +
        '<div class="map-placeholder" aria-hidden="true"><span class="map-placeholder__pin">' + u.icon('pin') + '</span></div>' +
        '<div class="map-placeholder__cta">' +
          '<p>' + u.esc(d.ciudad + ', ' + d.region) + '</p>' +
          '<button type="button" class="btn btn--gold btn--sm" data-load-map>' + u.esc(t('ubicacion.verMapa')) + '</button>' +
          '<small>' + u.esc(t('ubicacion.mapaAviso')) + '</small>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  /* ---------- JSON-LD tipo Hotel ---------- */
  function jsonldData() {
    var h = JD.hotel, d = h.direccion;
    var base = h.url.valor;
    var precios = JD.habitaciones.map(function (x) { return x.precio.valor; });
    return {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: h.nombre,
      slogan: h.concepto,
      description: t('meta.inicio.description'),
      url: base,
      logo: base + JD.imagenes.logo,
      image: [base + JD.imagenes.og],
      telephone: h.contacto.telefono,
      email: h.contacto.email,
      address: { '@type': 'PostalAddress', streetAddress: d.calle, addressLocality: d.ciudad, addressRegion: d.region, postalCode: d.codigoPostal, addressCountry: d.paisCodigo },
      geo: { '@type': 'GeoCoordinates', latitude: h.coordenadas.lat, longitude: h.coordenadas.lng },
      checkinTime: h.horarios.checkIn,
      checkoutTime: h.horarios.checkOut,
      numberOfRooms: JD.habitaciones.length,
      priceRange: 'COP ' + Math.min.apply(null, precios) + ' - ' + Math.max.apply(null, precios),
      currenciesAccepted: h.moneda,
      availableLanguage: JD.i18n.supported,
      amenityFeature: h.servicios.lista.map(function (s) { return { '@type': 'LocationFeatureSpecification', name: t('servicios.' + s), value: true }; }),
      sameAs: [h.redes.instagram, h.redes.facebook, h.redes.tiktok].filter(Boolean)
    };
  }

  /* Nombres de idioma en su propia lengua (no dependen del archivo cargado). */
  JD.LANG_NAMES = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch' };

  JD.layout = {
    /* fresh = true cuando el HTML estático no está en el idioma activo y hay que repintar. */
    init: function (fresh) {
      if (fresh) JD.layout.render();
      var y = u.$('[data-year]');
      if (y) y.textContent = new Date().getFullYear();
      bindOnce();
    },

    render: function () {
      var skip = u.$('.skip-link');
      if (skip) skip.textContent = t('a11y.saltar');
      u.$('#site-header').innerHTML = headerHTML();
      var menu = u.$('#mobile-menu');
      var wasOpen = menu.classList.contains('is-open');
      menu.innerHTML = mobileMenuHTML();
      if (wasOpen) setMenu(true);
      u.$('#site-footer').innerHTML = footerHTML();
      var dlg = u.$('#booking');
      if (dlg && dlg.open) dlg.close();
      var ld = u.$('#jsonld');
      if (ld) ld.textContent = JSON.stringify(jsonldData());
    },

    setPage: function (id) { currentPage = id; },
    headerHTML: headerHTML,
    mobileMenuHTML: mobileMenuHTML,
    footerHTML: footerHTML,
    jsonldData: jsonldData,
    openBooking: openBooking,
    ubicacion: ubicacionHTML
  };
})(window.JD);
;
/* assets/js/core/effects.js */
/* Efectos: header al hacer scroll, apariciones, contadores, parallax (solo escritorio)
   y pausa de animaciones infinitas fuera de pantalla o con la pestaña oculta.
   Solo se animan transform y opacity. Respeta prefers-reduced-motion. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var revealIO = null, animIO = null, parallaxIO = null;
  var parallaxEls = [];
  var ticking = false;
  var lastY = 0;
  var desktopMQ = window.matchMedia('(min-width: 900px) and (hover: hover)');

  /* ---------- Header ---------- */
  function updateHeader() {
    var header = u.$('#site-header');
    if (!header || u.isScrollLocked()) return;   /* fondo bloqueado: el scroll es artificial */
    var y = window.scrollY;
    var hero = u.$('.hero');
    var heroH = hero ? hero.offsetHeight : 0;
    header.classList.toggle('is-over-hero', !!hero && y < heroH - 80);
    header.classList.toggle('is-solid', y > 40);
    if (!header.classList.contains('is-menu-open') && !u.$('dialog[open]')) {
      if (y > lastY + 6 && y > 240) header.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 240) header.classList.remove('is-hidden');
    }
    lastY = y;
  }

  /* ---------- Parallax: solo escritorio, solo elementos visibles ---------- */
  function parallaxOn() { return desktopMQ.matches && !u.reducedMotion(); }

  function updateParallax() {
    if (!parallaxOn()) return;
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      if (!el.__visible) return;
      var r = el.parentElement.getBoundingClientRect();
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
      el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1) + 'px,0)';
    });
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateHeader(); updateParallax(); ticking = false; });
  }

  /* ---------- Contadores ---------- */
  function count(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (u.reducedMotion()) { el.textContent = target; return; }
    var start = null, dur = 1000;
    el.textContent = '0';
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function reveal(el, animate) {
    el.classList.add('is-in');
    var counters = el.hasAttribute('data-count') ? [el] : u.$$('[data-count]', el);
    counters.forEach(function (c) {
      if (c.__counted) return;
      c.__counted = true;
      if (animate) count(c);
    });
  }

  function observeReveals(instant) {
    if (revealIO) revealIO.disconnect();
    var els = u.$$('[data-reveal]:not(.is-in)');
    if (instant || u.reducedMotion() || !('IntersectionObserver' in window)) {
      document.documentElement.classList.add('no-anim');
      els.forEach(function (el) { reveal(el, false); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.remove('no-anim'); }); });
      return;
    }
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { reveal(entry.target, true); revealIO.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- Animaciones infinitas: corren solo si se ven ---------- */
  function observeAnims() {
    if (animIO) animIO.disconnect();
    var els = u.$$('[data-anim]');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-playing'); }); return; }
    animIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-playing', e.isIntersecting); });
    });
    els.forEach(function (el) { animIO.observe(el); });
  }

  function observeParallax() {
    if (parallaxIO) parallaxIO.disconnect();
    parallaxEls = u.$$('[data-parallax]');
    parallaxEls.forEach(function (el) { el.style.transform = ''; el.style.willChange = ''; });
    if (!parallaxOn() || !('IntersectionObserver' in window)) return;
    parallaxIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var el = e.target.__parallaxEl;
        el.__visible = e.isIntersecting;
        el.style.willChange = e.isIntersecting ? 'transform' : '';   // solo mientras se anima
      });
      updateParallax();
    });
    parallaxEls.forEach(function (el) { el.parentElement.__parallaxEl = el; parallaxIO.observe(el.parentElement); });
  }

  JD.fx = {
    init: function () {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', observeParallax);
      document.addEventListener('visibilitychange', function () {
        document.documentElement.classList.toggle('is-tab-hidden', document.hidden);
      });
    },

    /* Vuelve a enlazar efectos tras pintar contenido. instant = sin animación (cambio de idioma). */
    refresh: function (instant) {
      updateHeader();
      observeReveals(instant);
      observeAnims();
      observeParallax();
    }
  };
})(window.JD);
;
/* assets/js/chatbot.js */
/* Chatbot de preguntas frecuentes.
   - JD.CHATBOT_ENABLED = false (hotel.js): muestra el estado bloqueado + botón de WhatsApp.
   - JD.CHATBOT_ENABLED = true: botones rápidos, búsqueda por palabras clave en faq.js,
     respuestas sobre habitaciones leídas de habitaciones.js y respaldo por WhatsApp. */
window.JD = window.JD || {};

(function (JD) {
  'use strict';

  var u = JD.u;
  var t = function (k, v) { return JD.i18n.t(k, v); };
  var history = [];   // { from: 'bot'|'user', html }
  var isOpen = false;

  /* ---------- Motor de respuestas ---------- */
  function words(list) {
    return String(list || '').split(',').map(function (w) { return u.normalize(w.trim()); }).filter(Boolean);
  }

  function hits(q, list) {
    return list.reduce(function (n, w) { return n + (q.indexOf(w) > -1 ? 1 : 0); }, 0);
  }

  function intentAnswer(intent) {
    var H = JD.habitaciones, h = JD.hotel;
    var by = function (tipo) { return H.filter(function (x) { return x.tipo === tipo; }); };
    var min = function (tipo) { return u.precio(Math.min.apply(null, by(tipo).map(function (x) { return x.precio.valor; }))); };
    switch (intent) {
      case 'habitaciones':
        return u.esc(t('chat.respHabitaciones', { total: H.length, suites: by('suite').length, dobles: by('doble').length, sencillas: by('sencilla').length })) +
          ' <a href="habitaciones.html">' + u.esc(t('nav.habitaciones')) + '</a>';
      case 'precios':
        return u.esc(t('chat.respPrecios', { sencilla: min('sencilla'), doble: min('doble'), suite: min('suite') }));
      case 'ubicacion':
        return u.esc(t('chat.respUbicacion', { direccion: h.direccion.calle, ciudad: h.direccion.ciudad + ', ' + h.direccion.region }));
      case 'restaurante':
        return u.esc(t('chat.respRestaurante', {
          horarios: JD.restaurante.horarios.lista.map(function (x) { return t('rest.horarios.' + x.clave) + ' ' + x.desde + '–' + x.hasta; }).join(' · ')
        })) + ' <a href="restaurante.html">' + u.esc(t('nav.restaurante')) + '</a>';
      case 'horarios':
        return u.esc(t('chat.respHorarios', { 'in': h.horarios.checkIn, out: h.horarios.checkOut }));
    }
    return null;
  }

  function answer(question) {
    var q = u.normalize(question);

    /* 1) Una habitación por su nombre */
    var room = JD.habitaciones.find(function (h) { return q.indexOf(u.normalize(h.nombre)) > -1; });
    if (room) {
      return u.esc(t('chat.respHabitacion', {
        nombre: room.nombre, tipo: t('tipos.' + room.tipo), lugar: JD.i18n.pick(room.lugar),
        precio: u.precio(room.precio.valor), capacidad: room.capacidad.valor
      })) + ' <a href="habitaciones.html#hab-' + room.ref + '">' + u.esc(t('hab.eyebrow')) + ' ' + room.ref + '</a>';
    }

    /* 2) Preguntas frecuentes (faq.js) */
    var best = null, score = 0;
    (JD.faq || []).forEach(function (f) {
      var s = hits(q, words((f.palabras || []).join(','))) * 2 + hits(q, words(JD.i18n.pick(f.pregunta).replace(/[¿?¡!.,]/g, '').split(' ').filter(function (w) { return w.length > 4; }).join(',')));
      if (s > score) { score = s; best = f; }
    });
    if (best && score >= 2) return u.esc(JD.i18n.pick(best.respuesta));

    /* 3) Intenciones conocidas (palabras clave del idioma activo + español) */
    var intents = ['habitaciones', 'precios', 'ubicacion', 'restaurante', 'horarios'];
    var top = null, topScore = 0;
    intents.forEach(function (i) {
      var list = words(t('chat.palabras.' + i)).concat(JD.locales.es ? words(JD.locales.es.chat.palabras[i]) : []);
      var s = hits(q, list);
      if (s > topScore) { topScore = s; top = i; }
    });
    if (top) return intentAnswer(top);

    /* 4) Respaldo: WhatsApp */
    return u.esc(t('chat.fallback')) + ' <a href="' + u.whatsapp(question) + '" target="_blank" rel="noopener">WhatsApp</a>';
  }

  /* ---------- Interfaz ---------- */
  function lockedHTML() {
    return '<div class="chat-locked">' +
      '<div class="chat-locked__icon">' + u.icon('lock') + '</div>' +
      '<h3>' + u.esc(t('chat.bloqueadoTitulo')) + '</h3>' +
      '<p>' + u.esc(t('chat.bloqueado')) + '</p>' +
      '<a class="btn btn--gold btn--sm" href="' + u.whatsapp() + '" target="_blank" rel="noopener">' + u.icon('whatsapp') + u.esc(t('chat.whatsapp')) + '</a>' +
      '<span class="demo-tag">' + u.esc(t('comun.datoDemo')) + '</span>' +
    '</div>';
  }

  function liveHTML() {
    var quick = ['habitaciones', 'precios', 'ubicacion', 'restaurante', 'horarios'].map(function (k) {
      return '<button type="button" data-intent="' + k + '">' + u.esc(t('chat.rapidas.' + k)) + '</button>';
    }).join('');
    if (!history.length) history.push({ from: 'bot', html: u.esc(t('chat.saludo')) });
    return '<div class="chat-log" role="log" aria-live="polite">' + history.map(msgHTML).join('') + '</div>' +
      '<div class="chat-quick">' + quick + '</div>' +
      '<form class="chat-form"><label class="visually-hidden" for="chat-input">' + u.esc(t('chat.placeholder')) + '</label>' +
        '<input id="chat-input" name="q" autocomplete="off" placeholder="' + u.esc(t('chat.placeholder')) + '">' +
        '<button type="submit" aria-label="' + u.esc(t('chat.enviar')) + '">' + u.icon('send') + '</button></form>';
  }

  function msgHTML(m) { return '<div class="msg msg--' + m.from + '">' + m.html + '</div>'; }

  function push(from, html) {
    history.push({ from: from, html: html });
    var log = u.$('.chat-log');
    if (!log) return;
    log.insertAdjacentHTML('beforeend', msgHTML({ from: from, html: html }));
    log.scrollTop = log.scrollHeight;
  }

  function render() {
    var root = u.$('#chatbot');
    if (!root) return;
    root.innerHTML =
      '<button type="button" class="chat-bubble" aria-expanded="' + isOpen + '" aria-controls="chat-panel" aria-label="' + u.esc(t('chat.abrir')) + '">' + u.icon('chat') + '</button>' +
      '<section class="chat-panel' + (isOpen ? ' is-open' : '') + '" id="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title"' + (isOpen ? '' : ' inert') + '>' +
        '<header class="chat-panel__head">' + u.monogram('brand__mark') +
          '<div><strong id="chat-title">' + u.esc(t('chat.titulo')) + '</strong><small>' + u.esc(t('chat.subtitulo')) + '</small></div>' +
          '<button type="button" data-chat-close aria-label="' + u.esc(t('chat.cerrar')) + '">' + u.icon('close') + '</button>' +
        '</header>' +
        (JD.CHATBOT_ENABLED ? liveHTML() : lockedHTML()) +
      '</section>';
  }

  function setOpen(open) {
    isOpen = open;
    var panel = u.$('#chat-panel'), bubble = u.$('.chat-bubble');
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
    bubble.setAttribute('aria-expanded', String(open));
    if (open) {
      var focus = u.$('#chat-input') || u.$('.chat-locked .btn') || u.$('[data-chat-close]');
      setTimeout(function () { focus.focus(); }, 60);
    } else {
      bubble.focus();
    }
  }

  function bind() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('.chat-bubble')) { setOpen(true); return; }
      if (e.target.closest('[data-chat-close]')) { setOpen(false); return; }
      var q = e.target.closest('[data-intent]');
      if (q) {
        push('user', u.esc(q.textContent));
        push('bot', intentAnswer(q.getAttribute('data-intent')));
      }
    });
    document.addEventListener('submit', function (e) {
      if (!e.target.classList.contains('chat-form')) return;
      e.preventDefault();
      var input = e.target.q, val = input.value.trim();
      if (!val) return;
      push('user', u.esc(val));
      input.value = '';
      setTimeout(function () { push('bot', answer(val)); }, 250);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen && !u.$('dialog[open]')) setOpen(false);
    });
  }

  JD.chatbot = {
    init: function () {
      if (JD.chatbot.ready) return;
      var root = document.createElement('div');
      root.id = 'chatbot';
      document.body.appendChild(root);
      render();
      bind();
      JD.chatbot.ready = true;
    },
    ready: false,
    /* Al cambiar de idioma se vuelve a pintar (la conversación queda en el idioma en que ocurrió). */
    render: render,
    answer: answer
  };
})(window.JD);
;
/* assets/js/main.js */
/* JD Hotel Boutique — arranque.
   El HTML ya viene escrito en español (tools/build.mjs). Aquí el JS solo mejora:
   - si el idioma activo es el del HTML, hidrata (enlaza eventos y efectos) sin repintar;
   - si es otro, carga solo ese idioma y repinta desde los datos.
   Si algo falla, la página queda visible tal cual, en español. */
window.JD = window.JD || {};
window.JD.pages = window.JD.pages || {};

(function (JD) {
  'use strict';

  function renderPage(fresh, instant) {
    var id = document.body.getAttribute('data-page');
    var page = JD.pages[id];
    var main = document.getElementById('main');
    if (!page || !main) return;
    if (fresh) main.innerHTML = page.render();
    if (page.init) page.init(main, instant);
  }

  /* Cede el hilo principal entre pasos para no generar tareas largas. */
  function yieldThen(fn) { setTimeout(fn, 0); }
  function whenIdle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(fn, { timeout: 1500 }); }

  function fail(err) {
    document.documentElement.classList.remove('js');
    if (window.console) console.warn('JD: modo estático', err);
  }

  document.addEventListener('DOMContentLoaded', function () {
    JD.i18n.init().then(function (lang) {
      var fresh = lang !== document.body.getAttribute('data-html-lang');
      JD.layout.init(fresh);
      JD.fx.init();
      JD.booted = true;
      /* En otro idioma: header/footer primero y el contenido en otra tarea (sin tareas largas) */
      (fresh ? yieldThen : function (f) { f(); })(function () {
        renderPage(fresh, false);
        yieldThen(function () {
          JD.fx.refresh(false);
          whenIdle(function () { JD.chatbot.init(); });
        });
      });

      document.addEventListener('jd:lang', function () {
        var y = window.scrollY;
        JD.layout.render();
        renderPage(true, true);
        JD.fx.refresh(true);
        if (JD.chatbot.ready) JD.chatbot.render();
        window.scrollTo(0, y);
      });
    }).catch(fail);
  });
})(window.JD);
