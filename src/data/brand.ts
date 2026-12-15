/**
 * Dados centrais da marca Tô de Férias Turismo Maragogi.
 * Atualize aqui o WhatsApp e o e-mail definitivos quando estiverem prontos.
 */
export const BRAND = {
  name: 'Tô de Férias Turismo',
  fullName: 'Tô de Férias Turismo Maragogi',
  tagline: 'Passeios de Lancha e Buggy em Maragogi',
  city: 'Maragogi - AL',
  country: 'Brasil',
  timezone: 'America/Maceio',
  coordinates: {
    lat: -9.0122,
    lng: -35.2225,
  },
  // ATENÇÃO: Número fictício temporário — substituir pelo WhatsApp oficial da empresa
  whatsappE164: '5582999990000',
  whatsappDisplay: '(82) 99999-0000',
  whatsappIsPlaceholder: true,
  // ATENÇÃO: E-mail fictício temporário — substituir pelo e-mail oficial da empresa
  email: 'contato@todeferiasturismo.com.br',
  emailIsPlaceholder: true,
  instagramHandle: '@todeferiasturismomaragogi',
  instagramUrl: 'https://www.instagram.com/todeferiasturismomaragogi',
  serviceHours: 'Todos os dias, conforme tábua de marés (07h às 17h)',
  logoPath: '/images/logo-todeferias-trim.png',
  logoSquarePath: '/images/logo-todeferias.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND.whatsappE164}?text=${encoded}`;
}
