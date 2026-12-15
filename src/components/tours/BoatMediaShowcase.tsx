import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, Play, Video, X } from 'lucide-react';
import { GALLERY_SLOTS } from '../../data/media';
import { MediaSlot } from '../common/MediaSlot';
import { useT } from '../../i18n/I18nContext';
import { localizeMediaSlot } from '../../i18n/mediaContent';

interface YouTubeVideo {
  id: string;
  youtubeId: string;
}

const LANCHA_VIDEOS: YouTubeVideo[] = [
  { id: 'vid-1', youtubeId: 'rVrGwkbu-WE' },
  { id: 'vid-2', youtubeId: 'pQhcEaOEd78' },
  { id: 'vid-3', youtubeId: 'rnQsNZI-tE4' },
  { id: 'vid-4', youtubeId: 'D439lFgjULE' },
  { id: 'vid-5', youtubeId: 'hINmkYQG8qk' },
  { id: 'vid-6', youtubeId: 'hZLbmXndumc' },
  { id: 'vid-7', youtubeId: '0sOShLyaPOA' },
];

export function BoatMediaShowcase() {
  const { t, locale } = useT();
  const localizedSlots = GALLERY_SLOTS.map((slot) => localizeMediaSlot(slot, locale));
  const [activeTab, setActiveTab] = useState<'fotos' | 'videos'>('fotos');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const activePhoto = activePhotoId
    ? localizedSlots.find((slot) => slot.id === activePhotoId) ?? null
    : null;
  const photoScrollRef = useRef<HTMLDivElement | null>(null);
  const videoScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activePhotoId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhotoId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhotoId]);

  function scroll(dir: 'left' | 'right') {
    const el = activeTab === 'fotos' ? photoScrollRef.current : videoScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  }

  return (
    <section className="bg-white py-16 sm:py-20 border-t border-[#0D2B33]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Cabeçalho com Seletor de Abas */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
                {activeTab === 'fotos' ? <Images className="h-3.5 w-3.5" /> : <Video className="h-3.5 w-3.5" />}
                {t.site['boat.mediaBadge']}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              {t.site['boat.mediaTitle']}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              {t.site['boat.mediaDescription']}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Abas Alternadoras */}
            <div className="inline-flex rounded-2xl border border-[#0D2B33]/12 bg-[#FAF8F4] p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('fotos')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition ${
                  activeTab === 'fotos'
                    ? 'bg-[#018695] text-white shadow-xs'
                    : 'text-[#4A656D] hover:text-[#0D2B33]'
                }`}
              >
                <Images className="h-3.5 w-3.5" />
                <span>{t.site['boat.mediaPhotos'].replace('{count}', String(GALLERY_SLOTS.length))}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('videos')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition ${
                  activeTab === 'videos'
                    ? 'bg-[#018695] text-white shadow-xs'
                    : 'text-[#4A656D] hover:text-[#0D2B33]'
                }`}
              >
                <Video className="h-3.5 w-3.5" />
                <span>{t.site['boat.mediaVideos'].replace('{count}', String(LANCHA_VIDEOS.length))}</span>
              </button>
            </div>

            {/* Setas de navegação */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scroll('left')}
                aria-label={t.site['boat.mediaPrevious']}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#018695] hover:text-[#018695]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                aria-label={t.site['boat.mediaNext']}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#018695] hover:text-[#018695]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Conteúdo Aba: FOTOS */}
        {activeTab === 'fotos' && (
          <div
            ref={photoScrollRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {localizedSlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setActivePhotoId(slot.id)}
                className="group relative w-[74vw] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white text-left shadow-sm transition hover:shadow-xl sm:w-[300px] lg:w-[320px]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <MediaSlot
                    media={slot}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#073840]/90 via-[#073840]/40 to-transparent p-5 text-white">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-bold leading-tight">{slot.title}</p>
                      <p className="mt-0.5 text-xs text-white/80">{slot.subtitle}</p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition group-hover:bg-[#DC8D0C]">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Conteúdo Aba: VÍDEOS */}
        {activeTab === 'videos' && (
          <div
            ref={videoScrollRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1"
          >
            {LANCHA_VIDEOS.map((vid, index) => (
              <article
                key={vid.id}
                className="group relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white shadow-md transition duration-300 hover:shadow-xl sm:w-[360px] lg:w-[380px]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?enablejsapi=1&rel=0`}
                    title={t.site[`boat.video.${index}.title`]}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#018695]">
                    <Play className="h-3 w-3 fill-[#018695]" />
                    <span>{t.site['boat.videoOfficial']}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0D2B33] sm:text-lg leading-snug">
                    {t.site[`boat.video.${index}.title`]}
                  </h3>
                  <p className="mt-1 text-xs text-[#4A656D] leading-relaxed">
                    {t.site[`boat.video.${index}.subtitle`]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox para fotos */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073840]/85 p-4 backdrop-blur-sm"
          onClick={() => setActivePhotoId(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhotoId(null)}
              aria-label={t.site['common.closePhoto']}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[75vh] overflow-hidden">
              <MediaSlot
                media={activePhoto}
                className="h-full w-full"
                imgClassName="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="bg-white p-5 text-left">
              <p className="font-display text-lg font-bold text-[#0D2B33]">{activePhoto.title}</p>
              <p className="text-sm text-[#4A656D]">{activePhoto.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
