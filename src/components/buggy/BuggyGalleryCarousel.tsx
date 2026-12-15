import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import { BUGGY_GALLERY_SLOTS } from '../../data/media';
import { MediaSlot } from '../common/MediaSlot';
import { useT } from '../../i18n/I18nContext';
import { localizeMediaSlot } from '../../i18n/mediaContent';

export function BuggyGalleryCarousel() {
  const { t, locale } = useT();
  const localizedSlots = BUGGY_GALLERY_SLOTS.map((slot) => localizeMediaSlot(slot, locale));
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const activePhoto = activePhotoId
    ? localizedSlots.find((slot) => slot.id === activePhotoId) ?? null
    : null;

  useEffect(() => {
    if (!activePhotoId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhotoId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhotoId]);

  function scrollByDirection(dir: 'left' | 'right') {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  }

  return (
    <section className="bg-white py-16 sm:py-20 border-t border-[#0D2B33]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC8D0C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B97306]">
              <Images className="h-3.5 w-3.5" />
              {t.site['buggy.galleryBadge']}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              {t.site['buggy.galleryTitle']}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              {t.site['buggy.galleryDescription']}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              aria-label={t.site['buggy.galleryPrevious']}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#DC8D0C] hover:text-[#DC8D0C]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              aria-label={t.site['buggy.galleryNext']}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#DC8D0C] hover:text-[#DC8D0C]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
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
      </div>

      {/* Lightbox */}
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
              aria-label={t.site['buggy.galleryClose']}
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
