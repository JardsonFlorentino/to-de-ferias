/**
 * Dados centrais da marca Tô de Férias Turismo Maragogi.
 * Dados de contato centralizados da marca.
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
  whatsappE164: '5581988480620',
  whatsappDisplay: '(81) 98848-0620',
  whatsappIsPlaceholder: false,
  // ATENÇÃO: E-mail fictício temporário — substituir pelo e-mail oficial da empresa
  email: 'todeferiasturismomaragogi@gmail.com',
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
