import { MouseEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Phone,
  ShieldCheck,
  Thermometer,
  Wind,
} from 'lucide-react';
import { SERVICE_PAGES, ServicePageContent } from '../data/servicePages';
import { BUSINESS_INFO, CORE_SERVICES, ServiceItem } from '../data/shopData';

interface ServicePageProps {
  page: ServicePageContent;
  service: ServiceItem;
  onNavigate: (path: string) => void;
  onBookService: (serviceTitle: string) => void;
}

function SafePhoto({ src, alt, label }: { src: string; alt: string; label: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#1F2937] p-6 text-center">
        <span className="font-display text-lg font-semibold text-gray-200">{label}</span>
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

export function ServicePage({
  page,
  service,
  onNavigate,
  onBookService,
}: ServicePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  const relatedPages = SERVICE_PAGES.filter((candidate) => candidate.path !== page.path);

  return (
    <article className="bg-white">
      {/* Dark Automotive Service Hero */}
      <section className="bg-[#111827] text-white" aria-labelledby="service-page-heading">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-8 lg:pt-14">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="transition-colors hover:text-white"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/#services"
              onClick={(e) => handleLinkClick(e, '/#services')}
              className="transition-colors hover:text-white"
            >
              Services
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-gray-200">{service.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#EA580C]">{page.kicker}</p>
              <h1
                id="service-page-heading"
                className="mt-2 text-balance font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {page.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-gray-300 sm:text-lg">
                {page.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onBookService(service.title)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <span>Schedule {service.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded border border-white/25 px-5 text-sm font-semibold text-white tabular-nums transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-gray-300 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                  {service.turnaround}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                  24-Month / 24,000-Mile Warranty
                </span>
                <span className="tabular-nums text-white">{service.startingPrice}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              {service.image ? (
                <div className="aspect-[16/10] overflow-hidden rounded border border-white/15 bg-[#0B101B]">
                  <SafePhoto
                    src={service.image}
                    alt={service.imageAlt}
                    label={service.title}
                  />
                </div>
              ) : (
                <div className="rounded border border-white/15 bg-[#0B101B] p-8 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Climate System Diagnostics
                  </p>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div className="rounded border border-white/10 bg-[#111827] p-5">
                      <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
                        <Wind className="h-5 w-5 text-sky-400" aria-hidden="true" />
                        <span>R-134a / R-1234yf</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-gray-300">
                        Electronic and UV dye leak detection, vacuum hold check, and exact weight-based recharge.
                      </p>
                    </div>
                    <div className="rounded border border-white/10 bg-[#111827] p-5">
                      <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
                        <Thermometer className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                        <span>Heater &amp; Defrost</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-gray-300">
                        Heater core flush, blend-door actuator testing, blower diagnostics, and cabin filter airflow.
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-sky-400 via-gray-500 to-[#EA580C]" />
                    <span className="text-xs font-medium text-gray-300 tabular-nums">
                      -10°F to 105°F Tested
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included & Warning Signs */}
      <section className="bg-white py-16 sm:py-20" aria-labelledby="service-overview-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#EA580C]">Why Drivers Choose Ironworks</p>
              <h2
                id="service-overview-heading"
                className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl"
              >
                {page.overviewHeading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#1F2937]">
                {page.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded border border-gray-200 bg-[#F3F4F6] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                  {page.denverTipHeading}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                  {page.denverTipBody}
                </p>
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              <div className="rounded border border-gray-200 bg-[#F3F4F6] p-6">
                <h3 className="font-display text-2xl font-bold text-[#111827]">
                  What’s Included
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#1F2937]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded border border-gray-200 bg-white p-6">
                <h3 className="font-display text-2xl font-bold text-[#111827]">
                  Common Warning Signs
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.commonSymptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-2.5 text-sm text-[#1F2937]">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#EA580C]"
                        aria-hidden="true"
                      />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Denver Process & Vehicles */}
      <section className="bg-[#F3F4F6] py-16 sm:py-20" aria-labelledby="service-process-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#EA580C]">Our Bay Process</p>
            <h2
              id="service-process-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl"
            >
              Clear steps from drop-off to road test
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.processSteps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col rounded border border-gray-200 bg-white p-6"
              >
                <span className="font-display text-3xl font-bold text-[#EA580C] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#111827]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-gray-300 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Common Vehicles &amp; Systems Serviced at {BUSINESS_INFO.street}
            </p>
            <ul className="mt-3 grid gap-2.5 text-sm font-medium text-[#111827] sm:grid-cols-2">
              {page.vehiclesFocus.map((vehicle) => (
                <li key={vehicle} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#EA580C]" aria-hidden="true" />
                  <span>{vehicle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Optional Service Photo Proof Gallery */}
      {page.gallery.length > 0 && (
        <section className="bg-white py-16 sm:py-20" aria-labelledby="service-gallery-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#EA580C]">Inside Our Denver Bay</p>
              <h2
                id="service-gallery-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl"
              >
                Real diagnostic &amp; repair documentation
              </h2>
            </div>

            <div
              className={`mt-8 grid gap-6 ${
                page.gallery.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {page.gallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded border border-gray-200 bg-[#F3F4F6]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#111827]">
                    <SafePhoto src={photo.src} alt={photo.alt} label={photo.caption} />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-medium text-[#1F2937]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Accordion matching FAQPage JSON-LD */}
      <section
        className={`${page.gallery.length > 0 ? 'bg-[#F3F4F6]' : 'bg-white'} py-16 sm:py-20`}
        aria-labelledby="service-faq-heading"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA580C]">Frequently Asked Questions</p>
          <h2
            id="service-faq-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl"
          >
            {service.title} questions from Denver drivers
          </h2>

          <div className="mt-8 divide-y divide-gray-200 rounded border border-gray-200 bg-white">
            {page.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#111827] transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#EA580C]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#EA580C] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#1F2937]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services Internal Linking Block */}
      <section className="bg-[#111827] py-16 text-white sm:py-20" aria-labelledby="related-services-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#EA580C]">More Auto Care Services</p>
              <h2
                id="related-services-heading"
                className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Explore all services at our Denver shop
              </h2>
            </div>
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-200 underline decoration-[#EA580C] decoration-2 underline-offset-4 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {relatedPages.map((related) => {
              const relatedService = CORE_SERVICES.find((s) => s.id === related.serviceId);
              if (!relatedService) return null;

              return (
                <a
                  key={related.path}
                  href={related.path}
                  onClick={(e) => handleLinkClick(e, related.path)}
                  className="group flex flex-col justify-between rounded border border-white/15 bg-white/5 p-6 transition-colors hover:border-[#EA580C] hover:bg-white/[0.08]"
                >
                  <div>
                    <p className="text-xs font-medium text-gray-400 tabular-nums">
                      Service {relatedService.number} · {relatedService.startingPrice}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white group-hover:text-[#EA580C]">
                      {relatedService.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-300">
                      {relatedService.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    <span>Explore Service</span>
                    <ArrowUpRight className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded border border-white/15 bg-[#0B101B] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Ready for an honest written estimate?
              </h3>
              <p className="mt-1 text-sm text-gray-300">
                {BUSINESS_INFO.address} · {BUSINESS_INFO.hoursSummary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onBookService(service.title)}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
