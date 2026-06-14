/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { ArrowRight, ShieldCheck, Award, Activity, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
// @ts-expect-error - Vite dynamic asset module declaration
import hospitalFacade from '../assets/images/hospital.png';

interface HeroProps {
  onOpenAppointment: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onOpenAppointment, onNavigate }: HeroProps) {
  const { language, t, metrics } = useLanguage();

  const currentSpecialties = language === 'en' ? [
    "Advanced Laparoscopic (Keyhole) Surgery",
    "Comprehensive General & Gastro Surgery",
    "Precision Laser Proctology Operations",
    "Adult & Pediatric Diagnostic Endoscopy",
    "24/7 Trauma & Emergency Surgery",
    "Hygienic Sterilized Patient Comfort Rooms"
  ] : [
    "సురక్షిత లాపరోస్కోపిక్ (కీహోల్) శస్త్రచికిత్స",
    "జనరల్ & గ్యాస్ట్రో శస్త్రవైద్యం",
    "కుట్లు లేని లేజర్ ప్రొక్టాలజీ ఆపరేషన్లు",
    "పెద్దలు & పిల్లల ఎండోస్కోపీ పరీక్షలు",
    "24/7 అత్యవసర ప్రమాద వైద్య సహాయం",
    "పరిశుభ్రమైన క్లీన్ పేషెంట్ రికవరీ గదులు"
  ];

  const badgeText = language === 'en' 
    ? "PREMIER MULTI-SPECIALTY SURGICAL CARE | NARSIPATNAM" 
    : "ప్రధాన మల్టీ-స్పెషలిటీ సర్జికల్ కేర్ | నర్సీపట్నం";

  const bannerTitle = language === 'en'
    ? <>Sharada <span className="text-[#8c0f20] font-bold">Laparoscopy</span> Hospital</>
    : <>శారద <span className="text-[#8c0f20] font-bold">లాపరోస్కోపీ</span> హాస్పిటల్</>;

  const descText = language === 'en'
    ? "Delivering expert care in Laparoscopy, General, Gastro, Endoscopy & Laser. Guided by Dr. D. Ajay Sravanth, MBBS, DNB, FMAS, our center is equipped to offer precision keyhole treatments, painless laser proctology, and immediate 24/7 Trauma Care to the community of Narsipatnam and surrounding zones."
    : "లాపరోస్కోపీ, జనరల్ సర్జరీ, గ్యాస్ట్రో, ఎండోస్కోపీ మరియు లేజర్ విభాగాలలో అత్యుత్తమ వైద్యం. డాక్టర్ డి. అజయ్ స్రవంత్ (MBBS, DNB, FMAS) గారి పర్యవేక్షణలో, మా ఆసుపత్రి నర్సీపట్నం మరియు చుట్టుపక్కల ప్రాంతాల పేషెంట్లకు సురక్షితమైన కీహోల్ సర్జరీలు, లేజర్ ప్రొక్టాలజీ మరియు 24/7 అత్యవసర సహాయం అందిస్తోంది.";

  return (
    <section id="hero" className="relative bg-[#faf7f5] min-h-[580px] sm:min-h-[620px] lg:h-[680px] flex items-center pt-[130px] pb-16 overflow-hidden border-b border-stone-200/60">
      {/* Premium Hospital Background with Full Area Coverage */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={hospitalFacade}
          alt="Sharada Laparoscopy Hospital Facade"
          className="w-full h-full object-cover object-[82%_80%] sm:object-[78%_55%] md:object-[76%_45%] lg:object-[74%_32%] xl:object-[74%_32%]"
          referrerPolicy="no-referrer"
        />
        {/* Soft, elegant warm gradient layer that blends from solid background behind the text to fully transparent where the photo sits */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf7f5] via-[#faf7f5]/95 via-45% sm:via-55% lg:via-42% to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          
          {/* Left Block: Clinical branding and action controls shifted strictly to the left and styled high contrast dark-on-light */}
          <div className="lg:col-span-7 xl:col-span-6 space-y-8 text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-[#8c0f20]/5 py-2 px-4 rounded-full border border-[#8c0f20]/15 shadow-sm">
              <Award className="w-4 h-4 text-[#8c0f20]" />
              <span className="text-[10px] uppercase tracking-widest font-mono text-[#8c0f20] font-extrabold">
                {badgeText}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 tracking-tight leading-[1.12]">
                {bannerTitle}
              </h1>
              <p className="font-sans text-base sm:text-lg leading-relaxed font-semibold text-stone-900 max-w-xl">
                {descText}
              </p>
            </div>

            {/* Structured CTA buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-md">
              <button
                id="hero-book-cta"
                onClick={onOpenAppointment}
                className="group relative px-6 py-4 rounded-lg bg-[#8c0f20] hover:bg-[#6f0a17] text-white text-xs font-bold tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
              >
                <Calendar className="w-4 h-4" />
                <span>{language === 'en' ? 'Call Reception Directly' : 'రిసెప్షన్‌కు కాల్ చేయండి'}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onNavigate('specialties')}
                className="px-6 py-4 rounded-lg border border-[#8c0f20]/25 hover:border-[#8c0f20]/50 text-[#8c0f20] bg-white hover:bg-stone-50 text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer text-center focus:outline-none shadow-sm"
              >
                {t('heroCTAExplore')}
              </button>
            </div>

            {/* Location & Contact indicators */}
            <div className="pt-4 border-t border-stone-200 flex flex-wrap gap-x-6 gap-y-2 text-stone-600 font-mono text-[11px]">
              <span>📍 {language === 'en' ? 'Opposite Bangarraju Theatre, Narsipatnam' : 'బంగారరాజు థియేటర్ ఎదురుగా, నర్సీపట్నం'}</span>
              <span>📞 {language === 'en' ? 'Emergency Desk: +91 75697 11706' : 'అత్యవసర డెస్క్: +91 75697 11706'}</span>
            </div>
          </div>

          {/* Right Column: Kept as visual spacer for balanced desktop grid */}
          <div className="lg:col-span-5 xl:col-span-6 hidden lg:block" />

        </div>

      </div>
    </section>
  );
}
