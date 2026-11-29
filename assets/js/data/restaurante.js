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
