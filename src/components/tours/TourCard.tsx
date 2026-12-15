import {
  Beef,
  Beer,
  Binoculars,
  Check,
  Clock,
  CupSoda,
  Droplets,
  Flame,
  MapPin,
  Snowflake,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/brand';
import { formatBRL, type BoatTour } from '../../data/tours';
import { MediaSlot } from '../common/MediaSlot';
import { WhatsAppIcon } from '../common/SocialIcons';
import { useT } from '../../i18n/I18nContext';

interface TourCardProps {
  tour: BoatTour;
}

function BbqItemIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes('picanha') || lower.includes('linguiça') || lower.includes('sausage')) {
    return <Beef className="h-3.5 w-3.5 shrink-0 text-[#DC8D0C]" />;
  }
  if (lower.includes('cerveja') || lower.includes('heineken')) {
    return <Beer className="h-3.5 w-3.5 shrink-0 text-[#609E3D]" />;
  }
  if (lower.includes('água') || lower.includes('water')) {
    return <Droplets className="h-3.5 w-3.5 shrink-0 text-[#018695]" />;
  }
  if (lower.includes('refrigerante') || lower.includes('refresco') || lower.includes('soft drink') || lower.includes('coca')) {
    return <CupSoda className="h-3.5 w-3.5 shrink-0 text-[#D9534F]" />;
  }
  if (lower.includes('gelo') || lower.includes('ice')) {
    return <Snowflake className="h-3.5 w-3.5 shrink-0 text-[#018695]" />;
  }
  if (lower.includes('carvão') || lower.includes('charcoal') || lower.includes('carbón')) {
    return <Flame className="h-3.5 w-3.5 shrink-0 text-[#B97306]" />;
  }
  return <Check className="h-3.5 w-3.5 shrink-0 text-[#609E3D]" />;
}

export function TourCard({ tour }: TourCardProps) {
  const { t } = useT();
  const isShared = tour.pricingMode === 'per_person';

  return (
    <article
      id={tour.slug}
      className={`scroll-mt-24 group flex flex-col overflow-hidden rounded-3xl bg-white transition duration-300 ${
        tour.featured
          ? 'border-2 border-[#DC8D0C] shadow-xl shadow-[#DC8D0C]/15 ring-2 ring-[#DC8D0C]/20 hover:-translate-y-1'
          : 'border border-[#0D2B33]/10 shadow-md hover:-translate-y-1 hover:border-[#018695]/40 hover:shadow-xl'
      }`}
    >
      {/* 1. FOTO SANGRADA NO TOPO (PADRÃO HOME, DOMINANDO 50% DA VISUALIZAÇÃO) */}
      <div className="relative h-64 overflow-hidden sm:h-72">
        <MediaSlot
          media={tour.media}
          showPlaceholderBadge={false}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073840]/85 via-[#073840]/20 to-transparent" />

        {/* Badges Flutuantes Superiores */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold text-white shadow-md ${
              tour.featured
                ? 'bg-[#DC8D0C]'
                : tour.category === 'privativo'
                ? 'bg-[#018695]'
                : 'bg-[#609E3D]'
            }`}
          >
            {tour.badge}
          </span>
          <span className="rounded-full bg-[#073840]/85 px-2.5 py-1 font-display text-xs font-bold text-white backdrop-blur-sm tabular-nums-data">
            #{tour.orderNumber}
          </span>
        </div>

        {/* Metadados Rápidos na Base da Foto */}
        <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1 rounded-lg bg-black/45 px-2.5 py-1 backdrop-blur-sm">
            <Clock className="h-3 w-3 text-[#F6C86E]" />
            {tour.duration}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-black/45 px-2.5 py-1 backdrop-blur-sm">
            <Users className="h-3 w-3 text-[#8CE6EF]" />
            {tour.capacityLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-black/45 px-2.5 py-1 backdrop-blur-sm">
            <MapPin className="h-3 w-3 text-[#9AE374]" />
            {t.site['boat.card.stopCount'].replace('{count}', String(tour.stops.length))}
          </span>
        </div>
      </div>

      {/* 2. CONTEÚDO ESTRUTURADO E EQUILIBRADO */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Título & Subtítulo */}
          <h3 className="font-display text-2xl font-extrabold text-[#0D2B33] transition group-hover:text-[#018695]">
            {tour.name}
          </h3>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-[#018695]">
            {tour.shortSubtitle}
          </p>

          {/* Descrição Comercial Completa */}
          <div className="mt-3 space-y-1 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
            {tour.descriptions.slice(0, 2).map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Trilha do Roteiro (Lista Conectada Limpa, sem setas quebradas) */}
          <div className="mt-4 rounded-2xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#016874]">
                {t.site['boat.card.route'].replace('{count}', String(tour.stops.length))}
              </span>
              <span className="text-[10px] font-semibold text-[#4A656D]">
                {t.site['boat.card.lowTide']}
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {tour.stops.map((stop, idx) => (
                <span
                  key={stop}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D2B33]/8 bg-white px-2.5 py-1 text-xs font-semibold text-[#0D2B33] shadow-2xs"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#018695] text-[9px] font-bold text-white tabular-nums-data">
                    {idx + 1}
                  </span>
                  <span>{stop}</span>
                </span>
              ))}
            </div>

            {tour.routeDirectionNote && (
              <p className="mt-2 text-[11px] text-[#4A656D]">
                {tour.routeDirectionNote}
              </p>
            )}
          </div>

          {/* Bloco Diferencial: Espaço Gourmet com Churrasco (Passeio 3) */}
          {tour.bbqIncluded && (
            <div className="mt-4 rounded-2xl border border-[#609E3D]/30 bg-gradient-to-br from-[#F4FAF0] to-[#EDF5F6] p-3.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2E541A]">
                  <Flame className="h-3.5 w-3.5 text-[#DC8D0C]" />
                  {t.site['boat.card.bbqIncluded']}
                </span>
                <span className="shrink-0 rounded-full bg-[#609E3D] px-2.5 py-0.5 text-[10px] font-bold text-white whitespace-nowrap">
                  {t.site['boat.card.bbqCapacity']}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {tour.bbqIncluded.items.map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D2B33]/8 bg-white px-2.5 py-1 text-xs font-semibold text-[#0D2B33] shadow-2xs"
                  >
                    <BbqItemIcon label={item} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bloco Diferencial: Tour Panorâmico (Passeio 3) */}
          {tour.panoramicOnly && (
            <div className="mt-3 rounded-2xl border border-[#DC8D0C]/30 bg-[#FFFDF9] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8F5A03]">
                <Binoculars className="h-3.5 w-3.5 text-[#DC8D0C]" />
                {t.site['boat.card.panoramic']}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {tour.panoramicOnly.spots.map((spot) => (
                  <span
                    key={spot}
                    className="rounded-md border border-[#DC8D0C]/20 bg-white px-2 py-0.5 text-[11px] font-medium text-[#0D2B33]"
                  >
                    {spot}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Bloco Diferencial: Vantagens da Vaga Individual (Passeio 4 Compartilhado) */}
          {isShared && (
            <div className="mt-4 rounded-2xl border border-[#018695]/20 bg-[#EDF5F6] p-3.5 sm:p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#018695] text-white">
                  <Users className="h-3.5 w-3.5" />
                </span>
                <p className="text-xs font-bold uppercase tracking-wider text-[#016874]">
                  {t.site['boat.card.sharedTitle']}
                </p>
              </div>

              <ul className="mt-2.5 space-y-1.5 text-xs text-[#0D2B33]">
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-[#018695] shrink-0 mt-0.5" />
                  <span><strong>{t.site['boat.card.sharedPriceLabel']}</strong> {t.site['boat.card.sharedPrice']}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-[#018695] shrink-0 mt-0.5" />
                  <span><strong>{t.site['boat.card.sharedRouteLabel']}</strong> {t.site['boat.card.sharedRoute']}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-[#018695] shrink-0 mt-0.5" />
                  <span><strong>{t.site['boat.card.sharedTideLabel']}</strong> {t.site['boat.card.sharedTide']}</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* 3. BARRA INFERIOR DE PREÇO + CTA WHATSAPP */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0D2B33]/8 pt-4">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#4A656D]">
              {t.site['boat.card.price']}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D2B33] tabular-nums-data">
                {formatBRL(tour.priceBRL)}
              </span>
              <span className="text-xs font-medium text-[#4A656D]">
                {tour.priceUnitLabel}
              </span>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(tour.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 ${
              tour.featured
                ? 'bg-[#DC8D0C] hover:bg-[#B97306] shadow-[#DC8D0C]/25'
                : 'bg-[#609E3D] hover:bg-[#4B7E2E] shadow-[#609E3D]/25'
            }`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{tour.buttonLabel}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
