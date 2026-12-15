/**
 * Transição Náutica Dinâmica (Corte da Esteira de Lancha em Alta Velocidade).
 * Utilizado na base de todos os Heros do site Tô de Férias Turismo Maragogi.
 */
export function NauticalHeroTransition({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none z-10 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="h-16 w-full sm:h-20 lg:h-24 2xl:h-28"
      >
        {/* 1. Esteira turquesa profunda (Wake d'água translúcido) */}
        <polygon
          points="0,32 1440,8 1440,90 0,90"
          fill="rgba(1, 134, 149, 0.45)"
        />
        {/* 2. Lâmina de espuma e brilho solar */}
        <polygon
          points="0,46 1440,18 1440,90 0,90"
          fill="rgba(255, 255, 255, 0.35)"
        />
        {/* 3. Base sólida de conexão com o fundo areia clara */}
        <polygon
          points="0,58 1440,26 1440,90 0,90"
          fill="#FAF8F4"
        />
      </svg>
    </div>
  );
}
