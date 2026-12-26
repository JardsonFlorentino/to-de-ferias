export interface MediaSlotConfig {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  theme: 'lagoon' | 'sandbar' | 'palm' | 'sunset' | 'reef' | 'boat';
  hintPath: string;
  objectPosition?: string;
}

/**
 * Mapeamento central de fotos do site.
 * Basta substituir os arquivos em `public/images/...` pelas fotos oficiais da Tô de Férias.
 */
export const MEDIA_SLOTS = {
  heroMain: {
    id: 'hero-main',
    src: '/images/hero/maragogi-lancha-hero.webp',
    alt: 'Vista aérea dos recifes e águas cristalinas de Maragogi',
    title: 'Maragogi do seu jeito',
    subtitle: 'Águas cristalinas, recifes e bancos de areia',
    theme: 'lagoon',
    hintPath: 'public/images/hero/maragogi-lancha-hero.webp',
  },
  categoryLanchas: {
    id: 'category-lanchas',
    src: '/images/categories/lanchas-capa.webp',
    alt: 'Passeios de lancha nas águas transparentes de Maragogi',
    title: 'Passeios de Lancha',
    subtitle: 'Privativos, Litoral Norte, Churrasco e Compartilhado',
    theme: 'lagoon',
    hintPath: 'public/images/categories/lanchas-capa.webp',
  },
  categoryBuggy: {
    id: 'category-buggy',
    src: '/images/categories/buggy-capa.webp',
    alt: 'Passeio de buggy pelas praias de Maragogi',
    title: 'Passeio de Buggy',
    subtitle: 'Praias, coqueirais e mirantes pelo litoral',
    theme: 'sunset',
    hintPath: 'public/images/categories/buggy-capa.webp',
    objectPosition: 'center 58%',
  },
  buggyHero: {
    id: 'buggy-hero',
    src: '/images/buggy/buggy-hero.webp',
    alt: 'Passeio de buggy nas praias de Maragogi e coqueirais',
    title: 'Passeio de Buggy em Maragogi',
    subtitle: 'Aventura pelas praias mais bonitas de Alagoas',
    theme: 'sunset',
    hintPath: 'public/images/buggy/buggy-hero.webp',
    objectPosition: 'center 58%',
  },
  buggyNorte: {
    id: 'buggy-norte',
    src: '/images/buggy/buggy-norte.webp',
    alt: 'Passeio de Buggy Trajeto Litoral Norte em Maragogi',
    title: 'Trajeto Litoral Norte',
    subtitle: 'Barra Grande, Burgalhau, Xaréu, Antunes e Ponta de Mangue',
    theme: 'palm',
    hintPath: 'public/images/buggy/buggy-norte.webp',
    objectPosition: 'center 35%',
  },
  buggyMilagres: {
    id: 'buggy-milagres',
    src: '/images/buggy/buggy-milagres.webp',
    alt: 'Expedição de Buggy para São Miguel dos Milagres e Rota Ecológica',
    title: 'Expedição São Miguel dos Milagres',
    subtitle: 'Mais de 12 praias, balsa em Porto de Pedras e mirantes panorâmicos',
    theme: 'sunset',
    hintPath: 'public/images/buggy/buggy-milagres.webp',
  },
  quadricicloTrilha: {
    id: 'quadriciclo-trilha',
    src: '/images/buggy/quadriciclo-trilha.webp',
    alt: 'Trilha de Quadriciclo no Bosque dos Eucaliptos e Fazenda Marrecas',
    title: 'Trilha de Quadriciclo na Zona Rural',
    subtitle: 'Aventura, bica de água doce e natureza em Maragogi',
    theme: 'palm',
    hintPath: 'public/images/buggy/quadriciclo-trilha.webp',
  },
  tourEssencial: {
    id: 'tour-essencial',
    src: '/images/tours/essencial/capa.webp',
    alt: 'Passeio Privativo Essencial no Caminho de Moisés e Piscinas Naturais',
    title: 'Privativo Essencial',
    subtitle: 'Caminho de Moisés · Antunes · Piscinas Naturais',
    theme: 'sandbar',
    hintPath: 'public/images/tours/essencial/capa.webp',
    objectPosition: 'center 60%',
  },
  tourLitoralNorte: {
    id: 'tour-litoral-norte',
    src: '/images/tours/litoral-norte/capa.webp',
    alt: 'Passeio Privativo Litoral Norte Completo até a Praia de Peroba',
    title: 'Litoral Norte Completo',
    subtitle: '6 paradas de Antunes até Peroba',
    theme: 'palm',
    hintPath: 'public/images/tours/litoral-norte/capa.webp',
    objectPosition: 'center 72%',
  },
  tourExperienciaChurrasco: {
    id: 'tour-experiencia-churrasco',
    src: '/images/tours/experiencia-churrasco/capa.webp',
    alt: 'Experiência Maragogi Completa com Churrasco a Bordo durante 5 horas',
    title: 'Experiência Completa + Churrasco',
    subtitle: '5 horas · Tour panorâmico + Churrasco incluso',
    theme: 'sunset',
    hintPath: 'public/images/tours/experiencia-churrasco/capa.webp',
    objectPosition: 'center 68%',
  },
  tourCompartilhado: {
    id: 'tour-compartilhado',
    src: '/images/tours/compartilhado/capa.webp',
    alt: 'Passeio Compartilhado Maragogi nas piscinas naturais e bancos de areia',
    title: 'Passeio Compartilhado',
    subtitle: 'R$ 120,00 por pessoa · 2 horas',
    theme: 'reef',
    hintPath: 'public/images/tours/compartilhado/capa.webp',
    objectPosition: 'center 65%',
  },
  aboutBoat: {
    id: 'about-boat',
    src: '/images/hero/maragogi-lancha-hero.webp',
    alt: 'Costa dos Corais e piscinas naturais de Maragogi',
    title: 'Tô de Férias Turismo',
    subtitle: 'Experiências náuticas e terrestres em Maragogi',
    theme: 'boat',
    hintPath: 'public/images/hero/maragogi-lancha-hero.webp',
  },
} satisfies Record<string, MediaSlotConfig>;

export const STOP_CARDS: Array<{
  id: string;
  name: string;
  region: string;
  includedIn: string;
  description: string;
  media: MediaSlotConfig;
}> = [
  {
    id: 'caminho-de-moises',
    name: 'Caminho de Moisés',
    region: 'Barra Grande · Maragogi',
    includedIn: 'Todos os 4 passeios',
    description:
      'Banco de areia que surge na maré baixa permitindo caminhar mar adentro cercado por águas calmas e cristalinas.',
    media: {
      id: 'stop-moises',
      src: '/images/stops/caminho-de-moises.webp',
      alt: 'Caminho de Moisés em Maragogi na maré baixa',
      title: 'Caminho de Moisés',
      subtitle: 'Banco de areia em mar aberto',
      theme: 'sandbar',
      hintPath: 'public/images/stops/caminho-de-moises.webp',
      objectPosition: 'center 78%',
    },
  },
  {
    id: 'praia-de-antunes',
    name: 'Praia de Antunes',
    region: 'Litoral Norte · Maragogi',
    includedIn: 'Todos os 4 passeios',
    description:
      'Cartão-postal famoso pelos coqueiros sobre o mar azul-turquesa e águas mornas perfeitas para banho e fotos.',
    media: {
      id: 'stop-antunes',
      src: '/images/stops/praia-de-antunes.webp',
      alt: 'Águas turquesa da Praia de Antunes e recifes',
      title: 'Praia de Antunes',
      subtitle: 'Coqueiral e mar turquesa',
      theme: 'palm',
      hintPath: 'public/images/stops/praia-de-antunes.webp',
    },
  },
  {
    id: 'piscinas-naturais',
    name: 'Piscinas Naturais',
    region: 'Recifes de Maragogi',
    includedIn: 'Todos os 4 passeios',
    description:
      'Aquários naturais protegidos pelos arrecifes de corais onde você mergulha ao lado de peixinhos coloridos.',
    media: {
      id: 'stop-piscinas',
      src: '/images/stops/piscinas-naturais.webp',
      alt: 'Piscinas naturais cristalinas de Maragogi',
      title: 'Piscinas Naturais',
      subtitle: 'Mergulho com peixinhos',
      theme: 'reef',
      hintPath: 'public/images/stops/piscinas-naturais.webp',
      objectPosition: 'center 45%',
    },
  },
  {
    id: 'praia-do-xareu',
    name: 'Praia do Xaréu',
    region: 'Litoral Norte · Maragogi',
    includedIn: 'Passeios Litoral Norte e Churrasco',
    description:
      'Enseada tranquila de águas serenas e visual preservado, ideal para relaxar e curtir o ritmo calmo do litoral norte.',
    media: {
      id: 'stop-xareu',
      src: '/images/stops/praia-do-xareu.webp',
      alt: 'Águas transparentes na Praia do Xaréu em Maragogi',
      title: 'Praia do Xaréu',
      subtitle: 'Enseada de águas calmas',
      theme: 'lagoon',
      hintPath: 'public/images/stops/praia-do-xareu.webp',
    },
  },
  {
    id: 'caminho-de-beleza',
    name: 'Caminho de Beleza',
    region: 'Rota Litoral Norte',
    includedIn: 'Passeios Litoral Norte e Churrasco',
    description:
      'Trecho cênico de navegação entre bancos de areia e águas rasas em degradê verde-esmeralda até azul-turquesa.',
    media: {
      id: 'stop-beleza',
      src: '/images/stops/caminho-de-beleza.webp',
      alt: 'Caminho de Beleza no litoral norte de Maragogi',
      title: 'Caminho de Beleza',
      subtitle: 'Bancos de areia e águas claras',
      theme: 'boat',
      hintPath: 'public/images/stops/caminho-de-beleza.webp',
    },
  },
  {
    id: 'praia-de-peroba',
    name: 'Praia de Peroba',
    region: 'Divisa AL / PE',
    includedIn: 'Passeios Litoral Norte e Churrasco',
    description:
      'Extremo norte de Maragogi, próximo à divisa com Pernambuco, com mar raso, recifes e paisagem paradisíaca.',
    media: {
      id: 'stop-peroba',
      src: '/images/stops/praia-de-peroba.webp',
      alt: 'Praia de Peroba na divisa de Alagoas com Pernambuco',
      title: 'Praia de Peroba',
      subtitle: 'Rumo à divisa com Pernambuco',
      theme: 'sunset',
      hintPath: 'public/images/stops/praia-de-peroba.webp',
    },
  },
];

export const GALLERY_SLOTS: MediaSlotConfig[] = [
  {
    id: 'gallery-01',
    src: '/images/gallery/foto-01.webp',
    alt: 'Vista aérea das piscinas naturais entre os recifes de Maragogi',
    title: 'Piscinas Naturais de Maragogi',
    subtitle: 'Águas cristalinas na maré baixa',
    theme: 'lagoon',
    hintPath: 'public/images/gallery/foto-01.webp',
    objectPosition: 'center 45%',
  },
  {
    id: 'gallery-02',
    src: '/images/gallery/foto-02.webp',
    alt: 'Caminho de Moisés visto de cima na maré baixa',
    title: 'Caminho de Moisés',
    subtitle: 'Banco de areia em mar aberto',
    theme: 'sandbar',
    hintPath: 'public/images/gallery/foto-02.webp',
  },
  {
    id: 'gallery-03',
    src: '/images/gallery/foto-03.webp',
    alt: 'Mergulho com peixinhos coloridos nos recifes de Maragogi',
    title: 'Mergulho com Peixinhos',
    subtitle: 'Experiência nas águas transparentes',
    theme: 'reef',
    hintPath: 'public/images/gallery/foto-03.webp',
    objectPosition: 'center 68%',
  },
  {
    id: 'gallery-04',
    src: '/images/gallery/foto-04.webp',
    alt: 'Banho relaxante nas águas mornas e verdes de Maragogi',
    title: 'Águas Mornas e Claras',
    subtitle: 'Um paraíso natural em Alagoas',
    theme: 'palm',
    hintPath: 'public/images/gallery/foto-04.webp',
    objectPosition: 'center 35%',
  },
  {
    id: 'gallery-05',
    src: '/images/gallery/foto-05.webp',
    alt: 'Registro subaquático nos recifes de coral de Maragogi',
    title: 'Registros Inesquecíveis',
    subtitle: 'Fotos incríveis durante o passeio',
    theme: 'boat',
    hintPath: 'public/images/gallery/foto-05.webp',
  },
  {
    id: 'gallery-06',
    src: '/images/gallery/foto-06.webp',
    alt: 'Bancos de areia e mar azul-turquesa no litoral norte',
    title: 'Litoral Norte de Maragogi',
    subtitle: 'Navegação rumo a Peroba',
    theme: 'sunset',
    hintPath: 'public/images/gallery/foto-06.webp',
  },
];

export const BUGGY_GALLERY_SLOTS: MediaSlotConfig[] = [
  {
    id: 'buggy-gal-01',
    src: '/images/buggy/galeria-buggy-1.webp',
    alt: 'Passeio de buggy nos coqueirais de Maragogi',
    title: 'Coqueirais de Maragogi',
    subtitle: 'Cenários paradisíacos à beira-mar',
    theme: 'palm',
    hintPath: 'public/images/buggy/galeria-buggy-1.webp',
  },
  {
    id: 'buggy-gal-02',
    src: '/images/buggy/galeria-buggy-2.webp',
    alt: 'Buggy na Praia de Antunes e letreiros',
    title: 'Praia de Antunes',
    subtitle: 'Paradas imperdíveis para fotos',
    theme: 'lagoon',
    hintPath: 'public/images/buggy/galeria-buggy-2.webp',
  },
  {
    id: 'buggy-gal-03',
    src: '/images/buggy/galeria-buggy-3.webp',
    alt: 'Mirantes de Japaratinga e Costa dos Corais',
    title: 'Mirantes Panorâmicos',
    subtitle: 'Vista espetacular do litoral alagoano',
    theme: 'sunset',
    hintPath: 'public/images/buggy/galeria-buggy-3.webp',
  },
  {
    id: 'buggy-gal-04',
    src: '/images/buggy/galeria-buggy-4.webp',
    alt: 'Buggy na orla de Barra Grande e Caminho de Moisés',
    title: 'Barra Grande & Moisés',
    subtitle: 'Acesso fácil e seguro na maré baixa',
    theme: 'sandbar',
    hintPath: 'public/images/buggy/galeria-buggy-4.webp',
  },
  {
    id: 'buggy-gal-05',
    src: '/images/buggy/galeria-buggy-5.webp',
    alt: 'Praia do Patacho e Rota dos Milagres',
    title: 'Rota Ecológica dos Milagres',
    subtitle: 'Praias selvagens e preservadas',
    theme: 'reef',
    hintPath: 'public/images/buggy/galeria-buggy-5.webp',
  },
  {
    id: 'buggy-gal-06',
    src: '/images/buggy/galeria-buggy-6.webp',
    alt: 'Alegria e aventura em família no buggy',
    title: 'Momentos em Família',
    subtitle: 'Diversão para todas as idades',
    theme: 'sunset',
    hintPath: 'public/images/buggy/galeria-buggy-6.webp',
  },
];
