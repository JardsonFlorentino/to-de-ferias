import { Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { BOAT_TOURS } from '../../data/tours';
import { useT } from '../../i18n/I18nContext';
import { InstagramIcon, WhatsAppIcon } from '../common/SocialIcons';

export function Footer() {
  const { t } = useT();
  const localizedTourNames = t.footer.tourNames;

  return (
    <footer className="bg-[#073840] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-10">
          {/* Marca */}
          <div className="col-span-2 flex flex-col items-center text-center lg:col-span-1">
            <Link to="/" className="inline-flex items-center justify-center mx-auto transition-transform hover:scale-105">
              <img
                src="/images/logo-todeferias-sticker.png"
                alt="Tô de Férias Turismo Maragogi"
                width={312}
                height={160}
                loading="lazy"
                className="h-20 w-auto object-contain mx-auto drop-shadow-md"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {t.footer.description}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.instagramAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-[#DC8D0C]"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={buildWhatsAppUrl(t.site['footer.whatsappGreeting'])}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsappAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-display text-base font-bold text-white">{t.footer.linksTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="transition hover:text-[#F6C86E]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/passeios-de-lancha" className="transition hover:text-[#F6C86E]">
                  {t.nav.boatTours}
                </Link>
              </li>
              <li>
                <Link to="/passeios-de-buggy" className="transition hover:text-[#F6C86E]">
                  {t.nav.buggyTours}
                </Link>
              </li>
              <li>
                <Link to="/tabua-de-mares" className="transition hover:text-[#F6C86E]">
                  {t.nav.tideTable}
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="transition hover:text-[#F6C86E]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contato" className="transition hover:text-[#F6C86E]">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade" className="transition hover:text-[#F6C86E]">
                  {t.footer.privacyPolicy}
                </Link>
              </li>
            </ul>
          </div>

          {/* Passeios */}
          <div>
            <h3 className="font-display text-base font-bold text-white">{t.footer.toursTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {BOAT_TOURS.map((tour) => (
                <li key={tour.id}>
                  <Link
                    to={`/passeios-de-lancha#${tour.slug}`}
                    className="transition hover:text-[#F6C86E]"
                  >
                    {localizedTourNames[tour.id] ?? tour.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atendimento */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-display text-base font-bold text-white">{t.footer.contactTitle}</h3>
            <address className="mt-4 space-y-3 not-italic text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={buildWhatsAppUrl(t.site['footer.whatsappQuestions'])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F6C86E]"
                >
                  {BRAND.whatsappDisplay}
                </a>
                {BRAND.whatsappIsPlaceholder && (
                  <span className="ml-1.5 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">
                    {t.site['footer.temporary']}
                  </span>
                )}
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F6C86E]" />
                <span className="break-all">
                  {BRAND.email}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F6C86E]" />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F6C86E]"
                >
                  {BRAND.instagramHandle}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F6C86E]" />
                <span>{t.footer.location}</span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/65 lg:flex-row">
          <p>{t.footer.rights}</p>

          <div className="flex items-center gap-3 text-white/70">
            <Link to="/politica-de-privacidade" className="transition hover:text-white hover:underline">
              {t.footer.privacyAndLgpd}
            </Link>
            <span>·</span>
            <span>{t.site['footer.location']}</span>
          </div>

          {/* Desenvolvido por */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-white/60">{t.site['footer.developerCredit']}</span>
            <a
              href="https://jardsonflorentino.com.br"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.developerAria}
              title={t.footer.developerTitle}
              className="inline-flex items-center justify-center transition-all duration-200 hover:scale-110 hover:opacity-90"
            >
              <img
                src="/images/developer/jardson-logo.svg"
                alt={t.footer.developerAlt}
                width={25}
                height={24}
                loading="lazy"
                className="h-6 w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
