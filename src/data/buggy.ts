import { MEDIA_SLOTS, type MediaSlotConfig } from './media';

export interface BuggyTour {
  id: string;
  slug: string;
  orderNumber: string;
  badge: string;
  name: string;
  shortSubtitle: string;
  duration: string;
  capacityLabel: string;
  maxPeople: number;
  priceLabel: string;
  stops: string[];
  descriptions: string[];
  highlights: string[];
  buttonLabel: string;
  whatsappGreeting: string;
  media: MediaSlotConfig;
  featured?: boolean;
}

export const BUGGY_TOURS: BuggyTour[] = [
  {
    id: 'buggy-litoral-norte',
    slug: 'passeio-buggy-litoral-norte',
    orderNumber: '01',
    badge: 'Mais Popular · Clássico',
    name: 'Passeio de Buggy Litoral Norte',
    shortSubtitle: 'As 5 praias mais famosas de Maragogi, coqueirais e paradas para banho',
    duration: '2h30 a 3 horas',
    capacityLabel: 'Privativo para até 4 pessoas',
    maxPeople: 4,
    priceLabel: 'Consulte valor por buggy',
    stops: [
      'Praia de Barra Grande (Caminho de Moisés)',
      'Praia de Burgalhau',
      'Praia do Xaréu',
      'Praia de Antunes (Coqueiros)',
      'Praia de Ponta de Mangue',
    ],
    descriptions: [
      'O roteiro de buggy mais clássico e desejado de Maragogi.',
      'Percorra a faixa de areia e os coqueirais do litoral norte com paradas estratégicas para banho de mar em águas mornas, fotos no coração de coqueiros e nos famosos letreiros de Antunes e Barra Grande.',
      'O passeio é 100% privativo para o seu grupo (até 4 passageiros), conduzido por bugueiro credenciado com paradas flexíveis.',
    ],
    highlights: [
      'Buggy 100% privativo para até 4 passageiros',
      'Duração de 2h30 a 3 horas com paradas para banho',
      'Visita ao Caminho de Moisés e Praia de Antunes',
      'Bugueiro experiente e credenciado',
    ],
    buttonLabel: 'Reservar Litoral Norte',
    whatsappGreeting:
      'Olá! Gostaria de consultar valores e reservar o Passeio de Buggy Litoral Norte em Maragogi.',
    media: MEDIA_SLOTS.buggyNorte,
    featured: true,
  },
  {
    id: 'buggy-milagres',
    slug: 'expedicao-buggy-milagres',
    orderNumber: '02',
    badge: '👑 Expedição Dia Todo',
    name: 'Expedição São Miguel dos Milagres',
    shortSubtitle: 'Mais de 12 praias, balsa em Porto de Pedras e Rota Ecológica dos Milagres',
    duration: 'Dia Todo (08h às 17h)',
    capacityLabel: 'Privativo para até 4 pessoas',
    maxPeople: 4,
    priceLabel: 'Consulte valor por buggy',
    stops: [
      'Praias de São Bento e Salgados',
      'Mirante Aruanã (Japaratinga)',
      'Praia de Barreiras do Boqueirão',
      'Travessia de Balsa para Porto de Pedras',
      'Praia do Patacho & Praia da Laje',
      'Porto da Rua (Almoço à beira-mar)',
      'Mirante de São Miguel dos Milagres',
    ],
    descriptions: [
      'A maior e mais inesquecível aventura por terra do litoral de Alagoas.',
      'Um dia inteiro percorrendo mais de 12 praias paradisíacas e preservadas da Costa dos Corais, com travessia de balsa em Porto de Pedras e paradas em mirantes de tirar o fôlego.',
      'Inclui tempo livre para almoço em restaurantes charmosos de Porto da Rua e banho de mar nas águas cristalinas da Praia do Patacho.',
    ],
    highlights: [
      'Expedição de dia inteiro (saída 08h e retorno 17h)',
      'Travessia histórica de balsa em Porto de Pedras inclusa',
      'Visita à Praia do Patacho, Laje e Milagres',
      'Buggy privativo exclusivo para até 4 pessoas',
    ],
    buttonLabel: 'Reservar Expedição Milagres',
    whatsappGreeting:
      'Olá! Gostaria de consultar valores e reservar a Expedição de Buggy para São Miguel dos Milagres.',
    media: MEDIA_SLOTS.buggyMilagres,
  },
  {
    id: 'quadriciclo-trilha',
    slug: 'trilha-quadriciclo-maragogi',
    orderNumber: '03',
    badge: 'Aventura & Trilha Rural',
    name: 'Trilha de Quadriciclo na Zona Rural',
    shortSubtitle: 'Adrenalina e natureza pelo Bosque dos Eucaliptos e Fazenda Marrecas',
    duration: '1h30 a 2 horas',
    capacityLabel: 'Até 2 pessoas por quadriciclo',
    maxPeople: 2,
    priceLabel: 'Consulte valor por quadriciclo',
    stops: [
      'Trilha pelos vales da zona rural',
      'Bica de Água Doce Natural (Banho)',
      'Histórica Fazenda Marrecas',
      'Bosque dos Eucaliptos',
    ],
    descriptions: [
      'Para quem busca emoção e contato direto com a natureza de Maragogi.',
      'Pilote seu próprio quadriciclo com toda a segurança por estradas de terra, vales e bosques exuberantes da Mata Atlântica com guia experiente acompanhando todo o percurso.',
      'Inclui parada deliciosa para banho refrescante na bica de água doce natural e passagem pela histórica Fazenda Marrecas.',
    ],
    highlights: [
      'Você mesmo pilota (com acompanhante na garupa)',
      'Instruções de segurança e equipamentos inclusos',
      'Banho refrescante em bica de água doce',
      'Trilha em meio à vegetação nativa',
    ],
    buttonLabel: 'Reservar Quadriciclo',
    whatsappGreeting:
      'Olá! Gostaria de consultar valores e reservar a Trilha de Quadriciclo em Maragogi.',
    media: MEDIA_SLOTS.quadricicloTrilha,
  },
];

export const BUGGY_FAQS = [
  {
    question: 'Quantas pessoas cabem no Buggy e no Quadriciclo?',
    answer:
      'O Buggy é 100% privativo para até 4 passageiros mais o bugueiro credenciado. Já o Quadriciclo comporta até 2 pessoas (o piloto e um acompanhante na garupa).',
  },
  {
    question: 'O passeio de buggy depende da tábua de marés?',
    answer:
      'Sim, principalmente para aproveitar o Caminho de Moisés e a faixa de areia larga de praias como Antunes e Barra Grande na maré baixa. Nossa equipe orienta você com o melhor horário de saída no momento da reserva.',
  },
  {
    question: 'Onde acontece o embarque para o passeio de buggy?',
    answer:
      'Buscamos você diretamente na sua pousada, hotel ou casa de temporada em Maragogi, ou em um ponto de encontro combinado na orla principal, com total comodidade.',
  },
  {
    question: 'Crianças e idosos podem fazer o passeio de buggy?',
    answer:
      'Com certeza! Os bugueiros credenciados realizam o passeio com direção defensiva, segura e tranquila, adaptando o ritmo conforme a preferência da família.',
  },
  {
    question: 'Como funciona a opção de fotos e drone?',
    answer:
      'Durante o passeio de buggy, é possível contratar cobertura audiovisual com filmagens aéreas de drone em 4K e fotos profissionais no Caminho de Moisés e coqueirais. Consulte a disponibilidade ao falar no WhatsApp.',
  },
];
