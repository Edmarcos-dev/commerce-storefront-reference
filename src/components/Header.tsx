import { MouseEvent, useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/shopData';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Why Us', href: '/#why-us' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] border-t-[3px] border-t-[#EA580C] border-b border-gray-200 bg-white sm:h-[78px]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label="Ironworks Auto Care LLC home"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
        >
          <span className="relative flex h-[54px] w-[76px] shrink-0 items-center justify-center overflow-hidden sm:h-[60px] sm:w-[86px]">
            <img
              src={BUSINESS_INFO.logoUrl}
              alt="Ironworks Auto Care — Est. 2016 Denver, CO"
              decoding="async"
              className="h-full w-full scale-[1.68] object-contain brightness-[1.03] mix-blend-multiply"
            />
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isServicesActive =
              link.href === '/#services' && currentPath.startsWith('/services/');
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isServicesActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap text-sm font-semibold transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] ${
                  isServicesActive ? 'text-[#EA580C]' : 'text-[#111827]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#1F2937] tabular-nums transition-colors hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] lg:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className="shrink-0 whitespace-nowrap rounded bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            Book Appointment
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-gray-300 text-[#111827] transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-gray-300 text-[#111827] transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-gray-200 bg-white px-4 pb-6 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-gray-200">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex min-h-[48px] items-center text-base font-semibold text-[#111827] transition-colors hover:text-[#EA580C]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded border border-gray-300 px-4 text-sm font-semibold text-[#111827] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="flex min-h-[46px] items-center justify-center rounded bg-[#EA580C] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
