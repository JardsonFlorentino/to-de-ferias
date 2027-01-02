import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import { GALLERY_SLOTS } from '../../data/media';
import { MediaSlot } from '../common/MediaSlot';
import { CarouselDots } from '../common/CarouselDots';
import { useT } from '../../i18n/I18nContext';
import { localizeMediaSlot } from '../../i18n/mediaContent';

export function PhotoGalleryCarousel() {
  const { t, locale } = useT();
  const localizedSlots = GALLERY_SLOTS.map((slot) => localizeMediaSlot(slot, locale));
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotCount, setDotCount] = useState(localizedSlots.length);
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

  function getStep(): number {
    const el = scrollRef.current;
    if (!el) return 320;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return el.clientWidth;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || '16') || 16;
    return first.offsetWidth + gap;
  }

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 4) {
      setActiveIndex(0);
      return;
    }
    if (el.scrollLeft >= maxScroll - 4) {
      setActiveIndex(dotCount - 1);
      return;
    }
    const idx = Math.round(el.scrollLeft / getStep());
    setActiveIndex(Math.min(dotCount - 1, Math.max(0, idx)));
  }

  function scrollToIndex(index: number) {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const step = getStep();
    const target = index >= dotCount - 1 ? maxScroll : Math.min(index * step, maxScroll);
    setActiveIndex(index);
    el.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateStops = () => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const step = getStep();
      const stops =
        maxScroll <= 4
          ? 1
          : Math.min(localizedSlots.length, Math.max(2, Math.round(maxScroll / step) + 1));
      setDotCount(stops);
      setActiveIndex((prev) => Math.min(stops - 1, Math.max(0, prev)));
    };

    updateStops();
    window.addEventListener('resize', updateStops);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateStops);
      observer.observe(el);
    }
    return () => {
      window.removeEventListener('resize', updateStops);
      observer?.disconnect();
    };
  }, [localizedSlots.length]);

  function scrollByDirection(dir: 'left' | 'right') {
    const el = scrollRef.current;
    if (!el) return;
    const step = getStep();
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#016975]">
            <Images className="h-3.5 w-3.5" />
            {t.site['home.galleryBadge']}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
            {t.site['home.galleryTitle']}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
            {t.site['home.galleryDescription']}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByDirection('left')}
            aria-label={t.site['home.galleryPrevious']}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#018695] hover:text-[#018695]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('right')}
            aria-label={t.site['home.galleryNext']}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#018695] hover:text-[#018695]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {localizedSlots.map((slot) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => setActivePhotoId(slot.id)}
            className="group relative w-full shrink-0 snap-start overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white text-left shadow-sm transition hover:shadow-xl sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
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

      <CarouselDots
        count={dotCount}
        activeIndex={activeIndex}
        onSelect={scrollToIndex}
        ariaLabel={t.site['home.galleryTitle']}
        itemLabel={locale === 'es' ? 'Ir a la foto' : locale === 'en' ? 'Go to photo' : 'Ir para a foto'}
      />

      {/* Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073840]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhotoId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhotoId(null)}
              aria-label={t.site['common.closePhoto']}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#073840]/80 text-white backdrop-blur-sm transition hover:bg-[#073840]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-full bg-[#073840] object-contain"
            />
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0D2B33]">{activePhoto.title}</h3>
                <p className="text-xs text-[#4A656D]">{activePhoto.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
