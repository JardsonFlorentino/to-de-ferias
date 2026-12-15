import { MEDIA_SLOTS, type MediaSlotConfig } from './media';

export type TourCategory = 'privativo' | 'compartilhado';

export interface BoatTour {
  id: string;
  slug: string;
  orderNumber: string;
  badge: string;
  category: TourCategory;
  categoryLabel: string;
  name: string;
  shortSubtitle: string;
  duration: string;
  capacityLabel: string;
  maxPeople: number;
  pricingMode: 'per_boat' | 'per_person';
  priceBRL: number;
  priceUnitLabel: string;
  stops: string[];
  routeDirectionNote?: string;
  panoramicOnly?: {
    title: string;
    notice: string;
    spots: string[];
  };
  bbqIncluded?: {
    title: string;
    capacityNote: string;
    items: string[];
  };
  descriptions: string[];
  highlights: string[];
  buttonLabel: string;
  whatsappGreeting: string;
  media: MediaSlotConfig;
  featured?: boolean;
}

export const BOAT_TOURS: BoatTour[] = [
  {
    id: 'privativo-essencial',
    slug: 'passeio-privativo-essencial',
    orderNumber: '01',
    badge: 'Clássico Privativo',
    category: 'privativo',
    categoryLabel: 'Privativo',
    name: 'Passeio Privativo Essencial',
    shortSubtitle: 'Os 3 cartões-postais clássicos de Maragogi em lancha exclusiva',
    duration: '2 horas',
    capacityLabel: 'Até 8 pessoas',
    maxPeople: 8,
    pricingMode: 'per_boat',
    priceBRL: 1100,
    priceUnitLabel: 'por lancha',
    stops: ['Caminho de Moisés', 'Praia de Antunes', 'Piscinas naturais'],
    descriptions: [
      'Um passeio privativo ideal para quem deseja conhecer os principais cartões-postais de Maragogi em uma experiência exclusiva.',
      'A bordo de uma lancha privativa, você poderá contemplar o Caminho de Moisés, a beleza da Praia de Antunes e as famosas piscinas naturais de Maragogi.',
      'Uma experiência perfeita para casais, famílias e grupos de amigos que desejam aproveitar o mar com conforto e exclusividade.',
    ],
    highlights: [
      'Duração: 2 horas',
      'Até 8 passageiros',
      'Valor: R$ 1.100,00 por lancha',
      'Passeio privativo',
      'Roteiro com Caminho de Moisés, Antunes e piscinas naturais',
    ],
    buttonLabel: 'Reservar passeio privativo',
    whatsappGreeting:
      'Olá! Gostaria de reservar o Passeio Privativo Essencial (2h · até 8 pessoas · R$ 1.100,00 por lancha).',
    media: MEDIA_SLOTS.tourEssencial,
  },
  {
    id: 'privativo-litoral-norte',
    slug: 'passeio-privativo-litoral-norte',
    orderNumber: '02',
    badge: '6 Paradas · Litoral Norte',
    category: 'privativo',
    categoryLabel: 'Privativo',
    name: 'Passeio Privativo Litoral Norte Completo',
    shortSubtitle: 'De Antunes e Xaréu até a Praia de Peroba na divisa com Pernambuco',
    duration: '3 horas',
    capacityLabel: 'Até 8 pessoas',
    maxPeople: 8,
    pricingMode: 'per_boat',
    priceBRL: 1800,
    priceUnitLabel: 'por lancha',
    stops: [
      'Piscinas naturais',
      'Caminho de Moisés',
      'Praia de Antunes',
      'Praia de Xaréu',
      'Caminho de Beleza',
      'Praia de Peroba',
    ],
    routeDirectionNote:
      'O passeio segue em direção ao litoral norte de Maragogi, chegando até a região de Peroba, próxima à divisa com Pernambuco.',
    descriptions: [
      'Uma experiência mais completa para conhecer o litoral norte de Maragogi.',
      'Durante 3 horas de passeio, o cliente poderá apreciar diferentes praias, paisagens paradisíacas e pontos turísticos da região, incluindo Antunes, Xaréu e Peroba.',
      'Ideal para quem deseja conhecer mais lugares, aproveitar o visual e registrar fotos incríveis durante o passeio.',
    ],
    highlights: [
      'Duração: 3 horas',
      'Até 8 passageiros',
      'Valor: R$ 1.800,00 por lancha',
      'Passeio privativo',
      'Roteiro completo pelo litoral norte',
    ],
    buttonLabel: 'Reservar litoral norte',
    whatsappGreeting:
      'Olá! Gostaria de reservar o Passeio Privativo Litoral Norte Completo (3h · até 8 pessoas · R$ 1.800,00 por lancha).',
    media: MEDIA_SLOTS.tourLitoralNorte,
  },
  {
    id: 'experiencia-maragogi-churrasco',
    slug: 'experiencia-maragogi-completa-churrasco',
    orderNumber: '03',
    badge: 'Experiência VIP + Churrasco',
    category: 'privativo',
    categoryLabel: 'Privativo',
    name: 'Experiência Maragogi Completa com Churrasco',
    shortSubtitle: '5 horas de navegação completa + tour panorâmico + churrasco e bebidas a bordo',
    duration: '5 horas',
    capacityLabel: 'Até 8 pessoas',
    maxPeople: 8,
    pricingMode: 'per_boat',
    priceBRL: 2700,
    priceUnitLabel: 'por passeio',
    stops: [
      'Piscinas naturais',
      'Caminho de Moisés',
      'Praia de Antunes',
      'Praia de Xaréu',
      'Caminho de Beleza',
      'Praia de Peroba',
      'Praia de Maragogi',
    ],
    panoramicOnly: {
      title: 'Tour panorâmico pelas piscinas e pontos turísticos',
      notice:
        'Importante: Esses pontos são visitados apenas de forma panorâmica, passando próximo para conhecer e contemplar. Não é permitido parar para banho nesses locais específicos.',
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
      title: 'Churrasco a bordo incluso',
      capacityNote: 'Pacote de churrasco e bebidas incluso para até 8 pessoas',
      items: [
        '1 peça de picanha',
        'Linguiça toscana',
        '12 cervejas Heineken',
        '12 águas minerais',
        '6 refrigerantes Coca-Cola',
        'Carvão',
        'Gelo',
      ],
    },
    descriptions: [
      'A experiência mais completa da Tô de Férias Turismo.',
      'São 5 horas navegando pelo litoral de Maragogi, conhecendo praias paradisíacas, pontos turísticos e piscinas naturais de diferentes regiões.',
      'Além do roteiro completo, o passeio conta com churrasco a bordo, bebidas e toda a estrutura para transformar o dia em uma experiência especial com amigos ou família.',
    ],
    highlights: [
      'Duração: 5 horas',
      'Até 8 passageiros',
      'Valor: R$ 2.700,00 por passeio',
      'Churrasco e bebidas inclusos para até 8 pessoas',
      'Tour panorâmico pelas piscinas naturais e pontos turísticos',
      'Passeio privativo',
    ],
    buttonLabel: 'Reservar experiência completa',
    whatsappGreeting:
      'Olá! Gostaria de reservar a Experiência Maragogi Completa com Churrasco (5h · até 8 pessoas · R$ 2.700,00).',
    media: MEDIA_SLOTS.tourExperienciaChurrasco,
    featured: true,
  },
  {
    id: 'compartilhado-maragogi',
    slug: 'passeio-compartilhado-maragogi',
    orderNumber: '04',
    badge: 'Econômico · Por Pessoa',
    category: 'compartilhado',
    categoryLabel: 'Compartilhado',
    name: 'Passeio Compartilhado Maragogi',
    shortSubtitle: 'Ideal para quem quer aproveitar o mar pagando valor individual por vaga',
    duration: '2 horas',
    capacityLabel: 'Conforme vagas disponíveis',
    maxPeople: 8,
    pricingMode: 'per_person',
    priceBRL: 120,
    priceUnitLabel: 'por pessoa',
    stops: ['Caminho de Moisés', 'Praia de Antunes', 'Piscinas naturais'],
    descriptions: [
      'Conheça os principais cartões-postais de Maragogi pagando apenas o valor individual por pessoa.',
      'Uma opção econômica e prática para casais, famílias pequenas e quem viaja sozinho aproveitar o mar, as piscinas naturais e o Caminho de Moisés sem precisar fretar uma lancha inteira.',
      'As saídas são organizadas diariamente de acordo com a tábua de marés para garantir mar calmo, água cristalina e a melhor experiência.',
    ],
    highlights: [
      'Duração: 2 horas',
      'Valor individual: R$ 120,00 por pessoa',
      'Passeio compartilhado',
      'Roteiro com Caminho de Moisés, Antunes e piscinas naturais',
    ],
    buttonLabel: 'Reservar por pessoa',
    whatsappGreeting:
      'Olá! Gostaria de consultar vagas e reservar o Passeio Compartilhado Maragogi.',
    media: MEDIA_SLOTS.tourCompartilhado,
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}
