import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_ITEMS, REVIEWS} from '../data/restaurant';
import {GeometricDivider} from './GeometricDivider';
import {SafeImage} from './SafeImage';

export function GalleryAndReviews() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIdx]);

  const activeItem = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-charred text-ink-light"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="on-dark text-sm font-medium text-saffron">
              From the table &amp; dining room
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-ink-light"
            >
              Warm light, rising steam
            </h2>
          </div>
          <p className="on-dark text-sm text-ink-light-muted">
            Select any photograph to view closer.
          </p>
        </div>

        {/* Masonry-style editorial grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Tall portrait dining room */}
          <figure className="reveal group relative overflow-hidden rounded-sm bg-spice-elevated lg:col-span-4 lg:row-span-2">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="block h-full w-full text-left focus-visible:outline-offset-[-3px]"
              aria-label={`Open gallery image: ${GALLERY_ITEMS[0].caption}`}
            >
              <SafeImage
                src={GALLERY_ITEMS[0].image}
                alt={GALLERY_ITEMS[0].alt}
                className="aspect-[3/4] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:aspect-auto"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charred/90 via-charred/45 to-transparent p-4 pt-12 text-xs leading-relaxed text-ink-light sm:text-sm">
                {GALLERY_ITEMS[0].caption}
              </figcaption>
            </button>
          </figure>

          {/* 4 landscape food photographs */}
          {GALLERY_ITEMS.slice(1).map((item, i) => {
            const actualIndex = i + 1;
            const spanClass =
              i === 0 || i === 3 ? 'lg:col-span-4' : 'lg:col-span-4';
            return (
              <figure
                key={item.id}
                className={`reveal group relative overflow-hidden rounded-sm bg-spice-elevated ${spanClass}`}
                style={{transitionDelay: `${actualIndex * 50}ms`}}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(actualIndex)}
                  className="block h-full w-full text-left focus-visible:outline-offset-[-3px]"
                  aria-label={`Open gallery image: ${item.caption}`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charred/90 via-charred/40 to-transparent p-4 pt-10 text-xs leading-relaxed text-ink-light">
                    {item.caption}
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        <GeometricDivider variant="dark" className="my-16 sm:my-20" />

        {/* Minimal, elegant guest testimonials */}
        <div id="reviews" aria-labelledby="reviews-heading" className="reveal">
          <div className="max-w-xl">
            <p className="on-dark text-sm font-medium text-saffron">
              Words from our guests
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-ink-light"
            >
              Remembered for warmth as much as spice
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {REVIEWS.map((review, idx) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between border-t border-spice-border pt-6"
                style={{transitionDelay: `${idx * 70}ms`}}
              >
                <p className="on-dark font-display text-lg leading-relaxed font-normal italic text-ink-light sm:text-[19px]">
                  “{review.quote}”
                </p>
                <footer className="mt-6">
                  <p className="text-sm font-semibold text-saffron">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-light-muted">
                    {review.context}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charred/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-spice-border bg-spice-dark text-ink-light transition-colors hover:border-saffron hover:text-saffron"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) =>
                prev === null
                  ? null
                  : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
              );
            }}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-spice-border bg-spice-dark/90 text-ink-light transition-colors hover:border-saffron hover:text-saffron sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <figure
            className="flex max-h-[85vh] max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={activeItem.image}
              alt={activeItem.alt}
              className="max-h-[72vh] w-auto rounded-sm object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-ink-light-muted">
              {activeItem.caption}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) =>
                prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
              );
            }}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-spice-border bg-spice-dark/90 text-ink-light transition-colors hover:border-saffron hover:text-saffron sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
