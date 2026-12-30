import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/shopData';

const BUTTON_SCROLL_DURATION_MS = 680;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ReviewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const getStepWidth = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const firstCard = el.querySelector<HTMLElement>('[data-testid="mobile-review-slide-0"]');
    if (!firstCard) return 0;
    return firstCard.offsetWidth + 16; // card width + gap-4 (16px)
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || rafRef.current !== null) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const step = getStepWidth();
      if (!scrollerRef.current || step <= 0) return;
      const maxScroll = Math.max(0, scrollerRef.current.scrollWidth - scrollerRef.current.clientWidth);
      const current = scrollerRef.current.scrollLeft;

      let idx: number;
      if (maxScroll > 0 && current >= maxScroll - 8) {
        idx = CUSTOMER_REVIEWS.length - 1;
      } else {
        idx = Math.round(current / step);
      }

      const clamped = Math.max(0, Math.min(CUSTOMER_REVIEWS.length - 1, idx));
      setActiveIndex((prev) => (prev === clamped ? prev : clamped));
    });
  }, [getStepWidth]);

  const cancelAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
      if (scrollerRef.current) {
        scrollerRef.current.style.scrollSnapType = '';
      }
    }
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      const step = getStepWidth();
      if (!el || step <= 0) return;

      cancelAnimation();

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const targetLeft = Math.min(maxScroll, index * step);
      const startLeft = el.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 1) return;

      const prevSnap = el.style.scrollSnapType;
      el.style.scrollSnapType = 'none';
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / BUTTON_SCROLL_DURATION_MS);
        el.scrollLeft = startLeft + distance * easeInOutCubic(progress);

        if (progress < 1) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          el.style.scrollSnapType = prevSnap;
          animRef.current = null;
        }
      };

      animRef.current = requestAnimationFrame(tick);
    },
    [cancelAnimation, getStepWidth]
  );

  return (
    <section
      id="reviews"
      className="overflow-x-clip bg-[#111827] py-12 text-white md:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end md:gap-6 md:pb-8">
          <div>
            <p className="text-xs font-semibold text-[#EA580C] md:text-sm">Driver Feedback</p>
            <h2
              id="reviews-heading"
              className="mt-1.5 font-display text-[2rem] font-bold leading-[1.06] tracking-tight text-white md:mt-2 md:text-5xl"
            >
              Trusted by Denver SUV &amp; truck owners
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-gray-200 md:gap-3 md:text-sm">
            <div className="flex items-center gap-0.5 text-[#EA580C]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current md:h-4 md:w-4" />
              ))}
            </div>
            <span className="font-semibold text-white tabular-nums">5.0 / 5.0</span>
            <span className="hidden text-gray-500 md:inline" aria-hidden="true">
              ·
            </span>
            <span className="basis-full text-gray-300 md:basis-auto">South Broadway · Wash Park · Baker</span>
          </div>
        </div>

        {/* Mobile-only horizontal manual-scroll review carousel matching Core Services */}
        <div className="mt-6 md:hidden" data-testid="mobile-reviews-carousel">
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onTouchStart={cancelAnimation}
            onPointerDown={cancelAnimation}
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer reviews"
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-pl-4 pb-8 pt-2"
          >
            <div className="flex w-max items-stretch gap-4 px-4">
              {CUSTOMER_REVIEWS.map((review, index) => (
                <figure
                  key={review.id}
                  data-testid={`mobile-review-slide-${index}`}
                  className="flex w-[86vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-lg border border-white/15 border-t-white/25 bg-[#0B101B] p-6 shadow-[0_24px_46px_-12px_rgba(0,0,0,0.92),0_10px_22px_-8px_rgba(0,0,0,0.75)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#EA580C]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 tabular-nums">
                        0{index + 1} / 0{CUSTOMER_REVIEWS.length}
                      </span>
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-gray-200">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-semibold text-white">
                      {review.author}
                      <span className="mx-2 font-normal text-gray-500" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-normal text-gray-300">{review.neighborhood}</span>
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {review.vehicle}
                      <span className="mx-1.5 text-gray-600" aria-hidden="true">
                        ·
                      </span>
                      {review.service}
                      <span className="mx-1.5 text-gray-600" aria-hidden="true">
                        ·
                      </span>
                      {review.dateLabel}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="-mt-3 flex items-center justify-between gap-4 px-0.5">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Choose review slide"
            >
              {CUSTOMER_REVIEWS.map((review, index) => {
                const isCurrent = index === activeIndex;
                return (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => scrollToSlide(index)}
                    aria-label={`View review ${index + 1} from ${review.author}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className="flex h-6 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                  >
                    <span
                      className={`block h-1 rounded-full transition-all duration-500 ease-out ${
                        isCurrent ? 'w-7 bg-[#EA580C]' : 'w-2.5 bg-white/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>Swipe</span>
            </span>
          </div>
        </div>

        {/* Tablet & Desktop grid — unchanged */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded border border-white/12 bg-[#0B101B] p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#EA580C]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-gray-200">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">
                  {review.author}
                  <span className="mx-2 font-normal text-gray-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-normal text-gray-300">{review.neighborhood}</span>
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {review.vehicle}
                  <span className="mx-1.5 text-gray-600" aria-hidden="true">
                    ·
                  </span>
                  {review.service}
                  <span className="mx-1.5 text-gray-600" aria-hidden="true">
                    ·
                  </span>
                  {review.dateLabel}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
