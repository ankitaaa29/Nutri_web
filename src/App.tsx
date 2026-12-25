import React, { useState } from 'react';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { WelcomeSection } from './components/sections/WelcomeSection';
import { SpecialProgrammesSection } from './components/sections/SpecialProgrammesSection';
import { AppointmentSection } from './components/sections/AppointmentSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { PackageBanner } from './components/sections/PackageBanner';
import { FloatingStoreTab } from './components/common/FloatingStoreTab';
import { InfoModal } from './components/common/InfoModal';
import type { ModalType, Programme } from './types/wellness';

export const App: React.FC = () => {
  const [activeNavId, setActiveNavId] = useState<string>('home');
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedProgramme, setSelectedProgramme] = useState<Programme | null>(null);
  const [appointmentSubject, setAppointmentSubject] = useState<string>('');

  const scrollToSection = (href: string) => {
    const targetId = href.replace(/^#/, '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectNav = (id: string, href: string) => {
    setActiveNavId(id);
    scrollToSection(href);
  };

  const handleSelectProgramme = (programme: Programme) => {
    setSelectedProgramme(programme);
    setModalType('programme');
  };

  const handleBookProgramme = (subject: string) => {
    setModalType(null);
    setAppointmentSubject(subject);
    scrollToSection('#appointment');
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedProgramme(null);
  };

  return (
    <>
      <TopBar onOpenStore={() => setModalType('store')} />
      <Navbar activeNavId={activeNavId} onSelectNav={handleSelectNav} />

      <main>
        <HeroSection onReadMore={() => scrollToSection('#about')} />
        <WelcomeSection onReadMore={() => setModalType('about')} />
        <SpecialProgrammesSection onSelectProgramme={handleSelectProgramme} />
        <AppointmentSection prefillSubject={appointmentSubject} />
        <TestimonialsSection />
        <PackageBanner onViewPackage={() => setModalType('packages')} />
      </main>

      <Footer
        activeNavId={activeNavId}
        onSelectNav={handleSelectNav}
        onSelectProgramme={handleSelectProgramme}
      />

      <FloatingStoreTab onClick={() => setModalType('store')} />

      <InfoModal
        modalType={modalType}
        selectedProgramme={selectedProgramme}
        onClose={closeModal}
        onBookProgramme={handleBookProgramme}
      />
    </>
  );
};

export default App;
