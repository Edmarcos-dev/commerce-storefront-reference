import { MouseEvent, useState } from 'react';
import { ArrowUpRight, Thermometer, Wind } from 'lucide-react';
import { getServicePageById } from '../data/servicePages';
import { CORE_SERVICES } from '../data/shopData';
import { MobileServicesCarousel } from './MobileServicesCarousel';

interface ServicesSectionProps {
  onNavigate: (path: string) => void;
}

function ServiceImage({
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
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const [engine, brakes, oil, ac] = CORE_SERVICES;

  const engineHref = getServicePageById(engine.id)?.path || '/#services';
  const brakesHref = getServicePageById(brakes.id)?.path || '/#services';
  const oilHref = getServicePageById(oil.id)?.path || '/#services';
  const acHref = getServicePageById(ac.id)?.path || '/#services';

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="services"
      className="overflow-x-clip bg-white py-12 md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-200 pb-5 md:flex-row md:items-end md:gap-6 md:pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#EA580C] md:text-sm">Core Services</p>
            <h2
              id="services-heading"
              className="mt-1.5 text-balance font-display text-[2rem] font-bold leading-[1.06] tracking-tight text-[#111827] md:mt-2 md:text-5xl"
            >
              Built for Colorado elevation, snow, and daily miles
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-gray-600 md:text-base">
            Open any service page below for full checklists, Denver driving notes, common
            warning signs, and frequently asked questions.
          </p>
        </div>

        <MobileServicesCarousel onNavigate={onNavigate} />

        {/* Asymmetric Commercial Bento Grid (tablet & desktop — unchanged) */}
        <div className="mt-12 hidden gap-6 md:grid lg:grid-cols-12">
          {/* 01 Engine & Diagnostics (5 cols) */}
          <article className="group flex flex-col overflow-hidden rounded border border-gray-200 bg-[#F3F4F6] transition-colors hover:border-gray-400 lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#111827] lg:aspect-auto lg:h-[320px]">
              {engine.image && (
                <ServiceImage
                  src={engine.image}
                  alt={engine.imageAlt}
                  fallbackTitle={engine.title}
                />
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                <span className="tabular-nums">{engine.number}. Core System</span>
                <span>{engine.startingPrice}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827]">
                {engine.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#1F2937] sm:text-[15px]">
                {engine.shortDescription}
              </p>
              <a
                href={engineHref}
                onClick={(e) => handleLinkClick(e, engineHref)}
                className="mt-6 inline-flex min-h-[42px] w-fit items-center gap-1.5 text-sm font-semibold text-[#111827] underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
              >
                <span>View Service Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 02 Brake & Suspension (7 cols — dual-photo showcase for brakes.jpg + suspension.jpg) */}
          <article className="group flex flex-col overflow-hidden rounded border border-gray-200 bg-[#F3F4F6] transition-colors hover:border-gray-400 lg:col-span-7">
            <div className="grid aspect-[16/9] w-full grid-cols-2 gap-px bg-gray-300 lg:aspect-auto lg:h-[320px]">
              <div className="overflow-hidden bg-[#111827]">
                {brakes.image && (
                  <ServiceImage
                    src={brakes.image}
                    alt={brakes.imageAlt}
                    fallbackTitle="Brake Service"
                  />
                )}
              </div>
              <div className="overflow-hidden bg-[#111827]">
                {brakes.secondaryImage && (
                  <ServiceImage
                    src={brakes.secondaryImage}
                    alt={brakes.secondaryImageAlt || 'AWD Suspension'}
                    fallbackTitle="Suspension & Alignment"
                  />
                )}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                <span className="tabular-nums">{brakes.number}. Mountain Stopping &amp; Ride</span>
                <span>{brakes.startingPrice}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827]">
                {brakes.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#1F2937] sm:text-[15px]">
                {brakes.shortDescription} Coated rotors and anti-seize assembly protect your
                undercarriage from Colorado winter de-icer.
              </p>
              <a
                href={brakesHref}
                onClick={(e) => handleLinkClick(e, brakesHref)}
                className="mt-6 inline-flex min-h-[42px] w-fit items-center gap-1.5 text-sm font-semibold text-[#111827] underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
              >
                <span>View Service Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 03 Oil & Preventive Care (7 cols horizontal split) */}
          <article className="group grid overflow-hidden rounded border border-gray-200 bg-[#F3F4F6] transition-colors hover:border-gray-400 sm:grid-cols-12 lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-[#111827] sm:col-span-6 sm:aspect-auto sm:h-full">
              {oil.image && (
                <ServiceImage
                  src={oil.image}
                  alt={oil.imageAlt}
                  fallbackTitle={oil.title}
                />
              )}
            </div>
            <div className="flex flex-col p-6 sm:col-span-6">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                <span className="tabular-nums">{oil.number}. Severe-Duty Interval</span>
                <span>{oil.startingPrice}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827]">
                {oil.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#1F2937] sm:text-[15px]">
                {oil.shortDescription}
              </p>
              <p className="mt-4 border-t border-gray-200 pt-3 text-xs font-medium text-gray-600">
                Typical turnaround: {oil.turnaround}
              </p>
              <a
                href={oilHref}
                onClick={(e) => handleLinkClick(e, oilHref)}
                className="mt-4 inline-flex min-h-[42px] w-fit items-center gap-1.5 text-sm font-semibold text-[#111827] underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
              >
                <span>View Service Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 04 AC & Heating (5 cols — clean architectural industrial climate plate) */}
          <article className="group flex flex-col justify-between overflow-hidden rounded border border-[#111827] bg-[#111827] p-6 text-white transition-colors hover:border-[#EA580C] lg:col-span-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-gray-400">
                <span className="tabular-nums">{ac.number}. Climate &amp; Visibility</span>
                <span className="text-gray-300">{ac.startingPrice}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                {ac.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
                {ac.shortDescription}
              </p>

              {/* Clean architectural climate loop visual */}
              <div
                aria-hidden="true"
                className="mt-6 rounded border border-white/10 bg-[#0B101B] p-4"
              >
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 font-semibold text-gray-200">
                      <Wind className="h-3.5 w-3.5 text-sky-400" />
                      <span>R-134a / R-1234yf</span>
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
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-sky-400 via-gray-500 to-[#EA580C]" />
                  <span className="text-[11px] font-medium text-gray-400 tabular-nums">
                    -10°F to 105°F
                  </span>
                </div>
              </div>
            </div>

            <a
              href={acHref}
              onClick={(e) => handleLinkClick(e, acHref)}
              className="mt-6 inline-flex min-h-[42px] w-fit items-center gap-1.5 text-sm font-semibold text-white underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
            >
              <span>View Service Details</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
