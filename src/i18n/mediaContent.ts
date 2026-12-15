import type { MediaSlotConfig } from '../data/media';
import type { LocaleCode } from './I18nContext';

type MediaText = Pick<MediaSlotConfig, 'alt' | 'title' | 'subtitle'>;

export interface StopCardItem {
  id: string;
  name: string;
  region: string;
  includedIn: string;
  description: string;
  media: MediaSlotConfig;
}

type StopCardText = Omit<StopCardItem, 'id' | 'media'>;

const MEDIA_TRANSLATIONS: Record<'en' | 'es', Record<string, MediaText>> = {
  en: {
    'hero-main': {
      alt: 'Aerial view of Maragogi’s reefs and crystal-clear waters',
      title: 'Maragogi your way',
      subtitle: 'Crystal-clear waters, reefs, and sandbars',
    },
    'category-lanchas': {
      alt: 'Speedboat tours in the clear waters of Maragogi',
      title: 'Speedboat Tours',
      subtitle: 'Private, North Coast, Onboard BBQ, and Shared',
    },
    'category-buggy': {
      alt: 'Buggy tour along the beaches of Maragogi',
      title: 'Buggy Tours',
      subtitle: 'Beaches, palm groves, and coastal viewpoints',
    },
    'buggy-hero': {
      alt: 'Buggy tour along Maragogi’s beaches and palm groves',
      title: 'Buggy Tours in Maragogi',
      subtitle: 'Adventure across the prettiest beaches in Alagoas',
    },
    'buggy-norte': {
      alt: 'North Coast Buggy Tour in Maragogi',
      title: 'North Coast Route',
      subtitle: 'Barra Grande, Burgalhau, Xaréu, Antunes, and Ponta de Mangue',
    },
    'buggy-milagres': {
      alt: 'Buggy expedition to São Miguel dos Milagres and the Ecological Route',
      title: 'São Miguel dos Milagres Expedition',
      subtitle: '12+ beaches, Porto de Pedras ferry, and panoramic viewpoints',
    },
    'quadriciclo-trilha': {
      alt: 'ATV trail through the eucalyptus grove and Marrecas Farm',
      title: 'Countryside ATV Trail',
      subtitle: 'Adventure, freshwater spring, and nature in Maragogi',
    },
    'tour-essencial': {
      alt: 'Essential Private Tour at Moses Path and the Natural Pools',
      title: 'Essential Private',
      subtitle: 'Moses Path · Antunes · Natural Pools',
    },
    'tour-litoral-norte': {
      alt: 'Complete North Coast Private Tour up to Peroba Beach',
      title: 'Complete North Coast',
      subtitle: '6 stops from Antunes to Peroba',
    },
    'tour-experiencia-churrasco': {
      alt: 'Complete Maragogi Experience with a 5-hour onboard barbecue',
      title: 'Complete Experience + BBQ',
      subtitle: '5 hours · Panoramic tour + BBQ included',
    },
    'tour-compartilhado': {
      alt: 'Shared Maragogi Tour to the natural pools and sandbars',
      title: 'Shared Tour',
      subtitle: 'R$ 120.00 per person · 2 hours',
    },
    'about-boat': {
      alt: 'Coral Coast and natural pools of Maragogi',
      title: 'Tô de Férias Turismo',
      subtitle: 'Boat and land experiences in Maragogi',
    },
    'stop-moises': {
      alt: 'Moses Path in Maragogi at low tide',
      title: 'Moses Path',
      subtitle: 'Offshore sandbar',
    },
    'stop-antunes': {
      alt: 'Turquoise waters of Antunes Beach and reefs',
      title: 'Antunes Beach',
      subtitle: 'Palm grove and turquoise sea',
    },
    'stop-piscinas': {
      alt: 'Crystal-clear natural pools of Maragogi',
      title: 'Natural Pools',
      subtitle: 'Snorkeling with colorful fish',
    },
    'stop-xareu': {
      alt: 'Clear waters at Xaréu Beach in Maragogi',
      title: 'Xaréu Beach',
      subtitle: 'Calm-water cove',
    },
    'stop-beleza': {
      alt: 'Caminho de Beleza on Maragogi’s north coast',
      title: 'Caminho de Beleza',
      subtitle: 'Sandbars and shallow clear waters',
    },
    'stop-peroba': {
      alt: 'Peroba Beach on the Alagoas and Pernambuco border',
      title: 'Peroba Beach',
      subtitle: 'Toward the Pernambuco border',
    },
    'gallery-01': {
      alt: 'Aerial view of the natural pools between Maragogi’s reefs',
      title: 'Maragogi Natural Pools',
      subtitle: 'Crystal-clear water at low tide',
    },
    'gallery-02': {
      alt: 'Aerial view of Moses Path at low tide',
      title: 'Moses Path',
      subtitle: 'Offshore sandbar in open sea',
    },
    'gallery-03': {
      alt: 'Snorkeling with colorful fish at Maragogi’s reefs',
      title: 'Snorkeling with Fish',
      subtitle: 'Experience in transparent waters',
    },
    'gallery-04': {
      alt: 'Relaxing swim in the warm emerald waters of Maragogi',
      title: 'Warm, Clear Waters',
      subtitle: 'A natural paradise in Alagoas',
    },
    'gallery-05': {
      alt: 'Underwater moment at Maragogi’s coral reefs',
      title: 'Unforgettable Photos',
      subtitle: 'Incredible memories during the tour',
    },
    'gallery-06': {
      alt: 'Sandbars and turquoise sea on the north coast',
      title: 'Maragogi’s North Coast',
      subtitle: 'Sailing toward Peroba',
    },
    'buggy-gal-01': {
      alt: 'Buggy tour through the palm groves of Maragogi',
      title: 'Maragogi Palm Groves',
      subtitle: 'Paradise scenery by the sea',
    },
    'buggy-gal-02': {
      alt: 'Buggy at Antunes Beach and photo signs',
      title: 'Antunes Beach',
      subtitle: 'Must-see photo stops',
    },
    'buggy-gal-03': {
      alt: 'Viewpoints of Japaratinga and the Coral Coast',
      title: 'Panoramic Viewpoints',
      subtitle: 'Spectacular views of the Alagoas coast',
    },
    'buggy-gal-04': {
      alt: 'Buggy along Barra Grande shoreline and Moses Path',
      title: 'Barra Grande & Moses Path',
      subtitle: 'Easy, safe access at low tide',
    },
    'buggy-gal-05': {
      alt: 'Patacho Beach and the Milagres Ecological Route',
      title: 'Milagres Ecological Route',
      subtitle: 'Wild, preserved beaches',
    },
    'buggy-gal-06': {
      alt: 'Family fun and adventure on a buggy tour',
      title: 'Family Moments',
      subtitle: 'Fun for all ages',
    },
  },
  es: {
    'hero-main': {
      alt: 'Vista aérea de los arrecifes y aguas cristalinas de Maragogi',
      title: 'Maragogi a tu manera',
      subtitle: 'Aguas cristalinas, arrecifes y bancos de arena',
    },
    'category-lanchas': {
      alt: 'Paseos en lancha por las aguas transparentes de Maragogi',
      title: 'Paseos en Lancha',
      subtitle: 'Privados, Costa Norte, Barbacoa a bordo y Compartido',
    },
    'category-buggy': {
      alt: 'Paseo en buggy por las playas de Maragogi',
      title: 'Paseo en Buggy',
      subtitle: 'Playas, cocoteros y miradores por la costa',
    },
    'buggy-hero': {
      alt: 'Paseo en buggy por las playas y cocoteros de Maragogi',
      title: 'Paseo en Buggy en Maragogi',
      subtitle: 'Aventura por las playas más bonitas de Alagoas',
    },
    'buggy-norte': {
      alt: 'Paseo en Buggy por la Costa Norte en Maragogi',
      title: 'Ruta Costa Norte',
      subtitle: 'Barra Grande, Burgalhau, Xaréu, Antunes y Ponta de Mangue',
    },
    'buggy-milagres': {
      alt: 'Expedición en buggy a São Miguel dos Milagres y la Ruta Ecológica',
      title: 'Expedición São Miguel dos Milagres',
      subtitle: 'Más de 12 playas, ferry en Porto de Pedras y miradores panorámicos',
    },
    'quadriciclo-trilha': {
      alt: 'Ruta en cuatriciclo por el bosque de eucaliptos y Fazenda Marrecas',
      title: 'Ruta en Cuatriciclo por el Campo',
      subtitle: 'Aventura, manantial de agua dulce y naturaleza en Maragogi',
    },
    'tour-essencial': {
      alt: 'Paseo Privado Esencial en el Camino de Moisés y Piscinas Naturales',
      title: 'Privado Esencial',
      subtitle: 'Camino de Moisés · Antunes · Piscinas Naturales',
    },
    'tour-litoral-norte': {
      alt: 'Paseo Privado Costa Norte Completo hasta la Playa de Peroba',
      title: 'Costa Norte Completo',
      subtitle: '6 paradas desde Antunes hasta Peroba',
    },
    'tour-experiencia-churrasco': {
      alt: 'Experiencia Maragogi Completa con barbacoa a bordo de 5 horas',
      title: 'Experiencia Completa + Barbacoa',
      subtitle: '5 horas · Recorrido panorámico + Barbacoa incluida',
    },
    'tour-compartilhado': {
      alt: 'Paseo Compartido Maragogi en piscinas naturales y bancos de arena',
      title: 'Paseo Compartido',
      subtitle: 'R$ 120,00 por persona · 2 horas',
    },
    'about-boat': {
      alt: 'Costa de los Corales y piscinas naturales de Maragogi',
      title: 'Tô de Férias Turismo',
      subtitle: 'Experiencias náuticas y terrestres en Maragogi',
    },
    'stop-moises': {
      alt: 'Camino de Moisés en Maragogi con marea baja',
      title: 'Camino de Moisés',
      subtitle: 'Banco de arena en mar abierto',
    },
    'stop-antunes': {
      alt: 'Aguas turquesas de la Playa de Antunes y arrecifes',
      title: 'Playa de Antunes',
      subtitle: 'Cocoteros y mar turquesa',
    },
    'stop-piscinas': {
      alt: 'Piscinas naturales cristalinas de Maragogi',
      title: 'Piscinas Naturales',
      subtitle: 'Buceo con peces de colores',
    },
    'stop-xareu': {
      alt: 'Aguas transparentes en la Playa de Xaréu en Maragogi',
      title: 'Playa de Xaréu',
      subtitle: 'Ensenada de aguas tranquilas',
    },
    'stop-beleza': {
      alt: 'Caminho de Beleza en la costa norte de Maragogi',
      title: 'Caminho de Beleza',
      subtitle: 'Bancos de arena y aguas claras',
    },
    'stop-peroba': {
      alt: 'Playa de Peroba en el límite entre Alagoas y Pernambuco',
      title: 'Playa de Peroba',
      subtitle: 'Rumbo al límite con Pernambuco',
    },
    'gallery-01': {
      alt: 'Vista aérea de las piscinas naturales entre los arrecifes de Maragogi',
      title: 'Piscinas Naturales de Maragogi',
      subtitle: 'Aguas cristalinas con marea baja',
    },
    'gallery-02': {
      alt: 'Camino de Moisés visto desde arriba con marea baja',
      title: 'Camino de Moisés',
      subtitle: 'Banco de arena en mar abierto',
    },
    'gallery-03': {
      alt: 'Snorkel con peces de colores en los arrecifes de Maragogi',
      title: 'Snorkel con Peces',
      subtitle: 'Experiencia en aguas transparentes',
    },
    'gallery-04': {
      alt: 'Baño relajante en las aguas cálidas y verdes de Maragogi',
      title: 'Aguas Cálidas y Claras',
      subtitle: 'Un paraíso natural en Alagoas',
    },
    'gallery-05': {
      alt: 'Fotografía submarina en los arrecifes de coral de Maragogi',
      title: 'Recuerdos Inolvidables',
      subtitle: 'Fotos increíbles durante el paseo',
    },
    'gallery-06': {
      alt: 'Bancos de arena y mar azul turquesa en la costa norte',
      title: 'Costa Norte de Maragogi',
      subtitle: 'Navegación rumbo a Peroba',
    },
    'buggy-gal-01': {
      alt: 'Paseo en buggy por los cocoteros de Maragogi',
      title: 'Cocoteros de Maragogi',
      subtitle: 'Paisajes paradisíacos junto al mar',
    },
    'buggy-gal-02': {
      alt: 'Buggy en la Playa de Antunes y letreros',
      title: 'Playa de Antunes',
      subtitle: 'Paradas imperdibles para fotos',
    },
    'buggy-gal-03': {
      alt: 'Miradores de Japaratinga y Costa de los Corales',
      title: 'Miradores Panorámicos',
      subtitle: 'Vista espectacular de la costa alagoana',
    },
    'buggy-gal-04': {
      alt: 'Buggy en la orilla de Barra Grande y Camino de Moisés',
      title: 'Barra Grande y Moisés',
      subtitle: 'Acceso fácil y seguro con marea baja',
    },
    'buggy-gal-05': {
      alt: 'Playa de Patacho y Ruta de los Milagres',
      title: 'Ruta Ecológica de Milagres',
      subtitle: 'Playas vírgenes y preservadas',
    },
    'buggy-gal-06': {
      alt: 'Alegría y aventura en familia en el buggy',
      title: 'Momentos en Familia',
      subtitle: 'Diversión para todas las edades',
    },
  },
};

const STOP_CARD_TRANSLATIONS: Record<'en' | 'es', Record<string, StopCardText>> = {
  en: {
    'caminho-de-moises': {
      name: 'Moses Path',
      region: 'Barra Grande · Maragogi',
      includedIn: 'All 4 tours',
      description:
        'A sandbar that appears at low tide, letting you walk out into the sea surrounded by calm, crystal-clear waters.',
    },
    'praia-de-antunes': {
      name: 'Antunes Beach',
      region: 'North Coast · Maragogi',
      includedIn: 'All 4 tours',
      description:
        'A famous postcard spot with coconut palms leaning over a turquoise sea and warm water perfect for swimming and photos.',
    },
    'piscinas-naturais': {
      name: 'Natural Pools',
      region: 'Maragogi Reefs',
      includedIn: 'All 4 tours',
      description:
        'Natural aquariums sheltered by coral reefs where you can snorkel right beside colorful fish.',
    },
    'praia-do-xareu': {
      name: 'Xaréu Beach',
      region: 'North Coast · Maragogi',
      includedIn: 'North Coast & BBQ tours',
      description:
        'A quiet cove with serene water and unspoiled scenery, ideal for relaxing and enjoying the north coast’s calm pace.',
    },
    'caminho-de-beleza': {
      name: 'Caminho de Beleza',
      region: 'North Coast Route',
      includedIn: 'North Coast & BBQ tours',
      description:
        'A scenic stretch of navigation between sandbars and shallow waters shifting from emerald green to turquoise blue.',
    },
    'praia-de-peroba': {
      name: 'Peroba Beach',
      region: 'AL / PE Border',
      includedIn: 'North Coast & BBQ tours',
      description:
        'Maragogi’s northern tip near the Pernambuco border, featuring shallow water, reefs, and idyllic coastal scenery.',
    },
  },
  es: {
    'caminho-de-moises': {
      name: 'Camino de Moisés',
      region: 'Barra Grande · Maragogi',
      includedIn: 'Todos los 4 paseos',
      description:
        'Banco de arena que aparece con la marea baja y permite caminar mar adentro rodeado de aguas tranquilas y cristalinas.',
    },
    'praia-de-antunes': {
      name: 'Playa de Antunes',
      region: 'Costa Norte · Maragogi',
      includedIn: 'Todos los 4 paseos',
      description:
        'Postal famosa por sus cocoteros sobre el mar azul turquesa y sus aguas cálidas, perfectas para nadar y tomar fotos.',
    },
    'piscinas-naturais': {
      name: 'Piscinas Naturales',
      region: 'Arrecifes de Maragogi',
      includedIn: 'Todos los 4 paseos',
      description:
        'Acuarios naturales protegidos por arrecifes de coral donde puedes hacer snorkel junto a peces de colores.',
    },
    'praia-do-xareu': {
      name: 'Playa de Xaréu',
      region: 'Costa Norte · Maragogi',
      includedIn: 'Paseos Costa Norte y Barbacoa',
      description:
        'Ensenada tranquila de aguas serenas y paisaje preservado, ideal para relajarse y disfrutar del ritmo calmo de la costa norte.',
    },
    'caminho-de-beleza': {
      name: 'Caminho de Beleza',
      region: 'Ruta Costa Norte',
      includedIn: 'Paseos Costa Norte y Barbacoa',
      description:
        'Tramo escénico de navegación entre bancos de arena y aguas poco profundas en tonos de verde esmeralda a azul turquesa.',
    },
    'praia-de-peroba': {
      name: 'Playa de Peroba',
      region: 'Límite AL / PE',
      includedIn: 'Paseos Costa Norte y Barbacoa',
      description:
        'Extremo norte de Maragogi, cerca del límite con Pernambuco, con mar poco profundo, arrecifes y paisaje paradisíaco.',
    },
  },
};

export function localizeMediaSlot(media: MediaSlotConfig, locale: LocaleCode): MediaSlotConfig {
  if (locale === 'pt') return media;
  const translation = MEDIA_TRANSLATIONS[locale][media.id];
  if (!translation) return media;
  return { ...media, ...translation };
}

export function localizeStopCard(stop: StopCardItem, locale: LocaleCode): StopCardItem {
  if (locale === 'pt') return stop;
  const translation = STOP_CARD_TRANSLATIONS[locale][stop.id];
  const localizedMedia = localizeMediaSlot(stop.media, locale);
  if (!translation) return { ...stop, media: localizedMedia };
  return { ...stop, ...translation, media: localizedMedia };
}
