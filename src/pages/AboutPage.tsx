import {
  Anchor,
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  Waves,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { MEDIA_SLOTS } from '../data/media';
import { MediaSlot } from '../components/common/MediaSlot';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';
import { useT } from '../i18n/I18nContext';

const STATS = [
  {
    icon: Star,
    valueKey: 'about.stat1Value',
    labelKey: 'about.stat1Label',
    color: 'text-[#DC8D0C]',
  },
  {
    icon: ShieldCheck,
    valueKey: 'about.stat2Value',
    labelKey: 'about.stat2Label',
    color: 'text-[#018695]',
  },
  {
    icon: Waves,
    valueKey: 'about.stat3Value',
    labelKey: 'about.stat3Label',
    color: 'text-[#018695]',
  },
  {
    icon: Users,
    valueKey: 'about.stat4Value',
    labelKey: 'about.stat4Label',
    color: 'text-[#609E3D]',
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    color: 'bg-[#018695]/12 text-[#018695]',
    titleKey: 'about.pillar1Title',
    descriptionKey: 'about.pillar1Description',
  },
  {
    icon: HeartHandshake,
    color: 'bg-[#DC8D0C]/15 text-[#B97306]',
    titleKey: 'about.pillar2Title',
    descriptionKey: 'about.pillar2Description',
  },
  {
    icon: Leaf,
    color: 'bg-[#609E3D]/14 text-[#2E541A]',
    titleKey: 'about.pillar3Title',
    descriptionKey: 'about.pillar3Description',
  },
  {
    icon: Sun,
    color: 'bg-[#DC8D0C]/14 text-[#8F5A03]',
    titleKey: 'about.pillar4Title',
    descriptionKey: 'about.pillar4Description',
  },
];

export function AboutPage() {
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
          <div className="max-w-3xl lg:max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#8CE6EF] backdrop-blur-sm">
              <Compass className="h-3.5 w-3.5 text-[#F6C86E]" />
              <span>{t.site['about.heroTag']} · {BRAND.city}</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl">
              {t.site['about.heroScript']}
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              {t.site['about.heroTitle']}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t.site['about.heroDescription']}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/passeios-de-lancha"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#B97306]"
              >
                <Anchor className="h-4 w-4" />
                <span>{t.site['about.toursButton']}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={buildWhatsAppUrl(t.site['about.whatsappGreeting'])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.site['about.teamButton']}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. PAINEL DE ESTATÍSTICAS E CONFIANÇA */}
      <section className="mx-auto max-w-7xl px-4 -mt-8 sm:-mt-12 relative z-20 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.valueKey}
                className="rounded-3xl border border-[#0D2B33]/10 bg-white p-5 shadow-lg backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FAF8F4] shadow-2xs">
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="font-display text-lg font-extrabold text-[#0D2B33]">{t.site[stat.valueKey]}</p>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4A656D]">{t.site[stat.labelKey]}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. NOSSA ESSÊNCIA & HISTÓRIA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white shadow-xl">
              <MediaSlot
                media={MEDIA_SLOTS.aboutBoat}
                showPlaceholderBadge={false}
                className="h-80 sm:h-[420px]"
                imgClassName="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073840]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 text-[#0D2B33] shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#018695] text-white">
                    <Anchor className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold">{t.site['about.boatCaption']}</p>
                    <p className="text-xs text-[#4A656D]">{t.footer.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Sparkles className="h-3.5 w-3.5" />
              {t.site['about.essence']}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl leading-tight">
              {t.site['about.storyTitle']}
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                A <strong>{BRAND.fullName}</strong> {t.site['about.story1']}
              </p>
              <p>
                {t.site['about.story2']}
              </p>
              <p>
                {t.site['about.story3']}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/passeios-de-lancha"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#018695] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#016874]"
              >
                <Anchor className="h-4 w-4" />
                <span>{t.site['about.boatTours']}</span>
              </Link>

              <Link
                to="/passeios-de-buggy"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#DC8D0C] bg-[#FFFDF9] px-5 py-3 text-sm font-bold text-[#B97306] shadow-sm transition hover:bg-[#DC8D0C] hover:text-white"
              >
                <Compass className="h-4 w-4" />
                <span>{t.site['about.buggyTours']}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4. PILARES & VALORES */}
        <div className="mt-20">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.site['about.commitments']}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              {t.site['about.whySail']}
            </h2>
            <p className="mt-2 mx-auto max-w-2xl text-sm text-[#4A656D] sm:text-base">
              {t.site['about.commitmentsDescription']}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titleKey}
                  className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40 hover:shadow-xl"
                >
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">{t.site[item.titleKey]}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">{t.site[item.descriptionKey]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BANNER PRÉ-FOOTER */}
      <PreFooterCta
        scriptText={t.site['about.footerScript']}
        title={t.site['about.footerTitle']}
        description={t.site['about.footerDescription']}
        primaryButtonText={t.site['about.footerPrimary']}
        primaryButtonUrl={buildWhatsAppUrl(t.site['about.whatsappGreeting'])}
        secondaryButtonText={t.site['about.footerSecondary']}
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
