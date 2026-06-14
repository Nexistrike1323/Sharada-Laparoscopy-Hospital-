/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, ShieldCheck, Menu, X, ArrowRight, Languages } from 'lucide-react';
import SharadaLogo from './SharadaLogo';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenAppointment: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onOpenAppointment, onNavigate, activeSection }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    let lastScrollVal = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if scrolled beyond initial threshold
      setIsScrolled(currentScrollY > 15);
      
      // Auto-hide when scrolling down past 120px and show immediately when scrolling up
      if (currentScrollY > 120) {
        if (currentScrollY > lastScrollVal) {
          setIsVisible(false); // scrolling down
        } else {
          setIsVisible(true); // scrolling up
        }
      } else {
        setIsVisible(true); // close to top
      }
      
      lastScrollVal = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: language === 'en' ? 'Treatments' : 'చికిత్సలు', id: 'specialties' },
    { label: language === 'en' ? 'Doctors' : 'వైద్యులు', id: 'doctors' },
    { label: language === 'en' ? 'Patient Rooms' : 'రికవరీ గదులు', id: 'suites' },
    { label: language === 'en' ? 'Photos' : 'ఫోటోలు', id: 'gallery' },
    { label: language === 'en' ? 'Patient Help' : 'రోగి సహాయం', id: 'resources' }
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out ${
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
    }`}>
      {/* Main Bar (Luxury White and Deep Maroon Accents) */}
      <div
        id="sharada-navbar-container"
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)] py-3 border-b border-stone-200/60'
            : 'bg-white/95 py-4 border-b border-stone-100/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Elegant Crest Brand Logo */}
          <div
            id="sharada-logo-trigger"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative flex items-center justify-center w-12 h-12 transition-all duration-500 group-hover:scale-105">
              <SharadaLogo className="w-12 h-12" />
            </div>
            <div className="text-left">
              <span className="block font-sans text-base md:text-xl font-extrabold tracking-[0.05em] text-[#8c0f20] leading-none uppercase">
                {language === 'en' ? 'SHARADA' : 'శారద'}
              </span>
              <span className="block text-[8.5px] md:text-[10px] font-sans tracking-[0.15em] text-stone-700 uppercase font-black leading-none mt-1.5">
                {language === 'en' ? 'LAPAROSCOPY HOSPITAL' : 'లాపరోస్కోపీ హాస్పిటల్'}
              </span>
            </div>
          </div>

          {/* Desktop Luxury Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`text-[12px] font-bold tracking-[0.05em] transition-all duration-300 relative py-1 cursor-pointer font-sans uppercase ${
                  activeSection === item.id
                    ? 'text-[#8c0f20]'
                    : 'text-stone-600 hover:text-[#8c0f20]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-[2px] bg-[#8c0f20] transform origin-left transition-transform duration-300 ${
                    activeSection === item.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Language Switcher and CTA Buttons */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Elegant Language Switcher Pill */}
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-full border border-stone-200">
              <button
                onClick={() => setLanguage('en')}
                className={`text-[10px] font-bold px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#8c0f20] shadow-xs'
                    : 'text-stone-505 text-stone-500 hover:text-stone-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('te')}
                className={`text-[10px] font-bold px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  language === 'te'
                    ? 'bg-white text-[#8c0f20] shadow-xs'
                    : 'text-stone-505 text-stone-500 hover:text-stone-900'
                }`}
              >
                తెలుగు
              </button>
            </div>

            <button
              id="cta-nav-schedule"
              onClick={onOpenAppointment}
              className="relative px-5 py-2.5 rounded-md bg-[#8c0f20] text-white font-sans text-xs font-bold tracking-wider uppercase overflow-hidden shadow-sm hover:shadow-md hover:bg-[#6f0a17] transition-all duration-300 cursor-pointer flex items-center gap-1.5 focus:outline-none"
            >
              <span>{t('bookAppointment')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Right Bar (Switcher + Hamburger Menu) */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Lightweight Mobile Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 cursor-pointer text-xs font-bold transition-colors"
            >
              <Languages className="w-3.5 h-3.5 text-[#8c0f20]" />
              <span>{language === 'en' ? 'TE' : 'EN'}</span>
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-stone-700 hover:text-[#8c0f20] hover:bg-stone-100 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-stone-200 shadow-xl py-6 px-4 animate-[fadeIn_0.3s_ease] backdrop-blur-md">
          <div className="flex flex-col gap-4">
            {/* Mobile language selector row inside drawer */}
            <div className="flex justify-between items-center p-2.5 bg-stone-50 rounded-lg mb-1">
              <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Select Language / భాష ఎంచుకోండి</span>
              <div className="flex items-center gap-1 bg-stone-100/85 p-0.5 rounded-md border border-stone-250">
                <button
                  onClick={() => setLanguage('en')}
                  className={`text-[10px] font-bold px-3 py-1 rounded cursor-pointer ${
                    language === 'en' ? 'bg-white text-[#8c0f20] shadow-xs' : 'text-stone-500'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('te')}
                  className={`text-[10px] font-bold px-3 py-1 rounded cursor-pointer ${
                    language === 'te' ? 'bg-white text-[#8c0f20] shadow-xs' : 'text-stone-505'
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`text-sm text-left font-bold py-2.5 px-3 rounded-md transition-colors uppercase ${
                  activeSection === item.id
                    ? 'text-[#8c0f20] bg-rose-50/50'
                    : 'text-stone-600 hover:text-[#8c0f20] hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="h-[1px] bg-stone-150 my-2" />
            <div className="pt-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAppointment();
                }}
                className="w-full text-center py-3 px-4 text-xs font-bold tracking-wider uppercase text-white bg-[#8c0f20] rounded-md shadow focus:outline-none"
              >
                {t('bookAppointment')}
              </button>
            </div>
            <div className="mt-4 p-3.5 bg-stone-50 rounded-lg text-center">
              <p className="text-[10px] text-stone-500 font-mono tracking-wider">{t('emergencyHelpline')}</p>
              <p className="text-sm font-black text-[#8c0f20] mt-1">{t('emergencyPhone')}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
