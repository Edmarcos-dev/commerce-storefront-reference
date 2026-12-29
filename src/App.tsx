import { useCallback, useState } from 'react';
import { AboutTeamSection } from './components/AboutTeamSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ConvenienceBar } from './components/ConvenienceBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { ServiceItem } from './data/shopData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleBookFromModal = useCallback((serviceTitle: string) => {
    setSelectedService(null);
    setPreselectedService(serviceTitle);
    requestAnimationFrame(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const nameInput = document.getElementById('booking-full-name');
      if (nameInput instanceof HTMLElement) {
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    });
  }, []);

  const handleClearPreselected = useCallback(() => {
    setPreselectedService('');
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#EA580C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroShowcase />
        <ConvenienceBar />
        <ServicesSection onSelectService={setSelectedService} />
        <ReviewsSection />
        <AboutTeamSection />
        <AppointmentSection
          preselectedService={preselectedService}
          onClearPreselectedService={handleClearPreselected}
        />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={handleBookFromModal}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
