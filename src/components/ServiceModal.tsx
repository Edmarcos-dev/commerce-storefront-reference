import { useEffect, useRef } from 'react';
import { ArrowRight, Check, Clock, ShieldCheck, X } from 'lucide-react';
import { ServiceItem } from '../data/shopData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onBookService }: ServiceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 bg-[#111827] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-medium text-gray-300">
              Service {service.number}
              <span className="mx-2 text-gray-500" aria-hidden="true">
                ·
              </span>
              {service.startingPrice}
            </p>
            <h2
              id="service-modal-title"
              className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {service.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-white/20 text-gray-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6">
          {service.image && (
            <div
              className={`mb-6 grid gap-3 ${service.secondaryImage ? 'sm:grid-cols-2' : 'grid-cols-1'}`}
            >
              <div className="aspect-[16/10] overflow-hidden rounded bg-[#111827]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              {service.secondaryImage && (
                <div className="aspect-[16/10] overflow-hidden rounded bg-[#111827]">
                  <img
                    src={service.secondaryImage}
                    alt={service.secondaryImageAlt || service.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
          )}

          <p className="text-base leading-relaxed text-[#1F2937]">{service.shortDescription}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-gray-200 py-3.5 text-sm text-gray-700">
            <span className="inline-flex items-center gap-2 font-medium">
              <Clock className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              {service.turnaround}
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              24-Month / 24,000-Mile Warranty
            </span>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-bold text-[#111827]">
                What’s Included
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1F2937]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#111827]">
                Common Warning Signs
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.commonSymptoms.map((symptom) => (
                  <li
                    key={symptom}
                    className="flex items-start gap-2.5 text-sm text-[#1F2937]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" aria-hidden="true" />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded bg-[#F3F4F6] p-4">
                <p className="text-xs font-semibold text-[#111827]">Denver &amp; Mountain Driving Note</p>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-700">
                  {service.coloradoNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-[#F3F4F6] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded border border-gray-300 bg-white px-5 text-sm font-semibold text-[#111827] transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onBookService(service.title)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            <span>Schedule This Service</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
