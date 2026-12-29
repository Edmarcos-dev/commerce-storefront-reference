import { useCallback, useEffect, useState } from 'react';
import { AboutTeamSection } from './components/AboutTeamSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ConvenienceBar } from './components/ConvenienceBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { ReviewsSection } from './components/ReviewsSection';
import { SeoHead } from './components/SeoHead';
import { ServicePage } from './components/ServicePage';
import { ServicesSection } from './components/ServicesSection';
import { getServicePageByPath } from './data/servicePages';
import { CORE_SERVICES } from './data/shopData';
import { resolveRoutePath } from './utils/seo';

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    resolveRoutePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [preselectedService, setPreselectedService] = useState('');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(resolveRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [rawPath, hashFragment] = target.split('#');
    const nextPath = resolveRoutePath(rawPath || '/');
    const nextUrl = hashFragment ? `${nextPath}#${hashFragment}` : nextPath;

    if (window.location.pathname !== nextPath || window.location.hash !== (hashFragment ? `#${hashFragment}` : '')) {
      window.history.pushState(null, '', nextUrl);
    }

    setPathname(nextPath);

    if (hashFragment) {
      requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(hashFragment);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const handleBookService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      navigate('/#contact');
      window.setTimeout(() => {
        const nameInput = document.getElementById('booking-full-name');
        if (nameInput instanceof HTMLElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 480);
    },
    [navigate]
  );

  const handleClearPreselected = useCallback(() => {
    setPreselectedService('');
  }, []);

  const activeServicePage = getServicePageByPath(pathname);
  const activeService = activeServicePage
    ? CORE_SERVICES.find((s) => s.id === activeServicePage.serviceId)
    : undefined;

  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <SeoHead activePage={activeServicePage} activeService={activeService} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#EA580C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPath={pathname} onNavigate={navigate} />

      <main id="main-content">
        {activeServicePage && activeService ? (
          <ServicePage
            page={activeServicePage}
            service={activeService}
            onNavigate={navigate}
            onBookService={handleBookService}
          />
        ) : (
          <>
            <HeroShowcase />
            <ConvenienceBar />
            <ServicesSection onNavigate={navigate} />
            <ReviewsSection />
            <AboutTeamSection />
            <AppointmentSection
              preselectedService={preselectedService}
              onClearPreselectedService={handleClearPreselected}
            />
          </>
        )}
      </main>

      <Footer onOpenLegal={setLegalDoc} onNavigate={navigate} />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
