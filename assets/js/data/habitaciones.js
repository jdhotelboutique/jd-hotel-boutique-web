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
