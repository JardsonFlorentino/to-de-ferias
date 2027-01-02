import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  CarFront,
  CheckCircle2,
  ChevronDown,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { BUGGY_FAQS, BUGGY_TOURS } from '../data/buggy';
import { MEDIA_SLOTS } from '../data/media';
import { buildWhatsAppUrl } from '../data/brand';
import { MediaSlot } from '../components/common/MediaSlot';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { BuggyCard } from '../components/buggy/BuggyCard';
import { BuggyGalleryCarousel } from '../components/buggy/BuggyGalleryCarousel';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';
import { useT } from '../i18n/I18nContext';
import { localizeBuggyTour } from '../i18n/tourContent';

type BuggyFilter = 'todos' | 'buggy' | 'quadri';

export function BuggyToursPage() {
  const { t, locale } = useT();
  const [filter, setFilter] = useState<BuggyFilter>('todos');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const tours = BUGGY_TOURS.map((tour) => localizeBuggyTour(tour, locale));
  const faqs = BUGGY_FAQS.map((_, idx) => ({
    question: t.site[`buggy.faq.${idx}.question`],
    answer: t.site[`buggy.faq.${idx}.answer`],
  }));

  const visibleTours = tours.filter((tour) => {
    if (filter === 'buggy') return tour.id.startsWith('buggy');
    if (filter === 'quadri') return tour.id.startsWith('quadri');
    return true;
  });

  return (
    <div>
      {/* 1. HERO COM DESIGN SOLAR E CONTEMPORÂNEO */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white">
        <div className="absolute inset-0">
          <MediaSlot
            media={MEDIA_SLOTS.buggyHero}
            showPlaceholderBadge={false}
            priority
            className="h-full w-full opacity-60 mix-blend-overlay"
            imgClassName="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06333B]/92 via-[#06333B]/65 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_25%,rgba(246,200,110,0.22),transparent_70%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 sm:pb-32 sm:pt-16 lg:pb-36 lg:pt-20">
          <div className="max-w-3xl text-center sm:text-left lg:max-w-4xl">
            <div className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#8CE6EF] backdrop-blur-sm sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#F6C86E]" />
              <span>{t.site['buggy.heroEyebrow']}</span>
            </div>

            <p className="font-script text-2xl text-[#F6C86E] sm:mt-4 sm:text-3xl">
              {t.site['buggy.heroScript']}
            </p>

            <h1 className="mt-2 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              {t.site['buggy.heroTitlePrefix']}{' '}
              <span className="text-[#F6C86E]">Maragogi</span>{' '}
              <span className="text-[#8CE6EF]">{t.site['buggy.heroTitleSuffix']}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/85 sm:mx-0 sm:mt-5 sm:max-w-2xl sm:text-lg">
              {t.site['buggy.heroDescription']}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#roteiros-buggy"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-[#0D2B33] shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#E79A18] sm:w-auto"
              >
                <Compass className="h-4 w-4" />
                <span>{t.site['buggy.explore']}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  t.site['buggy.whatsappGreeting']
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.site['buggy.checkAvailability']}</span>
              </a>
            </div>

            {/* Pílulas de Confiança e Diferenciais Buggy (Showcase Limpo) */}
            <div className="mt-8 hidden flex-wrap items-center gap-2.5 border-t border-white/15 pt-6 text-xs text-white/90 sm:flex">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#9AE374]" />
                <span>{t.site['buggy.licensedDrivers']}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <CarFront className="h-3.5 w-3.5 text-[#DC8D0C]" />
                <span>{t.site['buggy.privateCapacity']}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <Camera className="h-3.5 w-3.5 text-[#8CE6EF]" />
                <span>{t.site['buggy.photoStops']}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#F6C86E]" />
                <span>{t.site['buggy.pickup']}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. BARRA FLUTUANTE DE ROTEIROS DE BUGGY — CONEXÃO SUAVE COM A TRANSIÇÃO */}
      <section className="-mt-8 sm:-mt-10 lg:-mt-12 relative z-20 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="#passeio-buggy-litoral-norte"
            className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#DC8D0C]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
              <CarFront className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['buggy.northTour']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['buggy.quickNorthMeta']}</p>
            </div>
          </a>

          <a
            href="#expedicao-buggy-milagres"
            className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['buggy.miraclesTour']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['buggy.miraclesMeta']}</p>
            </div>
          </a>

          <a
            href="#trilha-quadriciclo-maragogi"
            className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#609E3D]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#609E3D]/15 text-[#2E541A]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['buggy.atvTour']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['buggy.atvMeta']}</p>
            </div>
          </a>
        </div>
      </section>

      {/* 2. ROTEIROS DE BUGGY & QUADRICICLO (GRADE SIMÉTRICA 2x2 NO MESMO DNA) */}
      <section id="roteiros-buggy" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC8D0C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B97306]">
              <Compass className="h-3.5 w-3.5" />
              {t.site['buggy.routes']}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              {t.site['buggy.chooseAdventure']}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              {t.site['buggy.routesDescription']}
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.site['buggy.filterLabel']}>
            {(
              [
                { value: 'todos', label: t.site['buggy.filterAll'] },
                { value: 'buggy', label: t.site['buggy.filterBuggy'] },
                { value: 'quadri', label: t.site['buggy.filterAtv'] },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`rounded-2xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  filter === opt.value
                    ? 'bg-[#018695] text-white shadow-sm'
                    : 'border border-[#0D2B33]/12 bg-white text-[#4A656D] hover:text-[#0D2B33]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grade de Cards de Buggy */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {visibleTours.map((tour) => (
            <BuggyCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* 3. BLOCO DIFERENCIAL: DRONE & FOTOS PROFISSIONAIS */}
      <section className="bg-gradient-to-br from-[#073840] to-[#018695] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#8CE6EF] backdrop-blur-sm">
                <Video className="h-3.5 w-3.5 text-[#F6C86E]" />
                {t.site['buggy.audiovisual']}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl leading-tight">
                {t.site['buggy.droneTitle']}
              </h2>
              <p className="mt-3 text-sm text-white/85 sm:text-base leading-relaxed">
                {t.site['buggy.droneDescription']}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3 text-xs">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4 text-[#F6C86E]" />
                  <p className="mt-1.5 font-bold">{t.site['buggy.droneVideo']}</p>
                  <p className="mt-0.5 text-white/70">{t.site['buggy.droneAngles']}</p>
                </div>

                <div className="rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-sm">
                  <Camera className="h-4 w-4 text-[#8CE6EF]" />
                  <p className="mt-1.5 font-bold">{t.site['buggy.dronePhotos']}</p>
                  <p className="mt-0.5 text-white/70">{t.site['buggy.droneLocations']}</p>
                </div>

                <div className="rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-sm">
                  <CheckCircle2 className="h-4 w-4 text-[#9AE374]" />
                  <p className="mt-1.5 font-bold">{t.site['buggy.droneSocial']}</p>
                  <p className="mt-0.5 text-white/70">{t.site['buggy.droneDelivery']}</p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl(
                    t.site['buggy.droneGreeting']
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:bg-[#B97306]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.site['buggy.droneButton']}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-md">
                <img
                  src="/images/stops/caminho-de-moises.webp"
                  alt={t.site['buggy.droneImageAlt']}
                  className="h-80 w-full rounded-2xl object-cover object-[center_80%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GALERIA DE FOTOS DO BUGGY */}
      <BuggyGalleryCarousel />

      {/* 5. FAQ BUGGY */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.site['buggy.faqBadge']}
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D2B33] sm:text-3xl">
            {t.site['buggy.faqTitle']}
          </h2>
          <p className="mt-1.5 text-sm text-[#4A656D]">
            {t.site['buggy.faqDescription']}
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#0D2B33]/10 bg-white shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#0D2B33] transition hover:bg-[#FAF8F4]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#018695] transition ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#0D2B33]/8 px-5 py-4 text-sm leading-relaxed text-[#4A656D]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppUrl(
              t.site['buggy.faqWhatsapp']
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#609E3D] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#4B7E2E]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t.site['buggy.contactTeam']}</span>
          </a>
        </div>
      </section>

      {/* 6. BANNER PRÉ-FOOTER */}
      <PreFooterCta
        scriptText={t.site['buggy.footerScript']}
        title={t.site['buggy.footerTitle']}
        description={t.site['buggy.footerDescription']}
        primaryButtonText={t.site['buggy.footerPrimary']}
        primaryButtonUrl={buildWhatsAppUrl(t.site['buggy.whatsappGreeting'])}
        secondaryButtonText={t.site['buggy.footerSecondary']}
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
