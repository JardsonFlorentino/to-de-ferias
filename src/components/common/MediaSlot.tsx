import { useState } from 'react';
import { Camera } from 'lucide-react';
import type { MediaSlotConfig } from '../../data/media';
import { useT } from '../../i18n/I18nContext';
import { localizeMediaSlot } from '../../i18n/mediaContent';

interface MediaSlotProps {
  media: MediaSlotConfig;
  className?: string;
  imgClassName?: string;
  showPlaceholderBadge?: boolean;
  priority?: boolean;
}

const THEME_STYLES: Record<MediaSlotConfig['theme'], string> = {
  lagoon: 'from-[#073840] via-[#018695] to-[#1BB3C1]',
  sandbar: 'from-[#016874] via-[#018695] to-[#E6B86A]',
  palm: 'from-[#0E4D45] via-[#378855] to-[#609E3D]',
  sunset: 'from-[#0D2B33] via-[#B97306] to-[#DC8D0C]',
  reef: 'from-[#064E5B] via-[#018695] to-[#609E3D]',
  boat: 'from-[#073840] via-[#018695] to-[#0A9CAD]',
};

/**
 * Renderiza a foto real quando disponível em `public/images/...`.
 * Caso o arquivo ainda não tenha sido enviado, exibe um visual costeiro
 * harmonizado com a identidade Tô de Férias (sem imagem quebrada).
 */
export function MediaSlot({
  media,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  showPlaceholderBadge = true,
  priority = false,
}: MediaSlotProps) {
  const { t, locale } = useT();
  const localizedMedia = localizeMediaSlot(media, locale);
  const [hasError, setHasError] = useState(false);

  if (!hasError) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={localizedMedia.src}
          alt={localizedMedia.alt}
          width={1200}
          height={800}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          onError={() => setHasError(true)}
          className={imgClassName}
          style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${THEME_STYLES[localizedMedia.theme]} ${className}`}
      role="img"
      aria-label={localizedMedia.alt}
    >
      {/* Brilho solar + ondas estilizadas */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#DC8D0C]/30 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-white/15 blur-2xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 400 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-35"
        aria-hidden="true"
      >
        <path
          d="M0,120 C75,85 150,140 230,105 C300,74 355,115 400,92 L400,180 L0,180 Z"
          fill="rgba(255,255,255,0.28)"
        />
        <path
          d="M0,142 C95,112 175,155 265,126 C330,105 370,132 400,122 L400,180 L0,180 Z"
          fill="rgba(255,255,255,0.42)"
        />
      </svg>

      {showPlaceholderBadge && (
        <div className="relative z-10 flex h-full w-full flex-col justify-end p-5 text-white">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
            <Camera className="h-3.5 w-3.5 text-[#F6C86E]" />
            <span>{t.site['common.photoPlaceholder']}</span>
          </div>
          <p className="mt-2 font-display text-lg font-bold leading-tight drop-shadow-sm">
            {localizedMedia.title}
          </p>
          <p className="mt-0.5 text-xs text-white/85">{localizedMedia.subtitle}</p>
        </div>
      )}
    </div>
  );
}
