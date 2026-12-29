import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/shopData';

export type LegalDocType = 'warranty' | 'privacy' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!docType) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [docType, onClose]);

  if (!docType) return null;

  const isWarranty = docType === 'warranty';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/75 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 bg-[#111827] px-6 py-4 text-white">
          <h2 id="legal-modal-title" className="font-display text-2xl font-bold tracking-tight">
            {isWarranty ? '24-Month / 24,000-Mile Warranty' : 'Privacy Policy'}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 text-gray-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-[#1F2937]">
          {isWarranty ? (
            <>
              <p>
                Every qualifying repair performed by {BUSINESS_INFO.name} is covered for{' '}
                <strong>24 months or 24,000 miles</strong>, whichever occurs first, on both
                parts and labor.
              </p>
              <p>
                Normal wear items (such as wiper blades, bulbs, and tire tread wear) and
                customer-supplied parts are excluded. Written warranty terms are attached
                to every paid invoice.
              </p>
              <p className="text-gray-600">
                To schedule a warranty inspection, call{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#111827] underline decoration-[#EA580C] underline-offset-4 tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="font-semibold text-[#111827] underline decoration-[#EA580C] underline-offset-4"
                >
                  {BUSINESS_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Information submitted through our appointment request form is used solely to
                prepare your estimate, confirm service scheduling, and send vehicle status
                updates.
              </p>
              <p>
                {BUSINESS_INFO.name} does not sell, rent, or trade customer contact details
                or vehicle service histories with third-party marketers.
              </p>
              <p className="text-gray-600">
                This website is a front-end demonstration; form submissions display a local
                confirmation in your browser and are not transmitted to an external server.
              </p>
            </>
          )}
        </div>

        <div className="flex justify-end border-t border-gray-200 bg-[#F3F4F6] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded bg-[#111827] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
