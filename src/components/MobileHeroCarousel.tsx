import { useCallback, useEffect, useRef, useState } from 'react';
import { INSPECTION_POINTS } from '../data/shopData';

const SLOW_SCROLL_DURATION_MS = 780;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function MobileHeroCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeIndex = Math.round(scrollProgress);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      if (!scrollerRef.current || scrollerRef.current.clientWidth === 0) return;
      const next = scrollerRef.current.scrollLeft / scrollerRef.current.clientWidth;
      setScrollProgress(Math.max(0, Math.min(INSPECTION_POINTS.length - 1, next)));
    });
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      if (!el) return;

      if (animRef.current !== null) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }

      const targetLeft = index * el.clientWidth;
      if (reducedMotion) {
        el.scrollTo({ left: targetLeft });
        return;
      }

      const startLeft = el.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 1) return;

      const startTime = performance.now();
      const prevSnap = el.style.scrollSnapType;
      el.style.scrollSnapType = 'none';

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / SLOW_SCROLL_DURATION_MS);
        const eased = easeInOutCubic(progress);
        el.scrollLeft = startLeft + distance * eased;

        if (progress < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          el.style.scrollSnapType = prevSnap;
          animRef.current = null;
        }
      };

      animRef.current = requestAnimationFrame(step);
    },
    [reducedMotion]
  );

  const cancelAutoAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
      if (scrollerRef.current) {
        scrollerRef.current.style.scrollSnapType = '';
      }
    }
  }, []);

  return (
    <div className="mt-5 md:hidden" data-testid="mobile-hero-carousel">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        onTouchStart={cancelAutoAnimation}
        onPointerDown={cancelAutoAnimation}
        role="region"
        aria-roledescription="carousel"
        aria-label="Diagnostic inspection gallery"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {INSPECTION_POINTS.map((point, index) => {
          const offset = scrollProgress - index;
          const absOffset = Math.min(1, Math.abs(offset));
          const cardScale = reducedMotion ? 1 : 1 - absOffset * 0.04;
          const cardOpacity = reducedMotion ? 1 : 1 - absOffset * 0.28;
          const imageShiftPct = reducedMotion ? 0 : Math.max(-7, Math.min(7, offset * 9));

          return (
            <article
              key={point.id}
              data-testid={`mobile-carousel-slide-${index}`}
              className="w-full shrink-0 snap-center snap-always px-4 pb-8 pt-1"
            >
              <div
                style={{
                  transform: `scale(${cardScale.toFixed(4)})`,
                  opacity: Number(cardOpacity.toFixed(4)),
                }}
                className="flex flex-col will-change-transform"
              >
                <div className="mb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EA580C] tabular-nums">
                      {point.index} / 0{INSPECTION_POINTS.length}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-[1.45rem] font-bold leading-tight tracking-tight text-white">
                    {point.title}
                  </h2>
                  <p className="mt-1 min-h-[2.6rem] text-xs leading-relaxed text-gray-300">
                    {point.summary}
                  </p>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/15 border-t-white/25 bg-[#0B101B] shadow-[0_28px_52px_-10px_rgba(0,0,0,0.96),0_14px_26px_-6px_rgba(0,0,0,0.88)]">
                  {!failedImages[point.id] ? (
                    <img
                      src={point.image}
                      alt={point.imageAlt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'low'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [point.id]: true }))
                      }
                      style={{
                        transform: `translate3d(${imageShiftPct.toFixed(2)}%, 0, 0) scale(${
                          point.id === 'ignition' ? 1.22 : 1.12
                        })`,
                      }}
                      className={`h-full w-full object-cover will-change-transform ${
                        point.id === 'ignition' ? 'object-[22%_center]' : 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1F2937] to-[#0B101B] px-4 text-center">
                      <p className="font-display text-xl font-semibold text-gray-300">
                        {point.index}. {point.title}
                      </p>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Minimal position bars */}
      <div
        className="-mt-3 flex items-center justify-center gap-2"
        role="group"
        aria-label="Choose inspection slide"
      >
        {INSPECTION_POINTS.map((point, index) => {
          const isCurrent = index === activeIndex;
          return (
            <button
              key={point.id}
              type="button"
              onClick={() => scrollToSlide(index)}
              aria-label={`View ${point.index}: ${point.title}`}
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
    </div>
  );
}
