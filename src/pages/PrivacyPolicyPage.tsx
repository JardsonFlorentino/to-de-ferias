import {
  CheckCircle2,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { useT } from '../i18n/I18nContext';

export function PrivacyPolicyPage() {
  const { t, locale } = useT();
  const lastUpdated = new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(2026, 10, 1));

  return (
    <div>
      {/* 1. HERO INSTITUCIONAL */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white rounded-b-[2.5rem] sm:rounded-b-[4rem] shadow-2xl shadow-[#06333B]/20">
        <div className="absolute inset-0 bg-gradient-to-r from-[#06333B]/92 via-[#06333B]/65 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_25%,rgba(246,200,110,0.22),transparent_70%)]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#8CE6EF] backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-[#F6C86E]" />
              <span>{t.site['privacy.heroTag']}</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl">
              {t.site['privacy.heroScript']}
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-5xl">
              {locale === 'en' ? 'Privacy Policy for ' : locale === 'es' ? 'Política de privacidad de ' : 'Política de Privacidade da '}
              <span className="whitespace-nowrap text-[#F6C86E]">Tô de Férias</span>{' '}
              <span className="whitespace-nowrap text-[#8CE6EF]">Turismo</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {t.site['privacy.heroDescription']}
            </p>

            <div className="mt-6 flex items-center gap-3 text-xs text-white/70">
              <span className="inline-block h-2 w-2 rounded-full bg-[#609E3D]" />
              <span>{t.site['privacy.updated']} {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTEÚDO PRINCIPAL DA POLÍTICA */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="space-y-8 text-[#0D2B33]">
          {/* Card 1: Compromisso Geral */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/12 text-[#018695]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                {t.site['privacy.section1Title']}
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                <strong>Tô de Férias Turismo Maragogi</strong> {t.site['privacy.section1Body1']}
              </p>
              <p>
                {t.site['privacy.section1Body2']}
              </p>
            </div>
          </div>

          {/* Card 2: Dados Coletados */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
                <FileText className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                {t.site['privacy.section2Title']}
              </h2>
            </div>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                {t.site['privacy.section2Intro']}
              </p>
              <ul className="space-y-2.5 pl-2">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#609E3D]" />
                  <span>
                    {t.site['privacy.section2Item1']}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#609E3D]" />
                  <span>
                    {t.site['privacy.section2Item2']}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#609E3D]" />
                  <span>
                    {t.site['privacy.section2Item3']}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 3: Finalidade */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#609E3D]/15 text-[#2E541A]">
                <UserCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                {t.site['privacy.section3Title']}
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>{t.site['privacy.section3Intro']}</p>
              <ul className="space-y-2 pl-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>{t.site['privacy.section3Item1']}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>
                    {t.site['privacy.section3Item2']}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>{t.site['privacy.section3Item3']}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#018695] font-bold">•</span>
                  <span>{t.site['privacy.section3Item4']}</span>
                </li>
              </ul>
              <div className="mt-4 rounded-2xl border border-[#018695]/20 bg-[#018695]/8 p-4 text-xs sm:text-sm text-[#0D2B33]">
                <strong>{t.site['privacy.noSpamTitle']}</strong> {t.site['privacy.noSpamBody']}
              </div>
            </div>
          </div>

          {/* Card 4: Segurança */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/12 text-[#018695]">
                <Lock className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                {t.site['privacy.section4Title']}
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                {t.site['privacy.section4Intro']}
              </p>
              <ul className="space-y-2 pl-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#609E3D] font-bold">✓</span>
                  <span>{t.site['privacy.section4Item1']}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#609E3D] font-bold">✓</span>
                  <span>{t.site['privacy.section4Item2']}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#609E3D] font-bold">✓</span>
                  <span>{t.site['privacy.section4Item3']}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 5: Direitos do Titular (LGPD) */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
                {t.site['privacy.section5Title']}
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>{t.site['privacy.section5Intro']}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  {t.site['privacy.section5Item1']}
                </li>
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  {t.site['privacy.section5Item2']}
                </li>
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  {t.site['privacy.section5Item3']}
                </li>
                <li className="rounded-xl bg-[#FAF8F4] p-3 text-xs sm:text-sm font-medium text-[#0D2B33]">
                  {t.site['privacy.section5Item4']}
                </li>
              </ul>
              <p className="pt-2 text-xs text-[#4A656D]">
                {t.site['privacy.section5Closing']}
              </p>
            </div>
          </div>

          {/* Card 6: Cookies */}
          <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
              {t.site['privacy.section6Title']}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
              <p>
                {t.site['privacy.section6Body']}
              </p>
            </div>
          </div>

          {/* Card 7: Canal de Contato */}
          <div className="rounded-3xl border border-[#018695]/30 bg-gradient-to-br from-white to-[#FAF8F4] p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0D2B33] sm:text-2xl">
              {t.site['privacy.section7Title']}
            </h2>
            <p className="mt-2 text-sm text-[#4A656D]">
              {t.site['privacy.section7Body']}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(t.site['privacy.whatsappGreeting'])}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#609E3D]/30 bg-white p-4 transition hover:border-[#609E3D] hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#609E3D]/15 text-[#2E541A]">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A656D]">{t.site['privacy.whatsappLabel']}</p>
                  <p className="font-display text-sm font-bold text-[#0D2B33]">{BRAND.whatsappDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 rounded-2xl border border-[#018695]/30 bg-white p-4 transition hover:border-[#018695] hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/15 text-[#018695]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A656D]">{t.site['privacy.emailLabel']}</p>
                  <p className="font-display text-sm font-bold text-[#0D2B33]">{BRAND.email}</p>
                </div>
              </a>
            </div>

            <p className="mt-4 text-xs text-[#4A656D]">
              {t.site['privacy.addressLabel']} {BRAND.city} · {t.site['privacy.country']}
            </p>
          </div>
        </div>
      </section>

      {/* 3. PRÉ-FOOTER CTA */}
      <PreFooterCta
        scriptText={t.site['privacy.footerScript']}
        title={t.site['privacy.footerTitle']}
        description={t.site['privacy.footerDescription']}
        primaryButtonText={t.site['privacy.footerPrimary']}
        primaryButtonUrl={buildWhatsAppUrl(t.site['privacy.whatsappGreeting'])}
        secondaryButtonText={t.site['privacy.footerSecondary']}
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
