import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { buildWhatsAppUrl } from '../../data/brand';
import { useT } from '../../i18n/I18nContext';
import { WhatsAppIcon } from '../common/SocialIcons';

export function WhatsAppFloat() {
  const { t } = useT();
  const { pathname } = useLocation();
  const [isHeroPassed, setIsHeroPassed] = useState(false);

  useEffect(() => {
    setIsHeroPassed(false);

    const hero = document.querySelector<HTMLElement>('[data-site-hero]');
    if (!hero) {
      setIsHeroPassed(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroPassed(!entry.isIntersecting);
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  if (!isHeroPassed) return null;

  return (
    <a
      href={buildWhatsAppUrl(
        t.site['common.whatsappGreeting']
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.site['common.whatsappAria']}
      className="whatsapp-float-bounce group fixed bottom-4 right-4 z-50 inline-flex items-center justify-center sm:bottom-7 sm:right-7"
    >
      {/* Balão de texto: posicionado absolutamente à esquerda, sem alargar a área de hover */}
      <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] px-4 py-2 font-display text-xs font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
        {t.site['common.whatsappBubble']}
      </span>

      {/* Botão circular pulsante */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_6px_24px_rgba(37,211,102,0.45)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 sm:h-[60px] sm:w-[60px]">
        <span
          aria-hidden="true"
          className="whatsapp-pulse-ring pointer-events-none absolute -inset-1 rounded-full border-2 border-[#25D366]/55"
        />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}
