import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calendar,
  Compass,
  ExternalLink,
  MapPin,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { TideCalendar } from '../components/tide/TideCalendar';
import { MediaSlot } from '../components/common/MediaSlot';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { MEDIA_SLOTS } from '../data/media';
import { buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';
import { useT } from '../i18n/I18nContext';

export function TideTablePage() {
  const { t } = useT();
  return (
    <div>
      {/* 1. HERO COM DESIGN SOLAR E CONTEMPORÂNEO */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white">
        <div className="absolute inset-0">
          <MediaSlot
            media={MEDIA_SLOTS.heroMain}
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
              <span>{t.site['tide.heroLocation']}</span>
            </div>

            <p className="font-script text-2xl text-[#F6C86E] sm:mt-4 sm:text-3xl">
              {t.site['tide.heroScript']}
            </p>

            <h1 className="mt-2 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              {t.site['tide.heroTitle']}
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/85 sm:mx-0 sm:mt-5 sm:max-w-2xl sm:text-lg">
              {t.site['tide.heroDescription']}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#calendario-mares"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-[#0D2B33] shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#E79A18] sm:w-auto"
              >
                <Calendar className="h-4 w-4" />
                <span>{t.site['tide.calendarCta']}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  t.site['tide.whatsappGreeting']
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.site['tide.whatsappCta']}</span>
              </a>
            </div>

            <div className="mt-6">
              <a
                href="https://www.marinha.mil.br/chm/dados-do-segnav/tabelas-de-mares"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 transition hover:text-[#F6C86E] hover:underline"
              >
                <span>{t.site['tide.officialSource']}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. BARRA FLUTUANTE DE DESTAQUES DA MARÉ — CONEXÃO SUAVE COM A TRANSIÇÃO */}
      <section className="-mt-8 sm:-mt-10 lg:-mt-12 relative z-20 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#609E3D]/15 text-[#2E541A]">
              <Waves className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['tide.naturalPools']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['tide.idealHeight']}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['tide.mosesPath']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['tide.sandbar']}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['tide.fullForecast']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['tide.updatedCalendar']}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <ExternalLink className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">{t.site['tide.navy']}</h3>
              <p className="text-[11px] text-[#4A656D]">{t.site['tide.officialData']}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GUIA DIDÁTICO VISUAL: COMO INTERPRETAR A MARÉ EM 1 MINUTO */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
            <Sparkles className="h-3.5 w-3.5" />
            {t.site['tide.guideBadge']}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
            {t.site['tide.guideTitle']}
          </h2>
          <p className="mt-2 mx-auto max-w-2xl text-sm text-[#4A656D] sm:text-base">
            {t.site['tide.guideDescription']}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Faixa Verde */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#609E3D]/40 bg-gradient-to-b from-[#F3F9EF] to-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#609E3D] text-white shadow-xs">
                  <ArrowDown className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#609E3D] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                  <Sun className="h-3.5 w-3.5" /> 0.0m a 0.3m
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D2B33]">
                {t.site['tide.perfectTide']}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
                {t.site['tide.perfectDescription']}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#609E3D]/30 bg-white p-3.5 text-xs">
              <span className="font-bold text-[#2E541A] uppercase tracking-wider block text-[10px]">
                {t.site['tide.recommendedTour']}
              </span>
              <p className="mt-1 font-semibold text-[#0D2B33]">
                {t.site['tide.perfectTour']}
              </p>
            </div>
          </div>

          {/* Faixa Amarela */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#DC8D0C]/40 bg-gradient-to-b from-[#FFF9EE] to-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DC8D0C] text-white shadow-xs">
                  <ArrowDown className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DC8D0C] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                  0.4m a 0.6m
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D2B33]">
                {t.site['tide.goodTide']}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
                {t.site['tide.goodDescription']}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#DC8D0C]/30 bg-white p-3.5 text-xs">
              <span className="font-bold text-[#8F5A03] uppercase tracking-wider block text-[10px]">
                {t.site['tide.recommendedTour']}
              </span>
              <p className="mt-1 font-semibold text-[#0D2B33]">
                {t.site['tide.goodTour']}
              </p>
            </div>
          </div>

          {/* Faixa Vermelha */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#D9534F]/35 bg-gradient-to-b from-[#FFF3F2] to-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D9534F] text-white shadow-xs">
                  <ArrowUp className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D9534F] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                  Acima de 0.7m
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D2B33]">
                {t.site['tide.highTide']}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
                {t.site['tide.highDescription']}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#D9534F]/25 bg-white p-3.5 text-xs">
              <span className="font-bold text-[#8D2824] uppercase tracking-wider block text-[10px]">
                {t.site['tide.recommendedTour']}
              </span>
              <p className="mt-1 font-semibold text-[#0D2B33]">
                {t.site['tide.highTour']}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CALENDÁRIO COMPLETO COM CURVAS SVG (PLANILHA INTELIGENTE) */}
      <section id="calendario-mares" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <TideCalendar />
      </section>

      {/* 4. PASSO A PASSO PARA PLANEJAR SEU DIA NO MAR */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#0D2B33]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Compass className="h-3.5 w-3.5" />
              {t.site['tide.howItWorks']}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              {t.site['tide.stepsTitle']}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-3xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-6 text-center">
              <span className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-[#018695] text-lg font-extrabold text-white shadow-xs">
                1
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">
                {t.site['tide.step1Title']}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A656D]">
                {t.site['tide.step1Description']}
              </p>
            </div>

            <div className="rounded-3xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-6 text-center">
              <span className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-[#DC8D0C] text-lg font-extrabold text-white shadow-xs">
                2
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">
                {t.site['tide.step2Title']}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A656D]">
                {t.site['tide.step2Description']}
              </p>
            </div>

            <div className="rounded-3xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-6 text-center">
              <span className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-[#609E3D] text-lg font-extrabold text-white shadow-xs">
                3
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">
                {t.site['tide.step3Title']}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A656D]">
                {t.site['tide.step3Description']}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BANNER PRÉ-FOOTER ("Partiu águas cristalinas?") */}
      <PreFooterCta
        scriptText={t.site['tide.footerScript']}
        title={t.site['tide.footerTitle']}
        description={t.site['tide.footerDescription']}
        primaryButtonText={t.site['tide.footerPrimary']}
        primaryButtonUrl={buildWhatsAppUrl(t.site['tide.whatsappGreeting'])}
        secondaryButtonText={t.site['tide.footerSecondary']}
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
