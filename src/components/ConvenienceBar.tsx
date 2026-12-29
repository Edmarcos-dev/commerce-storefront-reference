import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, FileText, KeyRound, MessageSquareText } from 'lucide-react';
import { CONVENIENCE_ITEMS } from '../data/shopData';

const ICONS = {
  dvi: Camera,
  estimates: FileText,
  updates: MessageSquareText,
  dropoff: KeyRound,
} as const;

const SLOW_SCROLL_DURATION_MS = 780;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ConvenienceBar() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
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
      setScrollProgress(Math.max(0, Math.min(CONVENIENCE_ITEMS.length - 1, next)));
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
    <section
      id="why-us"
      className="overflow-x-clip border-b border-gray-200 bg-[#F3F4F6] py-10 md:py-16"
      aria-labelledby="why-us-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-300 pb-5 md:flex-row md:items-end md:gap-4 md:pb-6">
          <div>
            <p className="text-xs font-semibold text-[#EA580C] md:text-sm">
              Why Choose Ironworks
            </p>
            <h2
              id="why-us-heading"
              className="mt-1 font-display text-[1.85rem] font-bold leading-[1.06] tracking-tight text-[#111827] md:text-4xl"
            >
              Clear proof before every approval
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-gray-600 md:text-sm">
            No mystery line items, no waiting on hold, and no work performed without your
            written sign-off.
          </p>
        </div>

        {/* Mobile-only horizontal one-at-a-time carousel matching the hero */}
        <div className="mt-5 md:hidden" data-testid="mobile-why-us-carousel">
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onTouchStart={cancelAutoAnimation}
            onPointerDown={cancelAutoAnimation}
            role="region"
            aria-roledescription="carousel"
            aria-label="Why choose Ironworks highlights"
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          >
            {CONVENIENCE_ITEMS.map((item, index) => {
              const Icon = ICONS[item.id as keyof typeof ICONS];
              const offset = scrollProgress - index;
              const absOffset = Math.min(1, Math.abs(offset));
              const cardScale = reducedMotion ? 1 : 1 - absOffset * 0.04;
              const cardOpacity = reducedMotion ? 1 : 1 - absOffset * 0.25;

              return (
                <article
                  key={item.id}
                  data-testid={`mobile-why-us-slide-${index}`}
                  className="flex w-full shrink-0 snap-center snap-always px-4 pb-7 pt-2"
                >
                  <div
                    style={{
                      transform: `scale(${cardScale.toFixed(4)})`,
                      opacity: Number(cardOpacity.toFixed(4)),
                    }}
                    className="flex h-full min-h-[200px] w-full flex-col rounded-lg border border-gray-200 border-t-white bg-white p-6 shadow-[0_22px_40px_-14px_rgba(17,24,39,0.22),0_8px_18px_-8px_rgba(17,24,39,0.12)] will-change-transform"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]"
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EA580C] tabular-nums">
                          {item.index} / 0{CONVENIENCE_ITEMS.length}
                        </span>
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded border border-gray-200 bg-[#F3F4F6]">
                        <Icon className="h-4.5 w-4.5 text-[#EA580C]" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[1.6rem] font-bold leading-tight tracking-tight text-[#111827]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Minimal position bars matching the hero carousel */}
          <div
            className="-mt-2 flex items-center justify-center gap-2"
            role="group"
            aria-label="Choose benefit slide"
          >
            {CONVENIENCE_ITEMS.map((item, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(index)}
                  aria-label={`View ${item.index}: ${item.title}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="flex h-6 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-500 ease-out ${
                      isCurrent ? 'w-7 bg-[#EA580C]' : 'w-2.5 bg-gray-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Tablet & Desktop grid — unchanged */}
        <div className="mt-8 hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-300">
          {CONVENIENCE_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS];
            return (
              <div
                key={item.id}
                className={`flex flex-col ${
                  idx === 0
                    ? 'lg:pr-7'
                    : idx === CONVENIENCE_ITEMS.length - 1
                    ? 'lg:pl-7'
                    : 'lg:px-7'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-gray-500 tabular-nums">
                    {item.index}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
