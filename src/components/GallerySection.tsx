import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Language, WeddingConfig } from '../types/wedding';
import { PaisleyBorder } from './motifs/PaisleyBorder';

interface GallerySectionProps {
  config: WeddingConfig;
  lang: Language;
}

/**
 * Editorial photo gallery with swipeable full-screen lightbox.
 * Supports touch swipe left/right, keyboard arrows, Escape, and tap controls.
 */
export const GallerySection: React.FC<GallerySectionProps> = ({ config, lang }) => {
  const photos = config.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () =>
      setActiveIndex((idx) =>
        idx === null ? null : (idx - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );
  const next = useCallback(
    () =>
      setActiveIndex((idx) =>
        idx === null ? null : (idx + 1) % photos.length
      ),
    [photos.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, close, prev, next]);

  if (!photos || photos.length === 0) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) prev();
      else next();
    }
  };

  return (
    <section id="gallery" className="mx-auto w-full max-w-[460px] px-5 py-14">
      <PaisleyBorder className="mb-7" />

      <div className="text-center">
        <h2
          className="font-heading text-2xl sm:text-[1.75rem] tracking-wide"
          style={{ color: 'var(--color-primary)' }}
        >
          {config.ui.galleryTitle[lang]}
        </h2>
        <p className="mt-2 text-[17px]" style={{ color: 'var(--color-ink-muted)' }}>
          {config.ui.gallerySubtitle[lang]}
        </p>
      </div>

      {/* Editorial asymmetrical gallery layout */}
      <div className="mt-8 grid grid-cols-2 gap-3">
        {photos.map((photo, idx) => {
          const isWide = idx === photos.length - 1 && photos.length % 2 === 1;
          return (
            <button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border p-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 ${
                isWide ? 'col-span-2 aspect-[1200/630]' : 'aspect-[4/5]'
              }`}
              style={{ borderColor: 'var(--color-accent)' }}
              aria-label={photo.caption[lang]}
            >
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}
      </div>

      {/* Full-screen swipeable lightbox */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[activeIndex].caption[lang]}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-between bg-black/92 px-4 py-5 text-white"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex w-full max-w-lg items-center justify-between">
            <span className="text-sm font-medium tracking-wider opacity-85 tabular-nums">
              {activeIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label={config.ui.closeGallery[lang]}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex w-full max-w-lg flex-1 items-center justify-center py-4">
            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].alt[lang]}
              className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          <p className="max-w-md text-center text-[17px] opacity-90">
            {photos[activeIndex].caption[lang]}
          </p>
        </div>
      )}
    </section>
  );
};
