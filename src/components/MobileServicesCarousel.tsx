import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, Thermometer, Wind } from 'lucide-react';
import { getServicePageById } from '../data/servicePages';
import { CORE_SERVICES } from '../data/shopData';

interface MobileServicesCarouselProps {
  onNavigate: (path: string) => void;
}

const AUTO_SCROLL_PX_PER_SEC = 38;
const EDGE_PAUSE_MS = 900;
const RESUME_DELAY_MS = 1200;
const BUTTON_SCROLL_DURATION_MS = 680;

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
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

export function MobileServicesCarousel({ onNavigate }: MobileServicesCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const posRef = useRef(0);
  const directionRef = useRef<1 | -1>(1); // 1 = right-to-left (forward), -1 = left-to-right (back)
  const edgeHoldUntilRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const isPausedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const manualAnimRef = useRef<number | null>(null);
  const lastProgrammaticWriteRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const getStepWidth = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const firstCard = el.querySelector<HTMLElement>('[data-testid="mobile-service-slide-0"]');
    if (!firstCard) return 0;
    return firstCard.offsetWidth + 16; // card width + gap-4 (16px)
  }, []);

  const getMaxScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return 0;
    return Math.max(0, el.scrollWidth - el.clientWidth);
  }, []);

  const updateActiveDot = useCallback(
    (scrollLeft: number) => {
      const step = getStepWidth();
      const maxScroll = getMaxScroll();
      if (step <= 0) return;

      let idx: number;
      if (maxScroll > 0 && scrollLeft >= maxScroll - 8) {
        idx = CORE_SERVICES.length - 1;
      } else if (scrollLeft <= 8) {
        idx = 0;
      } else {
        idx = Math.round(scrollLeft / step);
      }

      const clamped = Math.max(0, Math.min(CORE_SERVICES.length - 1, idx));
      setActiveIndex((prev) => (prev === clamped ? prev : clamped));
    },
    [getMaxScroll, getStepWidth]
  );

  const scheduleResume = useCallback(
    (delay = RESUME_DELAY_MS) => {
      isPointerDownRef.current = false;
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      resumeTimerRef.current = window.setTimeout(() => {
        resumeTimerRef.current = null;
        if (isPointerDownRef.current || isAnimatingRef.current) return;
        const el = scrollerRef.current;
        if (el) {
          const maxScroll = getMaxScroll();
          posRef.current = el.scrollLeft;
          // Choose sensible direction if the user left it at either real end
          if (maxScroll > 0 && el.scrollLeft >= maxScroll - 4) {
            directionRef.current = -1;
          } else if (el.scrollLeft <= 4) {
            directionRef.current = 1;
          }
        }
        edgeHoldUntilRef.current = 0;
        isPausedRef.current = false;
      }, delay);
    },
    [getMaxScroll]
  );

  const pauseForInteraction = useCallback(() => {
    isPointerDownRef.current = true;
    isPausedRef.current = true;
    if (manualAnimRef.current !== null) {
      cancelAnimationFrame(manualAnimRef.current);
      manualAnimRef.current = null;
      isAnimatingRef.current = false;
    }
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  // Global release listeners guarantee auto-scroll never gets stuck paused
  useEffect(() => {
    const handleRelease = () => {
      if (isPointerDownRef.current) {
        scheduleResume(RESUME_DELAY_MS);
      }
    };
    window.addEventListener('pointerup', handleRelease, { passive: true });
    window.addEventListener('pointercancel', handleRelease, { passive: true });
    window.addEventListener('touchend', handleRelease, { passive: true });
    window.addEventListener('touchcancel', handleRelease, { passive: true });
    return () => {
      window.removeEventListener('pointerup', handleRelease);
      window.removeEventListener('pointercancel', handleRelease);
      window.removeEventListener('touchend', handleRelease);
      window.removeEventListener('touchcancel', handleRelease);
    };
  }, [scheduleResume]);

  // Continuous slow ping-pong auto-scroll on the 4 real cards (never ends),
  // while manual scrolling has true start (01) and end (04) boundaries.
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const el = scrollerRef.current;
      const maxScroll = getMaxScroll();

      if (
        el &&
        maxScroll > 0 &&
        el.offsetParent !== null &&
        !isPausedRef.current &&
        !isPointerDownRef.current &&
        !isAnimatingRef.current
      ) {
        if (now < edgeHoldUntilRef.current) {
          rafId = requestAnimationFrame(tick);
          return;
        }

        if (Math.abs(el.scrollLeft - posRef.current) > 4) {
          posRef.current = el.scrollLeft;
        }

        posRef.current += directionRef.current * AUTO_SCROLL_PX_PER_SEC * dt;

        if (posRef.current >= maxScroll) {
          posRef.current = maxScroll;
          directionRef.current = -1;
          edgeHoldUntilRef.current = now + EDGE_PAUSE_MS;
        } else if (posRef.current <= 0) {
          posRef.current = 0;
          directionRef.current = 1;
          edgeHoldUntilRef.current = now + EDGE_PAUSE_MS;
        }

        lastProgrammaticWriteRef.current = now;
        el.scrollLeft = posRef.current;
        updateActiveDot(posRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current !== null) window.clearTimeout(resumeTimerRef.current);
      if (manualAnimRef.current !== null) cancelAnimationFrame(manualAnimRef.current);
    };
  }, [getMaxScroll, updateActiveDot]);

  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const now = performance.now();
    const isProgrammatic =
      now - lastProgrammaticWriteRef.current < 80 &&
      !isPointerDownRef.current &&
      !isAnimatingRef.current;

    if (!isProgrammatic && !isAnimatingRef.current) {
      isPausedRef.current = true;
      posRef.current = el.scrollLeft;
      scheduleResume(RESUME_DELAY_MS);
    }

    updateActiveDot(el.scrollLeft);
  }, [scheduleResume, updateActiveDot]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      const step = getStepWidth();
      const maxScroll = getMaxScroll();
      if (!el || step <= 0) return;

      pauseForInteraction();
      isPointerDownRef.current = false;
      isAnimatingRef.current = true;

      const startLeft = el.scrollLeft;
      const targetLeft = Math.min(maxScroll, index * step);
      const distance = targetLeft - startLeft;

      if (Math.abs(distance) < 1) {
        isAnimatingRef.current = false;
        scheduleResume(RESUME_DELAY_MS);
        return;
      }

      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / BUTTON_SCROLL_DURATION_MS);
        const nextLeft = startLeft + distance * easeInOutCubic(progress);

        lastProgrammaticWriteRef.current = now;
        el.scrollLeft = nextLeft;
        posRef.current = nextLeft;
        updateActiveDot(nextLeft);

        if (progress < 1) {
          manualAnimRef.current = requestAnimationFrame(tick);
        } else {
          manualAnimRef.current = null;
          isAnimatingRef.current = false;
          scheduleResume(RESUME_DELAY_MS);
        }
      };

      manualAnimRef.current = requestAnimationFrame(tick);
    },
    [getMaxScroll, getStepWidth, pauseForInteraction, scheduleResume, updateActiveDot]
  );

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="mt-6 md:hidden" data-testid="mobile-services-carousel">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        onTouchStart={pauseForInteraction}
        onPointerDown={pauseForInteraction}
        onWheel={() => {
          isPausedRef.current = true;
          scheduleResume(RESUME_DELAY_MS);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Core auto repair services"
        className="no-scrollbar -mx-4 overflow-x-auto overscroll-x-contain pb-8 pt-2"
      >
        <div className="flex w-max items-stretch gap-4 px-4">
          {CORE_SERVICES.map((service, index) => {
            const href = getServicePageById(service.id)?.path || '/#services';
            const isClimateCard = service.id === 'ac-heating';
            const isDualPhoto = Boolean(service.secondaryImage);

            return (
              <article
                key={service.id}
                data-testid={`mobile-service-slide-${index}`}
                className="flex w-[86vw] max-w-[340px] shrink-0"
              >
                <div
                  className={`flex h-full w-full flex-col overflow-hidden rounded-lg border ${
                    isClimateCard
                      ? 'border-[#111827] bg-[#111827] text-white shadow-[0_22px_40px_-12px_rgba(17,24,39,0.4),0_10px_18px_-8px_rgba(17,24,39,0.26)]'
                      : 'border-gray-200 bg-[#F3F4F6] text-[#111827] shadow-[0_20px_38px_-14px_rgba(17,24,39,0.24),0_8px_16px_-8px_rgba(17,24,39,0.14)]'
                  }`}
                >
                  {isClimateCard ? (
                    <div
                      aria-hidden="true"
                      className="flex h-[204px] w-full shrink-0 flex-col justify-center bg-[#0B101B] p-5"
                    >
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1.5 font-semibold text-gray-200">
                            <Wind className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>R-134a / 1234yf</span>
                          </div>
                          <p className="text-[11px] leading-snug text-gray-400">
                            Weight-based recharge &amp; UV leak check
                          </p>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1.5 font-semibold text-gray-200">
                            <Thermometer className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                            <span>Defrost &amp; Heat</span>
                          </div>
                          <p className="text-[11px] leading-snug text-gray-400">
                            Heater core flush &amp; actuator test
                          </p>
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
                    <div className="grid h-[204px] w-full shrink-0 grid-cols-2 gap-px bg-gray-300">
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
                    <div className="h-[204px] w-full shrink-0 overflow-hidden bg-[#111827]">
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
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]" aria-hidden="true" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#EA580C] tabular-nums">
                          {service.number} / 0{CORE_SERVICES.length}
                        </span>
                      </div>
                      <span
                        className={`font-medium ${isClimateCard ? 'text-gray-300' : 'text-gray-500'}`}
                      >
                        {service.startingPrice}
                      </span>
                    </div>

                    <h3
                      className={`mt-2.5 font-display text-[1.65rem] font-bold leading-tight tracking-tight ${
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
      </div>

      {/* Clear scroll cue + minimal position bars */}
      <div className="-mt-3 flex items-center justify-between gap-4 px-0.5">
        <div
          className="flex items-center gap-2"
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

        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
          <ArrowLeftRight className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
          <span>Swipe</span>
        </span>
      </div>
    </div>
  );
}
