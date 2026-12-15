import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { BOAT_TOURS, formatBRL, type BoatTour } from '../../data/tours';
import { buildWhatsAppUrl } from '../../data/brand';
import { WhatsAppIcon } from '../common/SocialIcons';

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

export function TourComparisonCards() {
  const cardsData: TourCardData[] = [
    {
      tour: BOAT_TOURS[0],
      badgeStyle: 'bg-[#018695] text-white',
      badgeText: 'Mais Popular',
      isVip: false,
      features: [
        { label: '2 horas de duração', included: true },
        { label: 'Até 8 pessoas (privativo)', included: true },
        { label: '3 paradas clássicas (Moisés, Antunes, Piscinas)', included: true },
        { label: 'Marinheiro credenciado + combustível', included: true },
        { label: 'Churrasco a bordo incluso', included: false },
      ],
    },
    {
      tour: BOAT_TOURS[1],
      badgeStyle: 'bg-[#0D2B33] text-white',
      badgeText: 'Litoral Norte',
      isVip: false,
      features: [
        { label: '3 horas de duração', included: true },
        { label: 'Até 8 pessoas (privativo)', included: true },
        { label: '6 paradas até a Praia de Peroba', included: true },
        { label: 'Marinheiro credenciado + combustível', included: true },
        { label: 'Churrasco a bordo incluso', included: false },
      ],
    },
    {
      tour: BOAT_TOURS[2],
      badgeStyle: 'bg-[#DC8D0C] text-white',
      badgeText: '👑 Experiência VIP',
      isVip: true,
      features: [
        { label: '5 horas de navegação livre', included: true, highlight: true },
        { label: 'Até 8 pessoas (privativo)', included: true },
        { label: '7 paradas no mar + 6 mirantes', included: true, highlight: true },
        { label: 'Picanha, linguiça e carvão a bordo', included: true, highlight: true },
        { label: '12 Heineken + refrigerantes e gelo', included: true, highlight: true },
      ],
    },
    {
      tour: BOAT_TOURS[3],
      badgeStyle: 'bg-[#609E3D] text-white',
      badgeText: 'Econômico',
      isVip: false,
      features: [
        { label: '2 horas de duração', included: true },
        { label: 'Valor individual por pessoa', included: true },
        { label: 'Piscinas Naturais + Caminho de Moisés', included: true },
        { label: 'Reserva rápida por vaga no WhatsApp', included: true },
        { label: 'Embarcação compartilhada', included: true },
      ],
    },
  ];

  return (
    <section id="comparativo" className="scroll-mt-24 bg-[#FAF8F4] py-16 sm:py-20 border-t border-[#0D2B33]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
            <Sparkles className="h-3.5 w-3.5" />
            Visão Lado a Lado
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
            Comparativo Rápido dos Roteiros
          </h2>
          <p className="mt-2 mx-auto max-w-2xl text-sm text-[#4A656D] sm:text-base">
            Compare duração, capacidade, paradas e serviços de cada opção para escolher o ideal para
            o seu grupo.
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
                  <span>Ver Detalhes</span>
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
                  <span>Reservar</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
