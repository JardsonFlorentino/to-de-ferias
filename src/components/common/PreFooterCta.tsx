import { Compass } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/brand';
import { useT } from '../../i18n/I18nContext';
import { WhatsAppIcon } from './SocialIcons';

interface PreFooterCtaProps {
  scriptText?: string;
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

export function PreFooterCta({
  scriptText,
  title,
  description,
  primaryButtonText,
  primaryButtonUrl,
  secondaryButtonText,
  secondaryButtonUrl = '/passeios-de-lancha',
}: PreFooterCtaProps) {
  const { t } = useT();
  const resolvedScriptText = scriptText ?? t.site['home.preFooterScript'];
  const resolvedTitle = title ?? t.site['home.preFooterTitle'];
  const resolvedDescription = description ?? t.site['home.preFooterDescription'];
  const resolvedPrimaryText = primaryButtonText ?? t.site['home.preFooterPrimary'];
  const resolvedSecondaryText = secondaryButtonText ?? t.site['home.preFooterSecondary'];
  const whatsappUrl =
    primaryButtonUrl ??
    buildWhatsAppUrl(t.footer.whatsappGreeting);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#073840] via-[#018695] to-[#016874] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
        <p className="font-script text-2xl text-[#F6C86E] sm:text-3xl">
          {resolvedScriptText}
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl leading-tight">
          {resolvedTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base leading-relaxed">
          {resolvedDescription}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#3B7A24] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#2F621C] sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{resolvedPrimaryText}</span>
          </a>

          {resolvedSecondaryText && (
            <a
              href={secondaryButtonUrl}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
            >
              <Compass className="h-4 w-4 text-[#F6C86E]" />
              <span>{resolvedSecondaryText}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
