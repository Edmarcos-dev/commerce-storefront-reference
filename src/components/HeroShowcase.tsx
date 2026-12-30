import { useEffect, useState } from 'react';
import { ArrowRight, Eye, EyeOff, LayoutGrid, Pause, Play } from 'lucide-react';
import { BUSINESS_INFO, HERO_ASSETS, INSPECTION_POINTS } from '../data/shopData';
import { nextInspectionIndex } from '../utils/booking';
import { MobileHeroCarousel } from './MobileHeroCarousel';
import { useIsDesktop } from '../hooks/useIsDesktop';

type ShowcaseMode = 'closed' | 'overview' | 'tour';

export function HeroShowcase() {
  const isDesktop = useIsDesktop();
  const [mode, setMode] = useState<ShowcaseMode>('closed');
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const hoodOpen = mode !== 'closed';
  const isTourView = mode === 'tour';
  const activePoint = INSPECTION_POINTS[activeIndex];

  useEffect(() => {
    if (!isAutoPlaying || !isTourView) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => nextInspectionIndex(current, INSPECTION_POINTS.length));
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isTourView]);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleToggleHood = () => {
    if (hoodOpen) {
      setMode('closed');
      setIsAutoPlaying(false);
    } else {
      setMode('overview');
    }
  };

  const handleTogglePlay = () => {
    if (!isTourView) {
      setMode('tour');
      setIsAutoPlaying(true);
      return;
    }
    setIsAutoPlaying((prev) => !prev);
  };

  const handleSelectPoint = (index: number) => {
    setActiveIndex(index);
    setMode('tour');
    setIsAutoPlaying(false);
  };

  const handleShowOverview = () => {
    setMode('overview');
    setIsAutoPlaying(false);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#111827] text-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 md:px-6 md:pb-12 md:pt-10 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="flex flex-col md:grid md:items-stretch md:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-gray-300 md:text-sm">
              {BUSINESS_INFO.cityStateZip}
              <span className="hidden md:inline">
                <span className="mx-2 text-gray-500" aria-hidden="true">
                  ·
                </span>
                SUVs, Trucks &amp; AWD/4WD
              </span>
            </p>

            <h1
              id="hero-heading"
              className="mt-2 text-balance font-display text-[2.05rem] font-bold leading-[1.02] tracking-tight text-white md:mt-4 md:text-[clamp(2.75rem,5vw,4.35rem)] md:leading-[0.98]"
            >
              Reliable auto repair without the guesswork.
            </h1>

            <p className="hidden md:mt-5 md:block md:max-w-xl md:text-lg md:leading-relaxed md:text-gray-300">
              ASE-certified mechanics in Denver providing transparent estimates, same-day
              diagnostics, and warranty-backed repairs for SUVs, trucks, and AWD vehicles.
            </p>

            <div className="hidden md:mt-8 md:flex md:flex-wrap md:items-center md:gap-3.5">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Services
              </a>
            </div>
          </div>

          {!isDesktop && <MobileHeroCarousel />}

          <div className="mt-5 flex flex-col gap-3 md:hidden">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Services
            </a>
          </div>

          {isDesktop && (
          <div className="hidden overflow-hidden rounded border border-white/15 bg-[#0B101B] md:flex md:flex-col lg:col-span-7">
            <div
              className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#182132] lg:aspect-auto lg:min-h-[360px]"
              data-testid="hero-vehicle-stage"
              data-hood-state={hoodOpen ? 'open' : 'closed'}
              data-showcase-mode={mode}
              data-active-step={activePoint.index}
            >
              {/* Exterior studio shot */}
              {!failedImages.closed ? (
                <img
                  src={HERO_ASSETS.closed}
                  alt="Charcoal gray Toyota 4Runner parked inside Ironworks Auto Care repair bay in Denver with hood closed"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('closed')}
                  className={`absolute inset-0 h-full w-full scale-[1.1] object-cover object-[38%_center] transition-opacity duration-500 ${
                    mode === 'closed' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : (
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1F2937] to-[#111827] text-center transition-opacity duration-500 ${
                    mode === 'closed' ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="font-display text-2xl font-semibold text-gray-300">
                    Toyota 4Runner · Exterior Inspection Bay
                  </p>
                </div>
              )}

              {/* Open-hood overview shot */}
              {!failedImages.open ? (
                <img
                  src={HERO_ASSETS.open}
                  alt="Charcoal gray Toyota 4Runner with hood open under inspection light inside Ironworks Auto Care Denver service bay"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('open')}
                  className={`absolute inset-0 h-full w-full scale-[1.14] object-cover object-[46%_center] transition-opacity duration-500 ${
                    mode === 'overview' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : (
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1F2937] to-[#0B101B] text-center transition-opacity duration-500 ${
                    mode === 'overview' ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="font-display text-2xl font-semibold text-gray-300">
                    Toyota 4Runner · Under-Hood Overview
                  </p>
                </div>
              )}

              {/* Dedicated realistic photo for each Play Tour inspection step (01–04) */}
              {INSPECTION_POINTS.map((point, index) => {
                const isVisible = mode === 'tour' && index === activeIndex;
                return !failedImages[point.id] ? (
                  <img
                    key={point.id}
                    src={point.image}
                    alt={point.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(point.id)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      point.imageClass || 'object-center'
                    } ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                  />
                ) : (
                  <div
                    key={point.id}
                    className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1F2937] to-[#0B101B] text-center transition-opacity duration-500 ${
                      isVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <p className="font-display text-2xl font-semibold text-gray-300">
                      {point.index}. {point.title}
                    </p>
                  </div>
                );
              })}

              {/* Edge scrims tailored for overview vs tour close-up readability */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#0B101B] to-transparent transition-opacity duration-500 ${
                  mode === 'tour' ? 'w-[12%] opacity-40' : 'w-[20%] via-[#0B101B]/60 opacity-100'
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-[#0B101B] to-transparent transition-opacity duration-500 ${
                  mode === 'tour' && activePoint.id === 'ignition'
                    ? 'w-[26%] via-[#0B101B]/85 opacity-100'
                    : mode === 'tour'
                    ? 'w-[12%] opacity-35'
                    : 'w-[28%] via-[#0B101B]/80 opacity-100'
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B101B]/85 via-transparent to-[#0B101B]/25"
              />

              {/* Interactive diagnostic hotspots in Overview mode (desktop/tablet) */}
              {mode === 'overview' && (
                <div className="absolute inset-0 z-10 hidden sm:block" aria-label="Under-hood inspection points">
                  {INSPECTION_POINTS.map((point, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={point.id}
                        type="button"
                        onClick={() => handleSelectPoint(index)}
                        aria-label={`Inspect ${point.label}`}
                        aria-pressed={isActive}
                        style={{ left: `${point.x}%`, top: `${point.y}%` }}
                        className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-bold tabular-nums transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isActive
                            ? 'scale-110 bg-[#EA580C] text-white ring-4 ring-[#EA580C]/40'
                            : 'bg-[#111827]/90 text-gray-100 ring-1 ring-white/50 hover:scale-105 hover:bg-[#EA580C]'
                        }`}
                      >
                        {point.index}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Subtle back-to-overview button while inspecting a close-up photo */}
              {mode === 'tour' && (
                <button
                  type="button"
                  onClick={handleShowOverview}
                  className="absolute right-3 top-3 z-10 inline-flex min-h-[34px] items-center gap-1.5 rounded border border-white/25 bg-[#111827]/85 px-3 text-xs font-medium text-gray-100 backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <LayoutGrid className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                  <span>Overview</span>
                </button>
              )}

              <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-gray-100">
                  {mode === 'closed'
                    ? 'Bay Showcase · Charcoal Toyota 4Runner TRD'
                    : mode === 'overview'
                    ? 'Under-Hood Overview · Pick a point (01–04)'
                    : `Step ${activePoint.index} of 04 · ${activePoint.label}`}
                </p>
                <span className="hidden text-xs text-gray-300 tabular-nums sm:inline">
                  {isAutoPlaying && mode === 'tour' ? 'Tour playing' : 'Click 01–04 to inspect'}
                </span>
              </div>
            </div>

            {/* Interactive Controls Bar */}
            <div className="border-t border-white/10 bg-[#0F172A] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleToggleHood}
                    aria-pressed={hoodOpen}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:text-sm"
                  >
                    {hoodOpen ? (
                      <>
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                        <span>Close Hood View</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Inspect Under the Hood</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isAutoPlaying ? 'Pause inspection walkthrough' : 'Play inspection walkthrough'}
                    className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm ${
                      isAutoPlaying && isTourView
                        ? 'border-[#EA580C] bg-[#EA580C]/15 text-white'
                        : 'border-white/20 text-gray-200 hover:border-white/40 hover:bg-white/5'
                    }`}
                  >
                    {isAutoPlaying && isTourView ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                        <span>Pause Tour</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Play Tour</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Select inspection zone"
                  className="flex items-center gap-1"
                >
                  {INSPECTION_POINTS.map((point, index) => {
                    const isSelected = hoodOpen && index === activeIndex;
                    return (
                      <button
                        key={point.id}
                        type="button"
                        onClick={() => handleSelectPoint(index)}
                        aria-label={`View step ${point.index}: ${point.label}`}
                        aria-pressed={mode === 'tour' && index === activeIndex}
                        className={`min-h-[36px] min-w-[36px] rounded px-2.5 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#EA580C] ${
                          isSelected
                            ? 'bg-white text-[#111827]'
                            : 'text-gray-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {point.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 border-t border-white/10 pt-3.5">
                {hoodOpen ? (
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <p className="text-sm font-semibold text-white">
                      {activePoint.index}. {activePoint.title}
                    </p>
                    <p className="text-xs leading-relaxed text-gray-300 sm:max-w-md sm:text-right">
                      {activePoint.summary}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <p className="text-sm font-medium text-gray-200">
                      {BUSINESS_INFO.tagline}
                    </p>
                    <p className="text-xs text-gray-400">
                      Click Play Tour or 01–04 to inspect each step up close
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* Full-width trust strip anchored across the bottom of the Hero */}
      <div className="hidden border-t border-white/10 bg-[#0B101B] md:block">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2.5 py-4 text-xs font-semibold tracking-wide text-gray-200 sm:justify-start sm:pr-6 sm:text-sm">
            <span className="h-2 w-2 shrink-0 bg-[#EA580C]" aria-hidden="true" />
            <span>24-Month / 24,000-Mile Warranty</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-4 text-xs font-semibold tracking-wide text-gray-200 sm:px-6 sm:text-sm">
            <span className="h-2 w-2 shrink-0 bg-[#EA580C]" aria-hidden="true" />
            <span>ASE Master Technicians</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 py-4 text-xs font-semibold tracking-wide text-gray-200 sm:justify-end sm:pl-6 sm:text-sm">
            <span className="h-2 w-2 shrink-0 bg-[#EA580C]" aria-hidden="true" />
            <span>Serving Denver Since 2016</span>
          </div>
        </div>
      </div>
    </section>
  );
}
