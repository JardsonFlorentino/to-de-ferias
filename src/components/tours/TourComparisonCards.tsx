import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { formatBRL, type BoatTour } from '../../data/tours';
import { buildWhatsAppUrl } from '../../data/brand';
import { WhatsAppIcon } from '../common/SocialIcons';
import { useT } from '../../i18n/I18nContext';

interface ComparisonFeature {
  label: string;
  included: boolean;
  highlight?: boolean;
}

interface TourCardData {
  tour: BoatTour;
  badgeStyle: string;
  badgeText: string;
  isVip: boolean;
  features: ComparisonFeature[];
}

export function TourComparisonCards({ tours }: { tours: BoatTour[] }) {
  const { t } = useT();
  const featureKeys = [
    ['boat.compare.essential.0', 'boat.compare.essential.1', 'boat.compare.essential.2', 'boat.compare.essential.3', 'boat.compare.essential.4'],
    ['boat.compare.north.0', 'boat.compare.north.1', 'boat.compare.north.2', 'boat.compare.north.3', 'boat.compare.north.4'],
    ['boat.compare.bbq.0', 'boat.compare.bbq.1', 'boat.compare.bbq.2', 'boat.compare.bbq.3', 'boat.compare.bbq.4'],
    ['boat.compare.shared.0', 'boat.compare.shared.1', 'boat.compare.shared.2', 'boat.compare.shared.3', 'boat.compare.shared.4'],
  ];
  const cardsData: TourCardData[] = [
    {
      tour: tours[0],
      badgeStyle: 'bg-[#018695] text-white',
      badgeText: t.site['boat.compare.popular'],
      isVip: false,
      features: [
        ...featureKeys[0].map((key, idx) => ({ label: t.site[key], included: idx !== 4 })),
      ],
    },
    {
      tour: tours[1],
      badgeStyle: 'bg-[#0D2B33] text-white',
      badgeText: t.site['boat.compare.northBadge'],
      isVip: false,
      features: [
        ...featureKeys[1].map((key, idx) => ({ label: t.site[key], included: idx !== 4 })),
      ],
    },
    {
      tour: tours[2],
      badgeStyle: 'bg-[#DC8D0C] text-white',
      badgeText: t.site['boat.compare.vipBadge'],
      isVip: true,
      features: [
        ...featureKeys[2].map((key, idx) => ({ label: t.site[key], included: true, highlight: idx !== 1 })),
      ],
    },
    {
      tour: tours[3],
      badgeStyle: 'bg-[#609E3D] text-white',
      badgeText: t.site['boat.compare.budget'],
      isVip: false,
      features: [
        ...featureKeys[3].map((key) => ({ label: t.site[key], included: true })),
      ],
    },
  ];

  return (
    <section id="comparativo" className="scroll-mt-24 bg-[#FAF8F4] py-16 sm:py-20 border-t border-[#0D2B33]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
            <Sparkles className="h-3.5 w-3.5" />
            {t.site['boat.compare.eyebrow']}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
            {t.site['boat.compare.title']}
          </h2>
          <p className="mt-2 mx-auto max-w-2xl text-sm text-[#4A656D] sm:text-base">
            {t.site['boat.compare.description']}
          </p>
        </div>

        {/* Grade de 4 Cards Comparativos */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cardsData.map(({ tour, badgeStyle, badgeText, isVip, features }) => (
            <div
              key={tour.id}
              className={`relative flex flex-col justify-between rounded-3xl p-5 sm:p-6 transition duration-300 ${
                isVip
                  ? 'border-2 border-[#DC8D0C] bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-white shadow-xl shadow-[#DC8D0C]/15 ring-2 ring-[#DC8D0C]/20 hover:-translate-y-1'
                  : 'border border-[#0D2B33]/10 bg-white shadow-md hover:-translate-y-1 hover:border-[#018695]/30 hover:shadow-xl'
              }`}
            >
              <div>
                {/* Badge superior */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${badgeStyle}`}>
                    {badgeText}
                  </span>
                  <span className="font-display text-xs font-bold text-[#018695] tabular-nums-data">
                    #{tour.orderNumber}
                  </span>
                </div>

                {/* Título */}
                <h3 className="mt-3 font-display text-lg font-extrabold text-[#0D2B33] leading-snug">
                  {tour.name}
                </h3>

                {/* Preço */}
                <div className="mt-4 border-y border-[#0D2B33]/8 py-3">
                  <span className="font-display text-2xl font-extrabold text-[#0D2B33] tabular-nums-data">
                    {formatBRL(tour.priceBRL)}
                  </span>
                  <span className="block text-[11px] font-medium text-[#4A656D]">
                    {tour.priceUnitLabel} · {tour.duration}
                  </span>
                </div>

                {/* Lista de Recursos Enxuta */}
                <ul className="mt-4 space-y-2 text-xs">
                  {features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-tight">
                      {feat.included ? (
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                            feat.highlight ? 'text-[#DC8D0C]' : 'text-[#609E3D]'
                          }`}
                        />
                      ) : (
                        <span className="h-3.5 w-3.5 shrink-0 mt-0.5 text-center text-[#99A6AA] font-bold">
                          —
                        </span>
                      )}
                      <span
                        className={`${
                          !feat.included
                            ? 'text-[#99A6AA]'
                            : feat.highlight
                            ? 'font-bold text-[#8F5A03]'
                            : 'text-[#0D2B33]'
                        }`}
                      >
                        {feat.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ações */}
              <div className="mt-5 space-y-2 pt-3 border-t border-[#0D2B33]/8">
                <a
                  href={`#${tour.slug}`}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#018695]/30 bg-[#FAF8F4] py-2 text-xs font-bold text-[#016874] transition hover:bg-[#018695] hover:text-white"
                >
                  <span>{t.site['boat.compare.details']}</span>
                  <ArrowRight className="h-3 w-3" />
                </a>

                <a
                  href={buildWhatsAppUrl(tour.whatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-white shadow-xs transition ${
                    isVip
                      ? 'bg-[#DC8D0C] hover:bg-[#B97306]'
                      : 'bg-[#609E3D] hover:bg-[#4B7E2E]'
                  }`}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>{t.site['boat.compare.book']}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
