import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageSquareQuote, Star, X } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { TESTIMONIAL_SCREENSHOTS, type TestimonialScreenshot } from '../../data/testimonials';
import { InstagramIcon } from '../common/SocialIcons';
import { useT } from '../../i18n/I18nContext';

export function TestimonialsCarousel() {
  const { t } = useT();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [zoomItem, setZoomItem] = useState<TestimonialScreenshot | null>(null);

  useEffect(() => {
    if (!zoomItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomItem]);

  function scrollByDirection(dir: 'left' | 'right') {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.7));
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  }

  const hasRealPrints = TESTIMONIAL_SCREENSHOTS.length > 0;

  return (
    <section className="border-y border-[#0D2B33]/8 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC8D0C]/14 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9A6004]">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              {t.site['home.testimonialBadge']}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              {t.site['home.testimonialTitle']}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              {t.site['home.testimonialDescription']}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-2 hidden items-center gap-1.5 rounded-full border border-[#0D2B33]/12 px-3.5 py-2 text-xs font-bold text-[#0D2B33] transition hover:border-[#DC8D0C] hover:text-[#DC8D0C] sm:inline-flex"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>{BRAND.instagramHandle}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              aria-label={t.site['home.testimonialPrevious']}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-[#FAF8F4] text-[#0D2B33] transition hover:border-[#018695] hover:text-[#018695]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              aria-label={t.site['home.testimonialNext']}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-[#FAF8F4] text-[#0D2B33] transition hover:border-[#018695] hover:text-[#018695]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carrossel de Prints (Formato A) */}
        <div
          ref={scrollRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {hasRealPrints
            ? TESTIMONIAL_SCREENSHOTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setZoomItem(item)}
                  className="group relative w-[68vw] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-[#FAF8F4] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:w-[270px]"
                >
                  <img
                    src={item.src}
                    alt={t.site['home.testimonialFeedback']}
                    loading="lazy"
                    className="aspect-[9/16] w-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#073840]/80 text-white opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))
            : Array.from({ length: 4 }, (_, index) => {
                const number = index + 1;
                const titleKey = index === 1 ? 'home.testimonialGoogle' : index === 2 ? 'home.testimonialInstagram' : 'home.testimonialWhatsApp';
                const hintKey = index === 0 ? 'home.testimonialPraise' : index === 1 ? 'home.testimonialReview' : index === 2 ? 'home.testimonialFeedback' : 'home.testimonialPhoto';
                return (
                <div
                  key={`slot-${number}`}
                  className="flex aspect-[9/14] w-[68vw] shrink-0 snap-start flex-col items-center justify-between rounded-3xl border border-dashed border-[#018695]/30 bg-gradient-to-b from-[#FAF8F4] to-[#EDF5F6] p-6 text-center sm:w-[260px]"
                >
                  <div className="flex items-center gap-1 text-[#DC8D0C]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#018695]/12 text-[#018695]">
                      <MessageSquareQuote className="h-6 w-6" />
                    </div>
                    <p className="font-display text-base font-bold text-[#0D2B33]">
                      {t.site[titleKey].replace('{number}', String(number))}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4A656D]">
                      {t.site[hintKey]}. {t.site['home.testimonialUpload'].split('{path}')[0]}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#016874]">
                        src/assets/depoimentos/
                      </code>
                      {t.site['home.testimonialUpload'].split('{path}')[1]}
                    </p>
                  </div>

                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#018695] shadow-xs">
                    {t.site['home.testimonialFormat']}
                  </span>
                </div>
                );
              })}
        </div>
      </div>

      {/* Lightbox para zoom no print */}
      {zoomItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073840]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.site['home.testimonialFeedback']}
          onClick={() => setZoomItem(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-md overflow-hidden rounded-3xl bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomItem(null)}
              aria-label={t.site['home.testimonialClose']}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#073840]/80 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomItem.src}
              alt={t.site['home.testimonialFeedback']}
              className="max-h-[84vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
