import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, X } from 'lucide-react';

const STORAGE_KEY = 'todeferias_cookie_consent_v1';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        // Exibe suavemente após 800ms para evitar qualquer impacto em Core Web Vitals (CLS)
        const timer = setTimeout(() => {
          setVisible(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // Fallback em caso de modo restrito no navegador
      setVisible(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignora erro em modo anônimo estrito
    }
    setVisible(false);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'dismissed');
    } catch {
      // Ignora erro
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Consentimento de Privacidade e Cookies"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl transition-all duration-300 ease-out sm:bottom-6 sm:left-6 sm:right-auto animate-in fade-in slide-in-from-bottom-5"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-[#073840]/96 p-5 text-white shadow-2xl shadow-black/40 backdrop-blur-md sm:p-6">
        {/* Glow decorativo sutil */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#018695]/30 blur-2xl" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#DC8D0C]/20 text-[#F6C86E]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-bold tracking-wide text-white">
              Sua Privacidade e Segurança (LGPD)
            </span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Fechar aviso"
            className="rounded-lg p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">
          Utilizamos cookies essenciais para garantir o funcionamento do site, calcular com exatidão
          as previsões da tábua de marés e oferecer o melhor atendimento personalizado para os seus
          passeios em Maragogi, conforme a nossa{' '}
          <Link
            to="/politica-de-privacidade"
            onClick={() => handleAccept()}
            className="font-semibold text-[#8CE6EF] underline decoration-[#8CE6EF]/50 underline-offset-2 transition hover:text-white"
          >
            Política de Privacidade
          </Link>
          .
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
          <Link
            to="/politica-de-privacidade"
            className="text-xs font-semibold text-white/70 transition hover:text-white hover:underline"
          >
            Saiba mais sobre a LGPD
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAccept}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#609E3D] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#609E3D]/30 transition hover:bg-[#4B7E2E]"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Aceitar e Continuar</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
