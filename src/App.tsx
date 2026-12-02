import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ClientMarquee } from './components/ClientMarquee';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { InquiryModal } from './components/InquiryModal';
import { PrivacyModal } from './components/PrivacyModal';
import { ServicesSection } from './components/ServicesSection';
import { ServiceCategory } from './data/landingData';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryCategory, setInquiryCategory] = useState<ServiceCategory>('General Advisory');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenInquiry = (category: ServiceCategory = 'General Advisory') => {
    setInquiryCategory(category);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-ink-900">
      <main>
        <HeroSection onOpenInquiry={handleOpenInquiry} />
        <ClientMarquee />
        <AboutSection />
        <ServicesSection onSelectService={handleOpenInquiry} />
        <HighlightsSection />
        <FaqSection onOpenInquiry={handleOpenInquiry} />
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialCategory={inquiryCategory}
        onClose={() => setInquiryOpen(false)}
      />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
