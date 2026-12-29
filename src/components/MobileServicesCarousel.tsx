import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Thermometer, Wind } from 'lucide-react';
import { getServicePageById } from '../data/servicePages';
import { CORE_SERVICES } from '../data/shopData';

interface MobileServicesCarouselProps {
  onNavigate: (path: string) => void;
}

const SLOW_SCROLL_DURATION_MS = 780;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function CarouselImage({
  src,
  alt,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#1F2937] p-4 text-center">
        <span className="font-display text-lg font-semibold text-gray-200">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

export function MobileServicesCarousel({ onNavigate }: MobileServicesCarouselProps) {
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
      setScrollProgress(Math.max(0, Math.min(CORE_SERVICES.length - 1, next)));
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

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="mt-6 md:hidden" data-testid="mobile-services-carousel">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        onTouchStart={cancelAutoAnimation}
        onPointerDown={cancelAutoAnimation}
        role="region"
        aria-roledescription="carousel"
        aria-label="Core auto repair services"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {CORE_SERVICES.map((service, index) => {
          const href = getServicePageById(service.id)?.path || '/#services';
          const isClimateCard = service.id === 'ac-heating';
          const isDualPhoto = Boolean(service.secondaryImage);
          const offset = scrollProgress - index;
          const absOffset = Math.min(1, Math.abs(offset));
          const cardScale = reducedMotion ? 1 : 1 - absOffset * 0.04;
          const cardOpacity = reducedMotion ? 1 : 1 - absOffset * 0.25;

          return (
            <article
              key={service.id}
              data-testid={`mobile-service-slide-${index}`}
              className="flex w-full shrink-0 snap-center snap-always px-4 pb-8 pt-2"
            >
              <div
                style={{
                  transform: `scale(${cardScale.toFixed(4)})`,
                  opacity: Number(cardOpacity.toFixed(4)),
                }}
                className={`flex h-full w-full flex-col overflow-hidden rounded-lg border will-change-transform ${
                  isClimateCard
                    ? 'border-[#111827] bg-[#111827] text-white shadow-[0_24px_44px_-12px_rgba(17,24,39,0.42),0_10px_20px_-8px_rgba(17,24,39,0.28)]'
                    : 'border-gray-200 bg-[#F3F4F6] text-[#111827] shadow-[0_22px_42px_-14px_rgba(17,24,39,0.24),0_8px_18px_-8px_rgba(17,24,39,0.14)]'
                }`}
              >
                {/* Fixed-height top visual slot so all 4 cards match pixel height */}
                {isClimateCard ? (
                  <div
                    aria-hidden="true"
                    className="flex h-[208px] w-full shrink-0 flex-col justify-center bg-[#0B101B] p-5"
                  >
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 font-semibold text-gray-200">
                          <Wind className="h-3.5 w-3.5 text-sky-400" />
                          <span>R-134a / 1234yf</span>
                        </div>
                        <p className="text-gray-400">Weight-based recharge &amp; UV leak check</p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 font-semibold text-gray-200">
                          <Thermometer className="h-3.5 w-3.5 text-[#EA580C]" />
                          <span>Defrost &amp; Heat</span>
                        </div>
                        <p className="text-gray-400">Heater core flush &amp; actuator test</p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center gap-2">
                      <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-sky-400 via-gray-500 to-[#EA580C]" />
                      <span className="text-[11px] font-medium text-gray-400 tabular-nums">
                        -10°F to 105°F
                      </span>
                    </div>
                  </div>
                ) : isDualPhoto ? (
                  <div className="grid h-[208px] w-full shrink-0 grid-cols-2 gap-px bg-gray-300">
                    <div className="overflow-hidden bg-[#111827]">
                      {service.image && (
                        <CarouselImage
                          src={service.image}
                          alt={service.imageAlt}
                          fallbackTitle="Brake Service"
                        />
                      )}
                    </div>
                    <div className="overflow-hidden bg-[#111827]">
                      {service.secondaryImage && (
                        <CarouselImage
                          src={service.secondaryImage}
                          alt={service.secondaryImageAlt || 'AWD Suspension'}
                          fallbackTitle="Suspension & Alignment"
                        />
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="h-[208px] w-full shrink-0 overflow-hidden bg-[#111827]">
                    {service.image && (
                      <CarouselImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                      />
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EA580C] tabular-nums">
                        {service.number} / 0{CORE_SERVICES.length}
                      </span>
                    </div>
                    <span
                      className={`font-medium ${
                        isClimateCard ? 'text-gray-300' : 'text-gray-500'
                      }`}
                    >
                      {service.startingPrice}
                    </span>
                  </div>

                  <h3
                    className={`mt-2.5 font-display text-[1.75rem] font-bold leading-tight tracking-tight ${
                      isClimateCard ? 'text-white' : 'text-[#111827]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2 flex-1 text-sm leading-relaxed ${
                      isClimateCard ? 'text-gray-300' : 'text-[#1F2937]'
                    }`}
                  >
                    {service.shortDescription}
                  </p>

                  <a
                    href={href}
                    onClick={(e) => handleLinkClick(e, href)}
                    className={`mt-5 inline-flex min-h-[40px] w-fit items-center gap-1.5 text-sm font-semibold underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] ${
                      isClimateCard ? 'text-white' : 'text-[#111827]'
                    }`}
                  >
                    <span>View Service Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Minimal position bars matching hero and why-us */}
      <div
        className="-mt-3 flex items-center justify-center gap-2"
        role="group"
        aria-label="Choose service slide"
      >
        {CORE_SERVICES.map((service, index) => {
          const isCurrent = index === activeIndex;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => scrollToSlide(index)}
              aria-label={`View ${service.number}: ${service.title}`}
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
  );
}
