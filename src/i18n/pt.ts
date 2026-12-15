/**
 * Dicionário de textos em Português (PT-BR).
 * Tô de Férias Turismo Maragogi.
 */
export interface TranslationDict {
  nav: {
    home: string;
    boatTours: string;
    buggyTours: string;
    tideTable: string;
    about: string;
    contact: string;
    cta: string;
    contactUs: string;
    chooseTour: string;
    whatsappBtn: string;
  };
  topbar: {
    tideToday: string;
    loading: string;
    tideHigh: string;
    tideLow: string;
    fallbackTide: string;
    seeTable: string;
  };
  weather: {
    clear: string;
    partly_cloudy: string;
    cloudy: string;
    fog: string;
    drizzle: string;
    rain: string;
    snow: string;
    storm: string;
  };
  tide: {
    months: readonly string[];
    weekdaysShort: readonly string[];
    legend: {
      goodTitle: string;
      goodDesc: string;
      midTitle: string;
      midDesc: string;
      highTitle: string;
      highDesc: string;
    };
  };
  footer: {
    description: string;
    linksTitle: string;
    toursTitle: string;
    contactTitle: string;
    rights: string;
  };
}

export const pt: TranslationDict = {
  nav: {
    home: 'Início',
    boatTours: 'Passeios de Lancha',
    buggyTours: 'Passeios de Buggy',
    tideTable: 'Tábua de Marés',
    about: 'Sobre Nós',
    contact: 'Contato',
    cta: 'Agendar no WhatsApp',
    contactUs: 'Fale Conosco',
    chooseTour: 'Escolher Meu Passeio',
    whatsappBtn: 'Falar no WhatsApp',
  },
  topbar: {
    tideToday: 'Maré hoje (Maragogi - AL):',
    loading: 'Carregando maré e clima de Maragogi...',
    tideHigh: 'Maré Alta',
    tideLow: 'Maré Baixa',
    fallbackTide: 'Consulte a tábua de marés atualizada',
    seeTable: 'Ver tábua completa',
  },
  weather: {
    clear: 'Céu limpo',
    partly_cloudy: 'Sol com nuvens',
    cloudy: 'Nublado',
    fog: 'Neblina',
    drizzle: 'Garoa',
    rain: 'Chuva',
    snow: 'Neve',
    storm: 'Tempestade',
  },
  tide: {
    months: [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ],
    weekdaysShort: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    legend: {
      goodTitle: 'Verde — Piscinas Naturais',
      goodDesc: 'Maré baixa em horário de sol. Melhor janela para explorar as piscinas naturais e o Caminho de Moisés.',
      midTitle: 'Âmbar — Maré Baixa Fora da Janela',
      midDesc: 'Maré baixa fora do horário ideal de sol ou altura para piscinas. Boa opção para passeio panorâmico pela orla.',
      highTitle: 'Coral — Maré Alta',
      highDesc: 'Nível mais elevado do mar. Ideal para navegação panorâmica pelas praias e banho em águas mais fundas.',
    },
  },
  footer: {
    description:
      'Passeios de lancha privativos e compartilhados pelas águas cristalinas de Maragogi, Alagoas — com atendimento próximo e roteiros transparentes.',
    linksTitle: 'Navegação',
    toursTitle: 'Nossos Passeios',
    contactTitle: 'Atendimento',
    rights: '© 2026 Tô de Férias Turismo Maragogi. Todos os direitos reservados.',
  },
};
