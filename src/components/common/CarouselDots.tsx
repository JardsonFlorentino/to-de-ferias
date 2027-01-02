interface CarouselDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel: string;
  itemLabel?: string;
  className?: string;
}

/**
 * Indicadores minimalistas de paginação em pontinhos (sem cápsula).
 * O item ativo vira uma bola limpa maior com halo sutil e todos são clicáveis.
 */
export function CarouselDots({
  count,
  activeIndex,
  onSelect,
  ariaLabel,
  itemLabel = 'Ir para o item',
  className = '',
}: CarouselDotsProps) {
  if (count <= 1) return null;

  return (
    <div
      className={`mt-5 flex items-center justify-center gap-1 ${className}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {Array.from({ length: count }).map((_, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-current={isActive ? 'true' : undefined}
            aria-label={`${itemLabel} ${idx + 1} / ${count}`}
            onClick={() => onSelect(idx)}
            className="group inline-flex h-7 w-7 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#017482]"
          >
            <span
              aria-hidden="true"
              className={
                isActive
                  ? 'block h-2.5 w-2.5 rounded-full bg-[#017482] ring-4 ring-[#017482]/15 transition-all duration-200'
                  : 'block h-1.5 w-1.5 rounded-full bg-[#0D2B33]/22 transition-all duration-200 group-hover:scale-125 group-hover:bg-[#017482]/55'
              }
            />
          </button>
        );
      })}
    </div>
  );
}
