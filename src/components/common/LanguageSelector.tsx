import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useT, type LocaleCode } from '../../i18n/I18nContext';

interface LanguageOption {
  code: LocaleCode;
  label: string;
  name: string;
  flag: string;
}

const LANGUAGES: LanguageOption[] = [
  { code: 'pt', label: 'PT', name: 'Português', flag: '🇧🇷' },
  { code: 'en', label: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'ES', name: 'Español', flag: '🇪🇸' },
];

export function LanguageSelector({ variant = 'navbar' }: { variant?: 'navbar' | 'mobile-drawer' }) {
  const { locale, setLocale, t } = useT();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  // Fechar ao clicar fora
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Modo Mobile Drawer (menu expandido no painel lateral)
  if (variant === 'mobile-drawer') {
    return (
      <div className="flex flex-col gap-2 pt-2 border-t border-[#0D2B33]/10">
        <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4A656D]">
          <Globe className="h-3.5 w-3.5 text-[#018695]" />
          <span>{t.site['common.selectLanguage']}</span>
        </span>
        <div className="grid grid-cols-3 gap-2">
          {LANGUAGES.map((lang) => {
            const active = locale === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLocale(lang.code)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#018695] text-white shadow-sm'
                    : 'bg-[#0D2B33]/6 text-[#0D2B33] hover:bg-[#018695]/12'
                }`}
                aria-pressed={active}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Modo Navbar: Dropdown Compacto [ 🌐 PT ▾ ]
  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-bold transition-all duration-200 ${
          isOpen
            ? 'border-[#018695] bg-[#018695]/12 text-[#018695] shadow-xs'
            : 'border-[#0D2B33]/15 bg-white/80 text-[#0D2B33] hover:border-[#018695]/50 hover:bg-white hover:text-[#018695]'
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`${currentLang.label} - ${t.site['common.selectLanguage']}`}
      >
        <span className="text-sm leading-none">{currentLang.flag}</span>
        <span className="text-xs uppercase tracking-wide">{currentLang.label}</span>
        <ChevronDown
          className={`h-3 w-3 text-[#0D2B33]/60 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#018695]' : ''
          }`}
        />
      </button>

      {/* Menu suspenso (Dropdown) */}
      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-38 origin-top-right rounded-2xl border border-[#0D2B33]/10 bg-white/95 p-1.5 shadow-xl shadow-[#0D2B33]/10 backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-150">
          {LANGUAGES.map((lang) => {
            const active = locale === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setLocale(lang.code);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#018695] text-white'
                    : 'text-[#0D2B33] hover:bg-[#018695]/10 hover:text-[#018695]'
                }`}
                role="menuitem"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">{lang.flag}</span>
                  <span>{lang.name}</span>
                </div>
                <span className={`text-[10px] font-bold ${active ? 'text-white/80' : 'text-[#4A656D]'}`}>
                  {lang.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
