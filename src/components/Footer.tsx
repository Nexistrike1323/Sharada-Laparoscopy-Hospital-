/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, Award } from 'lucide-react';
import SharadaLogo from './SharadaLogo';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAppointment: () => void;
}

export default function Footer({ onNavigate, onOpenAppointment }: FooterProps) {
  const { language, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#350106] text-white border-t-2 border-[#8c0f20]/50 pt-16 pb-8 relative overflow-hidden">
      {/* Visual background accents representing state of the art engineering */}
      <div className="absolute bottom-[-100px] left-[-100px] w-80 h-80 rounded-full bg-[#cb1c3b]/5 blur-3xl pointer-events-none" />
      <div className="absolute top-[10%] right-[-150px] w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand Presentation Section */}
          <div className="md:col-span-5 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-11 h-11">
                <SharadaLogo className="w-10 h-10" lightMode={true} />
              </div>
              <div>
                <span className="block font-sans text-base md:text-[19px] font-black tracking-[0.05em] text-white leading-none uppercase">
                  {language === 'en' ? 'SHARADA' : 'శారద'}
                </span>
                <span className="block text-[8.5px] md:text-[10px] font-sans tracking-[0.14em] text-[#f5a3b2] uppercase font-bold leading-none mt-1">
                  {language === 'en' ? 'LAPAROSCOPY HOSPITAL' : 'లాపరోస్కోపీ హాస్పిటల్'}
                </span>
              </div>
            </div>

            <p className="text-stone-300 font-sans text-xs sm:text-sm leading-relaxed font-light max-w-sm">
              {t('footerDesc')}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 text-[9px] font-mono tracking-wider px-3 py-1.5 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{language === 'en' ? '100% DISINFECTION STANDARDS' : '100% క్రిమిరహిత వాతావరణం'}</span>
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 text-[9px] font-mono tracking-wider px-3 py-1.5 rounded">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>{language === 'en' ? 'SURGICAL PROTOCOLS APPROVED' : 'ఆమోదించబడిన వైద్య విధానాలు'}</span>
              </span>
            </div>
          </div>

          {/* Quick links Directory */}
          <div className="md:col-span-3 space-y-4 text-left font-sans">
            <h4 className="text-xs font-mono tracking-widest text-[#f5a3b2] font-bold uppercase">
              {t('footerQuickLinks')}
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs sm:text-sm font-sans text-stone-300">
              <button onClick={() => onNavigate('specialties')} className="text-left hover:text-[#f5a3b2] transition-colors cursor-pointer py-0.5 focus:outline-none">
                {t('navSpecialties')}
              </button>
              <button onClick={() => onNavigate('faculty')} className="text-left hover:text-[#f5a3b2] transition-colors cursor-pointer py-0.5 focus:outline-none">
                {t('navPhysicians')}
              </button>
              <button onClick={() => onNavigate('suites')} className="text-left hover:text-[#f5a3b2] transition-colors cursor-pointer py-0.5 focus:outline-none">
                {t('navSuites')}
              </button>
              <button onClick={() => onNavigate('resources')} className="text-left hover:text-[#f5a3b2] transition-colors cursor-pointer py-0.5 focus:outline-none">
                {t('navFAQ')}
              </button>
              <button onClick={onOpenAppointment} className="text-left text-amber-300 hover:text-white transition-colors cursor-pointer py-0.5 font-bold focus:outline-none">
                {t('bookAppointment')}
              </button>
            </div>
          </div>

          {/* Official Location & Contact Parameters */}
          <div className="md:col-span-4 space-y-4 text-left font-sans">
            <h4 className="text-xs font-mono tracking-widest text-[#f5a3b2] font-bold uppercase">
              {language === 'en' ? 'OUTPATIENT CONTACT PARAMETERS' : 'సంప్రదింపు వివరాలు'}
            </h4>
            <div className="space-y-3.5 text-xs sm:text-sm font-sans text-stone-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#f5a3b2] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {language === 'en' ? (
                    <>
                      Sharada Laparoscopy Hospital,<br />
                      Opposite Bangarraju Theatre,<br />
                      Narsipatnam 531116, AP
                    </>
                  ) : (
                    <>
                      శారద లాపరోస్కోపీ హాస్పిటల్,<br />
                      బంగారరాజు థియేటర్ ఎదురుగా,<br />
                      నర్సీపట్నం 531116, ఆంధ్రప్రదేశ్
                    </>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-[#f5a3b2] shrink-0" />
                <span>{language === 'en' ? 'Emergency Desk: +91 75697 11706' : 'అత్యవసర డెస్క్: +91 75697 11706'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-[#f5a3b2] shrink-0" />
                <span>sharadalaparoscopyhospital@gmail.com</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[10px] text-stone-400 font-mono tracking-wide uppercase">{t('emergencyHelpline')}</p>
              <p className="text-[11px] text-emerald-400 font-mono font-bold mt-0.5">
                {language === 'en' ? 'DISPATCH ACTIVE | CASUALTY TEAM STANDBY' : 'వైద్యుల బృందం సదా అందుబాటులో ఉంది'}
              </p>
            </div>
          </div>

        </div>

        {/* Corporate Trust, Copyright, and Professional Disclaimers */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <div className="space-y-1 text-left">
            <p className="text-[11px] text-stone-400 font-mono tracking-wide">
              © {currentYear} {t('hospitalName').toUpperCase()}. {t('footerClinicalRights')}
            </p>
            <p className="text-[10px] text-stone-500 font-sans leading-normal max-w-4xl font-light">
              {language === 'en' 
                ? 'Disclaimer: Clinical success indices represent standard statistical averages. Medical treatments are decided only after thorough checkup by consulting specialists.'
                : 'గమనిక: చికిత్సా ఫలితాలు పేషెంట్ శారీరక స్థితి ఆధారంగా ఉంటాయి. మా ఆసుపత్రిలోని వైద్యుల పరిశీలన తర్వాతే సరైన వైద్యం నిర్ణయించబడుతుంది.'}
            </p>
          </div>
          <div className="flex gap-4 text-stone-400 font-mono text-[10px] shrink-0">
            <span className="hover:text-white transition-colors cursor-pointer">{language === 'en' ? 'PRIVACY PROTOCOL' : 'వ్యక్తిగత గోప్యత'}</span>
            <span>|</span>
            <span className="hover:text-white transition-colors cursor-pointer">{language === 'en' ? 'TERMS AND RECORDS' : 'నిబంధనలు & రికార్డులు'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
