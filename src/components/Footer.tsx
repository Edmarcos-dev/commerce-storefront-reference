import { BUSINESS_INFO } from '../data/shopData';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t-[3px] border-t-[#EA580C] bg-[#111827] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="h-[72px] w-[96px] shrink-0 overflow-hidden rounded bg-white p-1.5">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="Ironworks Auto Care LLC logo"
                className="h-full w-full scale-[1.52] object-contain brightness-[1.03] mix-blend-multiply"
              />
            </div>
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-white uppercase">
                {BUSINESS_INFO.name}
              </p>
              <p className="mt-0.5 text-sm text-gray-400">
                {BUSINESS_INFO.tagline}
              </p>
              <p className="mt-1.5 text-xs text-gray-400 tabular-nums">
                {BUSINESS_INFO.address} ·{' '}
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-white">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
          >
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Estimate Request
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('warranty')}
              className="cursor-pointer transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
            >
              Warranty
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
            >
              Privacy Policy
            </button>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-gray-400">
          © 2026 {BUSINESS_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
