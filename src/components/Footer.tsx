import { MouseEvent } from 'react';
import { SERVICE_PAGES } from '../data/servicePages';
import { BUSINESS_INFO, CORE_SERVICES } from '../data/shopData';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  onNavigate: (path: string) => void;
}

export function Footer({ onOpenLegal, onNavigate }: FooterProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t-[3px] border-t-[#EA580C] bg-[#111827] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="Ironworks Auto Care LLC home"
              className="h-[72px] w-[96px] shrink-0 overflow-hidden rounded bg-white p-1.5"
            >
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="Ironworks Auto Care LLC logo"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.52] object-contain brightness-[1.03] mix-blend-multiply"
              />
            </a>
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

          <nav aria-label="Services navigation" className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Denver Auto Services
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {SERVICE_PAGES.map((page) => {
                const svc = CORE_SERVICES.find((s) => s.id === page.serviceId);
                return (
                  <li key={page.path}>
                    <a
                      href={page.path}
                      onClick={(e) => handleLinkClick(e, page.path)}
                      className="transition-colors hover:text-white"
                    >
                      {svc?.title || page.h1}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Company
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="/#services"
                  onClick={(e) => handleLinkClick(e, '/#services')}
                  className="transition-colors hover:text-white"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, '/#contact')}
                  className="transition-colors hover:text-white"
                >
                  Estimate Request
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('warranty')}
                  className="cursor-pointer transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
                >
                  Warranty
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="cursor-pointer transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, '/#contact')}
                  className="transition-colors hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-gray-400">
          © 2026 {BUSINESS_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
