import { useState } from 'react';
import { Header } from './components/Header';
import { HeroCenter } from './components/HeroCenter';
import { BottomCards } from './components/BottomCards';
import { TrustedBrandsSection } from './components/TrustedBrandsSection';
import { KineticStudioSection } from './components/KineticStudioSection';
import { TestimonialMetricSection } from './components/TestimonialMetricSection';
import { SplitFeaturesSection } from './components/SplitFeaturesSection';
import { ContactModal } from './components/ContactModal';
import { MenuDrawer } from './components/MenuDrawer';
import { ScrollBackground } from './components/ScrollBackground';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'Experiences') {
      document.getElementById('kinetic-studio-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'About us') {
      document.getElementById('testimonial-metric-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-transparent text-white selection:bg-white selection:text-black">
      <ScrollBackground />

      <section
        id="hero-banner-section"
        className="relative z-10 w-full min-h-[100dvh] bg-transparent text-white flex flex-col justify-between overflow-x-clip mx-auto"
      >
        <Header
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />

        <HeroCenter onCtaClick={() => setIsContactOpen(true)} />

        <BottomCards />
      </section>

      <main className="relative z-10 bg-transparent">
        <TrustedBrandsSection />
        <KineticStudioSection />
        <TestimonialMetricSection />
        <SplitFeaturesSection />
      </main>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelectTab={handleTabChange}
        onOpenContact={() => setIsContactOpen(true)}
      />
    </div>
  );
}
