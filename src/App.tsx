/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import SuitesTour from './components/SuitesTour';
import PhysiciansDirectory from './components/PhysiciansDirectory';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';
import GalleryPage from './components/GalleryPage';
import DoctorsPage from './components/DoctorsPage';
import LocationMap from './components/LocationMap';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activePage, setActivePage] = useState<'home' | 'doctors' | 'gallery'>('home');

  // Unified scroll tracker to highlight matching navigation elements dynamically
  useEffect(() => {
    if (activePage !== 'home') return;

    const handleScroll = () => {
      const sections = ['hero', 'specialties', 'suites', 'resources'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const handleOpenAppointment = () => {
    window.location.href = 'tel:+917569711706';
  };

  const handleSelectDoctorForAppointment = (doctorId?: string, specialtyId?: string) => {
    window.location.href = 'tel:+917569711706';
  };

  // Nav scroll handler & page manager
  const handleNavigateToSection = (sectionId: string) => {
    if (sectionId === 'doctors') {
      setActivePage('doctors');
      setActiveSection('doctors');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'gallery') {
      setActivePage('gallery');
      setActiveSection('gallery');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      // Navigate to homepage sections
      setActivePage('home');
      setActiveSection(sectionId);

      // Timeout allows React to render home DOM before we try scrolling
      setTimeout(() => {
        if (sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 80);
    }
  };

  return (
    <LanguageProvider>
      <div id="sharada-app-root" className="min-h-screen bg-stone-50 select-none selection:bg-[#8c0f20]/10 selection:text-[#8c0f20]">
        {/* Dynamic luxury corporate nav line */}
        <Navbar
          onOpenAppointment={handleOpenAppointment}
          onNavigate={handleNavigateToSection}
          activeSection={activeSection}
        />

        <main className="relative">
          {activePage === 'home' && (
            <>
              <Hero
                onOpenAppointment={handleOpenAppointment}
                onNavigate={handleNavigateToSection}
              />

              <Specialties
                onOpenAppointment={handleOpenAppointment}
              />

              <PhysiciansDirectory
                onSelectDoctor={handleSelectDoctorForAppointment}
                onViewFullPortfolios={() => handleNavigateToSection('doctors')}
              />

              <SuitesTour />

              <FAQ />

              <LocationMap />
            </>
          )}

          {activePage === 'doctors' && (
            <DoctorsPage
              onSelectDoctor={handleSelectDoctorForAppointment}
            />
          )}

          {activePage === 'gallery' && (
            <GalleryPage />
          )}
        </main>

        <Footer
          onNavigate={handleNavigateToSection}
          onOpenAppointment={handleOpenAppointment}
        />

        {/* Floating WhatsApp chat widget */}
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
}
