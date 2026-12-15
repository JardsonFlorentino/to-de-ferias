import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { useT } from '../../i18n/I18nContext';
import { WhatsAppIcon } from '../common/SocialIcons';
import { LanguageSelector } from '../common/LanguageSelector';

export function Navbar() {
  const { t } = useT();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/passeios-de-lancha', label: t.nav.boatTours },
    { to: '/passeios-de-buggy', label: t.nav.buggyTours },
    { to: '/tabua-de-mares', label: t.nav.tideTable },
    { to: '/sobre', label: t.nav.about },
    { to: '/contato', label: t.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#0D2B33]/8 bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center transition hover:opacity-90 focus:outline-none"
            aria-label="Página inicial Tô de Férias Turismo Maragogi"
          >
            <img
              src={BRAND.logoPath}
              alt="Logo Tô de Férias Turismo"
              className="h-11 w-auto object-contain mix-blend-multiply sm:h-13"
            />
          </Link>

          {/* Navegação Desktop */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#018695]/12 text-[#018695]'
                      : 'text-[#0D2B33]/80 hover:bg-[#018695]/8 hover:text-[#018695]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Seletor de Idioma Desktop: PT · EN · ES */}
            <div className="hidden sm:block">
              <LanguageSelector variant="navbar" />
            </div>

            {/* Botão sutil conforme preferência do usuário */}
            <a
              href={buildWhatsAppUrl(
                'Olá! Estou no site da Tô de Férias Turismo e gostaria de informações sobre os passeios em Maragogi.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#018695]/30 bg-white/80 px-4 py-2 text-xs font-bold text-[#018695] transition hover:border-[#018695] hover:bg-[#018695] hover:text-white sm:inline-flex"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366] group-hover:text-white" />
              <span>{t.nav.contactUs}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Abrir menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0D2B33]/12 bg-white text-[#0D2B33] transition hover:border-[#018695] hover:text-[#018695] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Lateral Mobile com backdrop blur */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu principal">
          <div
            className="fixed inset-0 bg-[#073840]/55 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-76 max-w-[85vw] flex-col justify-between bg-[#FAF8F4] p-5 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#0D2B33]/10 pb-4">
                <img
                  src={BRAND.logoPath}
                  alt="Tô de Férias Turismo"
                  className="h-10 w-auto object-contain mix-blend-multiply"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0D2B33]/12 bg-white text-[#0D2B33]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-5 flex flex-col gap-1.5" aria-label="Menu mobile">
                {links.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 text-sm font-bold transition ${
                        isActive
                          ? 'bg-[#018695] text-white shadow-sm'
                          : 'bg-white text-[#0D2B33] hover:bg-[#EDF5F6]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="space-y-4 border-t border-[#0D2B33]/10 pt-4">
              {/* Seletor de Idioma Mobile */}
              <LanguageSelector variant="mobile-drawer" />

              <a
                href={buildWhatsAppUrl(
                  'Olá! Estou no site da Tô de Férias Turismo e gostaria de agendar um passeio em Maragogi.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#018695] bg-white px-4 py-3 text-sm font-bold text-[#018695] transition hover:bg-[#018695] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.nav.cta}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
