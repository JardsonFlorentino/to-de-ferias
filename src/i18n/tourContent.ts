import type { BuggyTour } from '../data/buggy';
import type { BoatTour } from '../data/tours';
import type { LocaleCode } from './I18nContext';

type TourTranslations<T> = Record<string, Partial<T>>;

const BOAT_TRANSLATIONS: Record<'en' | 'es', TourTranslations<BoatTour>> = {
  en: {
    'privativo-essencial': {
      badge: 'Essential Private',
      categoryLabel: 'Private',
      name: 'Essential Private Tour',
      shortSubtitle: 'Maragogi’s 3 classic landmarks aboard your own speedboat',
      duration: '2 hours',
      capacityLabel: 'Up to 8 guests',
      priceUnitLabel: 'per boat',
      stops: ['Moses Path', 'Antunes Beach', 'Natural pools'],
      descriptions: [
        'An ideal private tour for discovering Maragogi’s main landmarks in an exclusive experience.',
        'Aboard your own speedboat, take in Moses Path, the beauty of Antunes Beach, and Maragogi’s famous natural pools.',
        'Perfect for couples, families, and friends looking to enjoy the sea in comfort and privacy.',
      ],
      highlights: [
        'Duration: 2 hours',
        'Up to 8 passengers',
        'Price: R$ 1,100.00 per boat',
        'Private tour',
        'Route includes Moses Path, Antunes, and the natural pools',
      ],
      buttonLabel: 'Book a private tour',
      whatsappGreeting:
        'Hello! I would like to book the Essential Private Tour (2 hours · up to 8 guests · R$ 1,100.00 per boat).',
    },
    'privativo-litoral-norte': {
      badge: '6 Stops · North Coast',
      categoryLabel: 'Private',
      name: 'Complete North Coast Private Tour',
      shortSubtitle: 'From Antunes and Xaréu to Peroba Beach by the Pernambuco border',
      duration: '3 hours',
      capacityLabel: 'Up to 8 guests',
      priceUnitLabel: 'per boat',
      stops: [
        'Natural pools',
        'Moses Path',
        'Antunes Beach',
        'Xaréu Beach',
        'Caminho de Beleza',
        'Peroba Beach',
      ],
      routeDirectionNote:
        'The tour heads along Maragogi’s north coast to the Peroba area, near the Pernambuco state border.',
      descriptions: [
        'A more complete experience for exploring Maragogi’s north coast.',
        'Enjoy three hours of beaches, scenic landscapes, and local landmarks, including Antunes, Xaréu, and Peroba.',
        'Ideal for discovering more places, enjoying the views, and taking memorable photos along the way.',
      ],
      highlights: [
        'Duration: 3 hours',
        'Up to 8 passengers',
        'Price: R$ 1,800.00 per boat',
        'Private tour',
        'Complete north coast itinerary',
      ],
      buttonLabel: 'Book the North Coast tour',
      whatsappGreeting:
        'Hello! I would like to book the Complete North Coast Private Tour (3 hours · up to 8 guests · R$ 1,800.00 per boat).',
    },
    'experiencia-maragogi-churrasco': {
      badge: 'VIP Experience + Barbecue',
      categoryLabel: 'Private',
      name: 'Complete Maragogi Experience with Barbecue',
      shortSubtitle: '5 hours at sea + panoramic tour + onboard barbecue and drinks',
      duration: '5 hours',
      capacityLabel: 'Up to 8 guests',
      priceUnitLabel: 'per tour',
      stops: [
        'Natural pools',
        'Moses Path',
        'Antunes Beach',
        'Xaréu Beach',
        'Caminho de Beleza',
        'Peroba Beach',
        'Maragogi Beach',
      ],
      panoramicOnly: {
        title: 'Panoramic tour of the pools and landmarks',
        notice:
          'Please note: These locations are viewed panoramically from nearby. Swimming stops are not allowed at these specific locations.',
        spots: [
          'Galés Pools',
          'Taocas Pools',
          'Barra Grande Pools',
          'Barretinha',
          'Croa de São Bento',
          'Japaratinga Pools',
        ],
      },
      bbqIncluded: {
        title: 'Onboard barbecue included',
        capacityNote: 'Barbecue and drinks package for up to 8 guests',
        items: [
          '1 picanha steak',
          'Brazilian sausage',
          '12 Heineken beers',
          '12 bottles of mineral water',
          '6 Coca-Cola soft drinks',
          'Charcoal',
          'Ice',
        ],
      },
      descriptions: [
        'Tô de Férias Turismo’s most complete experience.',
        'Spend five hours exploring Maragogi’s coastline, beautiful beaches, landmarks, and natural pools across different areas.',
        'The complete itinerary also includes an onboard barbecue, drinks, and everything you need for a special day with family or friends.',
      ],
      highlights: [
        'Duration: 5 hours',
        'Up to 8 passengers',
        'Price: R$ 2,700.00 per tour',
        'Barbecue and drinks for up to 8 guests',
        'Panoramic tour of natural pools and landmarks',
        'Private tour',
      ],
      buttonLabel: 'Book the complete experience',
      whatsappGreeting:
        'Hello! I would like to book the Complete Maragogi Experience with Barbecue (5 hours · up to 8 guests · R$ 2,700.00).',
    },
    'compartilhado-maragogi': {
      badge: 'Budget-Friendly · Per Person',
      categoryLabel: 'Shared',
      name: 'Maragogi Shared Tour',
      shortSubtitle: 'Enjoy the sea with an individual seat price',
      duration: '2 hours',
      capacityLabel: 'Subject to availability',
      priceUnitLabel: 'per person',
      stops: ['Moses Path', 'Antunes Beach', 'Natural pools'],
      descriptions: [
        'See Maragogi’s main landmarks and pay only for your individual seat.',
        'An affordable, convenient choice for couples, small families, and solo travelers who want to enjoy the sea, natural pools, and Moses Path without chartering an entire boat.',
        'Departures are scheduled daily around the tide table for calm seas, clear water, and the best experience.',
      ],
      highlights: [
        'Duration: 2 hours',
        'Individual price: R$ 120.00 per person',
        'Shared tour',
        'Route includes Moses Path, Antunes, and the natural pools',
      ],
      buttonLabel: 'Book an individual seat',
      whatsappGreeting:
        'Hello! I would like to check availability and book the Maragogi Shared Tour.',
    },
  },
  es: {
    'privativo-essencial': {
      badge: 'Privado Esencial',
      categoryLabel: 'Privado',
      name: 'Paseo Privado Esencial',
      shortSubtitle: 'Los 3 lugares emblemáticos de Maragogi en una lancha exclusiva',
      duration: '2 horas',
      capacityLabel: 'Hasta 8 personas',
      priceUnitLabel: 'por lancha',
      stops: ['Camino de Moisés', 'Playa de Antunes', 'Piscinas naturales'],
      descriptions: [
        'Un paseo privado ideal para conocer los principales lugares de Maragogi con exclusividad.',
        'A bordo de una lancha privada, disfruta del Camino de Moisés, la belleza de la playa de Antunes y las famosas piscinas naturales de Maragogi.',
        'Una experiencia perfecta para parejas, familias y grupos de amigos que quieren disfrutar del mar con comodidad y privacidad.',
      ],
      highlights: [
        'Duración: 2 horas',
        'Hasta 8 pasajeros',
        'Precio: R$ 1.100,00 por lancha',
        'Paseo privado',
        'Recorrido por el Camino de Moisés, Antunes y las piscinas naturales',
      ],
      buttonLabel: 'Reservar paseo privado',
      whatsappGreeting:
        '¡Hola! Quiero reservar el Paseo Privado Esencial (2 h · hasta 8 personas · R$ 1.100,00 por lancha).',
    },
    'privativo-litoral-norte': {
      badge: '6 paradas · Costa Norte',
      categoryLabel: 'Privado',
      name: 'Paseo Privado Completo por la Costa Norte',
      shortSubtitle: 'De Antunes y Xaréu hasta la playa de Peroba, junto a Pernambuco',
      duration: '3 horas',
      capacityLabel: 'Hasta 8 personas',
      priceUnitLabel: 'por lancha',
      stops: [
        'Piscinas naturales',
        'Camino de Moisés',
        'Playa de Antunes',
        'Playa de Xaréu',
        'Camino de Beleza',
        'Playa de Peroba',
      ],
      routeDirectionNote:
        'El paseo recorre la costa norte de Maragogi hasta la zona de Peroba, cerca de la frontera con Pernambuco.',
      descriptions: [
        'Una experiencia más completa para conocer la costa norte de Maragogi.',
        'Durante tres horas podrás disfrutar de playas, paisajes paradisíacos y lugares emblemáticos, como Antunes, Xaréu y Peroba.',
        'Ideal para conocer más lugares, disfrutar del paisaje y tomar fotos inolvidables durante el paseo.',
      ],
      highlights: [
        'Duración: 3 horas',
        'Hasta 8 pasajeros',
        'Precio: R$ 1.800,00 por lancha',
        'Paseo privado',
        'Recorrido completo por la costa norte',
      ],
      buttonLabel: 'Reservar Costa Norte',
      whatsappGreeting:
        '¡Hola! Quiero reservar el Paseo Privado Completo por la Costa Norte (3 h · hasta 8 personas · R$ 1.800,00 por lancha).',
    },
    'experiencia-maragogi-churrasco': {
      badge: 'Experiencia VIP + Barbacoa',
      categoryLabel: 'Privado',
      name: 'Experiencia Completa en Maragogi con Barbacoa',
      shortSubtitle: '5 horas de navegación + recorrido panorámico + barbacoa y bebidas a bordo',
      duration: '5 horas',
      capacityLabel: 'Hasta 8 personas',
      priceUnitLabel: 'por paseo',
      stops: [
        'Piscinas naturales',
        'Camino de Moisés',
        'Playa de Antunes',
        'Playa de Xaréu',
        'Camino de Beleza',
        'Playa de Peroba',
        'Playa de Maragogi',
      ],
      panoramicOnly: {
        title: 'Recorrido panorámico por piscinas y lugares emblemáticos',
        notice:
          'Importante: Estos lugares se visitan de forma panorámica, pasando cerca para conocerlos y contemplarlos. No se permite parar para bañarse en estos puntos.',
        spots: [
          'Piscinas de Galés',
          'Piscinas de Taocas',
          'Piscinas de Barra Grande',
          'Barretinha',
          'Croa de São Bento',
          'Piscinas de Japaratinga',
        ],
      },
      bbqIncluded: {
        title: 'Barbacoa a bordo incluida',
        capacityNote: 'Paquete de barbacoa y bebidas para hasta 8 personas',
        items: [
          '1 pieza de picanha',
          'Longaniza brasileña',
          '12 cervezas Heineken',
          '12 aguas minerales',
          '6 refrescos Coca-Cola',
          'Carbón',
          'Hielo',
        ],
      },
      descriptions: [
        'La experiencia más completa de Tô de Férias Turismo.',
        'Disfruta de cinco horas recorriendo la costa de Maragogi, sus playas paradisíacas, lugares emblemáticos y piscinas naturales de distintas zonas.',
        'Además del recorrido completo, incluye barbacoa a bordo, bebidas y todo lo necesario para pasar un día especial con amigos o familiares.',
      ],
      highlights: [
        'Duración: 5 horas',
        'Hasta 8 pasajeros',
        'Precio: R$ 2.700,00 por paseo',
        'Barbacoa y bebidas para hasta 8 personas',
        'Recorrido panorámico por piscinas naturales y lugares emblemáticos',
        'Paseo privado',
      ],
      buttonLabel: 'Reservar experiencia completa',
      whatsappGreeting:
        '¡Hola! Quiero reservar la Experiencia Completa en Maragogi con Barbacoa (5 h · hasta 8 personas · R$ 2.700,00).',
    },
    'compartilhado-maragogi': {
      badge: 'Económico · Por persona',
      categoryLabel: 'Compartido',
      name: 'Paseo Compartido en Maragogi',
      shortSubtitle: 'Disfruta del mar pagando un precio individual por plaza',
      duration: '2 horas',
      capacityLabel: 'Sujeto a disponibilidad',
      priceUnitLabel: 'por persona',
      stops: ['Camino de Moisés', 'Playa de Antunes', 'Piscinas naturales'],
      descriptions: [
        'Conoce los principales lugares de Maragogi y paga solo por tu plaza individual.',
        'Una opción económica y práctica para parejas, familias pequeñas y quienes viajan solos y quieren disfrutar del mar, las piscinas naturales y el Camino de Moisés sin alquilar una lancha completa.',
        'Las salidas se organizan diariamente según la tabla de mareas para disfrutar de aguas tranquilas y cristalinas.',
      ],
      highlights: [
        'Duración: 2 horas',
        'Precio individual: R$ 120,00 por persona',
        'Paseo compartido',
        'Recorrido por el Camino de Moisés, Antunes y las piscinas naturales',
      ],
      buttonLabel: 'Reservar una plaza',
      whatsappGreeting:
        '¡Hola! Quiero consultar la disponibilidad y reservar el Paseo Compartido en Maragogi.',
    },
  },
};

const BUGGY_TRANSLATIONS: Record<'en' | 'es', TourTranslations<BuggyTour>> = {
  en: {
    'buggy-litoral-norte': {
      badge: 'Most Popular · Classic',
      name: 'North Coast Buggy Tour',
      shortSubtitle: 'Maragogi’s 5 most famous beaches, palm groves, and swimming stops',
      duration: '2.5 to 3 hours',
      capacityLabel: 'Private for up to 4 guests',
      priceLabel: 'Ask for the price per buggy',
      stops: [
        'Barra Grande Beach (Moses Path)',
        'Burgalhau Beach',
        'Xaréu Beach',
        'Antunes Beach (Palm Grove)',
        'Ponta de Mangue Beach',
      ],
      descriptions: [
        'Maragogi’s most classic and sought-after buggy itinerary.',
        'Ride along the sand and palm groves of the north coast, with swimming stops in warm waters and photo opportunities among the palms and at the famous Antunes and Barra Grande signs.',
        'A fully private tour for your group (up to 4 passengers), with a licensed driver and flexible stops.',
      ],
      highlights: [
        'Fully private buggy for up to 4 passengers',
        '2.5 to 3 hours, including swimming stops',
        'Visit Moses Path and Antunes Beach',
        'Experienced, licensed driver',
      ],
      buttonLabel: 'Book the North Coast tour',
      whatsappGreeting:
        'Hello! I would like to ask about prices and book the North Coast Buggy Tour in Maragogi.',
    },
    'buggy-milagres': {
      badge: 'Full-Day Expedition',
      name: 'São Miguel dos Milagres Expedition',
      shortSubtitle: '12+ beaches, a ferry at Porto de Pedras, and the Ecological Route',
      duration: 'Full day (8 am–5 pm)',
      capacityLabel: 'Private for up to 4 guests',
      priceLabel: 'Ask for the price per buggy',
      stops: [
        'São Bento and Salgados beaches',
        'Aruanã viewpoint (Japaratinga)',
        'Barreiras do Boqueirão Beach',
        'Ferry crossing to Porto de Pedras',
        'Patacho and Laje beaches',
        'Porto da Rua (seaside lunch)',
        'São Miguel dos Milagres viewpoint',
      ],
      descriptions: [
        'The biggest and most unforgettable overland adventure along the Alagoas coast.',
        'Spend a full day exploring more than 12 preserved, beautiful beaches on the Coral Coast, crossing by ferry at Porto de Pedras and stopping at breathtaking viewpoints.',
        'Includes free time for lunch at charming Porto da Rua restaurants and a swim in the clear waters of Patacho Beach.',
      ],
      highlights: [
        'Full-day expedition (departure at 8 am, return at 5 pm)',
        'Historic ferry crossing at Porto de Pedras included',
        'Visit Patacho Beach, Laje, and Milagres',
        'Private buggy for up to 4 guests',
      ],
      buttonLabel: 'Book the Milagres expedition',
      whatsappGreeting:
        'Hello! I would like to ask about prices and book the buggy expedition to São Miguel dos Milagres.',
    },
    'quadriciclo-trilha': {
      badge: 'Adventure & Country Trail',
      name: 'Countryside ATV Trail',
      shortSubtitle: 'Adventure through the eucalyptus grove and historic Marrecas Farm',
      duration: '1.5 to 2 hours',
      capacityLabel: 'Up to 2 people per ATV',
      priceLabel: 'Ask for the price per ATV',
      stops: [
        'Trails through countryside valleys',
        'Natural freshwater spring (swimming)',
        'Historic Marrecas Farm',
        'Eucalyptus grove',
      ],
      descriptions: [
        'For anyone looking for excitement and a closer connection with Maragogi’s nature.',
        'Ride your own ATV safely along dirt roads, valleys, and lush Atlantic Forest, accompanied by an experienced guide throughout the route.',
        'Includes a refreshing swim at a natural freshwater spring and a visit to historic Marrecas Farm.',
      ],
      highlights: [
        'Drive yourself, with one passenger riding along',
        'Safety instructions and equipment included',
        'Refreshing swim at a freshwater spring',
        'Trail through native vegetation',
      ],
      buttonLabel: 'Book an ATV',
      whatsappGreeting:
        'Hello! I would like to ask about prices and book the ATV trail in Maragogi.',
    },
  },
  es: {
    'buggy-litoral-norte': {
      badge: 'Más popular · Clásico',
      name: 'Paseo en Buggy por la Costa Norte',
      shortSubtitle: 'Las 5 playas más famosas de Maragogi, cocoteros y paradas para bañarse',
      duration: '2 h 30 min a 3 horas',
      capacityLabel: 'Privado para hasta 4 personas',
      priceLabel: 'Consulta el precio por buggy',
      stops: [
        'Playa de Barra Grande (Camino de Moisés)',
        'Playa de Burgalhau',
        'Playa de Xaréu',
        'Playa de Antunes (Cocoteros)',
        'Playa de Ponta de Mangue',
      ],
      descriptions: [
        'El recorrido en buggy más clásico y deseado de Maragogi.',
        'Recorre la arena y los cocoteros de la costa norte, con paradas para bañarte en aguas cálidas y tomar fotos entre palmeras y junto a los famosos letreros de Antunes y Barra Grande.',
        'Un paseo totalmente privado para tu grupo (hasta 4 pasajeros), con conductor habilitado y paradas flexibles.',
      ],
      highlights: [
        'Buggy totalmente privado para hasta 4 pasajeros',
        'De 2 h 30 min a 3 horas, con paradas para bañarse',
        'Visita al Camino de Moisés y a la playa de Antunes',
        'Conductor experimentado y habilitado',
      ],
      buttonLabel: 'Reservar Costa Norte',
      whatsappGreeting:
        '¡Hola! Quiero consultar precios y reservar el Paseo en Buggy por la Costa Norte de Maragogi.',
    },
    'buggy-milagres': {
      badge: 'Expedición de día completo',
      name: 'Expedición a São Miguel dos Milagres',
      shortSubtitle: 'Más de 12 playas, ferry en Porto de Pedras y Ruta Ecológica',
      duration: 'Día completo (8:00–17:00)',
      capacityLabel: 'Privado para hasta 4 personas',
      priceLabel: 'Consulta el precio por buggy',
      stops: [
        'Playas de São Bento y Salgados',
        'Mirador Aruanã (Japaratinga)',
        'Playa de Barreiras do Boqueirão',
        'Cruce en ferry a Porto de Pedras',
        'Playas de Patacho y Laje',
        'Porto da Rua (almuerzo junto al mar)',
        'Mirador de São Miguel dos Milagres',
      ],
      descriptions: [
        'La aventura por tierra más larga e inolvidable de la costa de Alagoas.',
        'Pasa un día entero recorriendo más de 12 playas paradisíacas y preservadas de la Costa de los Corales, con cruce en ferry en Porto de Pedras y paradas en miradores impresionantes.',
        'Incluye tiempo libre para almorzar en restaurantes con encanto de Porto da Rua y bañarte en las aguas cristalinas de la playa de Patacho.',
      ],
      highlights: [
        'Expedición de día completo (salida a las 8:00 y regreso a las 17:00)',
        'Incluye el histórico cruce en ferry de Porto de Pedras',
        'Visita a las playas de Patacho y Laje y a Milagres',
        'Buggy privado para hasta 4 personas',
      ],
      buttonLabel: 'Reservar expedición a Milagres',
      whatsappGreeting:
        '¡Hola! Quiero consultar precios y reservar la expedición en buggy a São Miguel dos Milagres.',
    },
    'quadriciclo-trilha': {
      badge: 'Aventura y ruta rural',
      name: 'Ruta en cuatriciclo por el campo',
      shortSubtitle: 'Aventura por el bosque de eucaliptos y la histórica Fazenda Marrecas',
      duration: '1 h 30 min a 2 horas',
      capacityLabel: 'Hasta 2 personas por cuatriciclo',
      priceLabel: 'Consulta el precio por cuatriciclo',
      stops: [
        'Senderos por los valles rurales',
        'Manantial natural de agua dulce (baño)',
        'Histórica Fazenda Marrecas',
        'Bosque de eucaliptos',
      ],
      descriptions: [
        'Para quienes buscan emoción y contacto directo con la naturaleza de Maragogi.',
        'Conduce tu propio cuatriciclo con seguridad por caminos de tierra, valles y bosques de la Mata Atlántica, acompañado por un guía experimentado.',
        'Incluye una parada para bañarte en un manantial natural de agua dulce y una visita a la histórica Fazenda Marrecas.',
      ],
      highlights: [
        'Tú conduces, con un acompañante detrás',
        'Incluye instrucciones de seguridad y equipo',
        'Baño refrescante en un manantial de agua dulce',
        'Ruta entre vegetación nativa',
      ],
      buttonLabel: 'Reservar cuatriciclo',
      whatsappGreeting:
        '¡Hola! Quiero consultar precios y reservar la ruta en cuatriciclo por Maragogi.',
    },
  },
};

function localizeTour<T extends { id: string }>(
  tour: T,
  locale: LocaleCode,
  translations: Record<'en' | 'es', TourTranslations<T>>,
): T {
  if (locale === 'pt') return tour;
  const translation = translations[locale][tour.id];
  if (!translation) throw new Error(`Missing ${locale} tour translation: ${tour.id}`);
  return { ...tour, ...translation };
}

export function localizeBoatTour(tour: BoatTour, locale: LocaleCode): BoatTour {
  return localizeTour(tour, locale, BOAT_TRANSLATIONS);
}

export function localizeBuggyTour(tour: BuggyTour, locale: LocaleCode): BuggyTour {
  return localizeTour(tour, locale, BUGGY_TRANSLATIONS);
}
