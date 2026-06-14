/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { Heart, Brain, GitBranch, Bone, ShieldAlert, Cpu, CheckCircle2, FlaskConical, Stethoscope } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Specialty } from '../types';

interface SpecialtiesProps {
  onOpenAppointment: () => void;
}

const SpecialtyIcon = ({ iconName, className }: { iconName: string; className: string }) => {
  switch (iconName) {
    case 'Heart':
      return <Heart className={className} />;
    case 'Brain':
      return <Brain className={className} />;
    case 'GitBranch':
      return <GitBranch className={className} />;
    case 'Bone':
      return <Bone className={className} />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    default:
      return <Stethoscope className={className} />;
  }
};

export default function Specialties({ onOpenAppointment }: SpecialtiesProps) {
  const { specialties, t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('');

  useEffect(() => {
    if (specialties && specialties.length > 0 && !activeTab) {
      setActiveTab(specialties[0].id);
    }
  }, [specialties, activeTab]);

  const selectedSpecialty = specialties.find((s) => s.id === activeTab) || specialties[0];

  if (!selectedSpecialty) {
    return null;
  }

  return (
    <section id="specialties" className="py-20 bg-white border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-widest text-[#8c0f20] font-bold uppercase">
            {t('specialtiesSectionTitle')}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 mt-2 tracking-tight">
            {t('specialtiesSectionSub')}
          </h2>
          <div className="w-16 h-1 bg-[#8c0f20] mx-auto mt-4" />
          <p className="text-stone-500 font-sans text-sm mt-4 font-light leading-relaxed">
            {t('specialtiesSectionDesc')}
          </p>
        </div>

        {/* Dual-Pane Custom Directory Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Premium Interactive Tab List */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[10px] text-stone-400 font-mono tracking-wider uppercase mb-1 px-2">
              {language === 'en' ? 'DIALECTIC SELECTOR' : 'ప్రత్యేక విభాగాల జాబితా'}
            </p>
            {specialties.map((specialty) => {
              const isActive = specialty.id === activeTab;
              return (
                <button
                  key={specialty.id}
                  id={`specialty-tab-${specialty.id}`}
                  onClick={() => setActiveTab(specialty.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 relative flex items-center gap-4 cursor-pointer focus:outline-none ${
                    isActive
                      ? 'bg-[#6f0a17] text-white border-transparent shadow-md transform translate-x-1'
                      : 'bg-stone-50 text-stone-700 border-stone-200/60 hover:bg-stone-100 hover:border-stone-300'
                  }`}
                >
                  <div className={`p-2 h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/10 text-white' : 'bg-white text-[#8c0f20] shadow-sm border border-stone-200'
                  }`}>
                    <SpecialtyIcon iconName={specialty.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-mono tracking-wider uppercase opacity-60 leading-none mb-1">
                      {language === 'en' ? 'DEPARTMENT' : 'చికిత్స విభాగం'}
                    </h4>
                    <span className="font-sans text-[13.5px] font-semibold tracking-wide leading-tight block">
                      {specialty.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Deep Educational Board */}
          <div className="lg:col-span-8 bg-stone-50 border border-stone-200 rounded-xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
            {/* Elegant watermark decorative branding */}
            <div className="absolute top-[-50px] right-[-50px] pointer-events-none text-stone-200/20">
              <SpecialtyIcon iconName={selectedSpecialty.icon} className="w-48 h-48 opacity-10" />
            </div>

            <div className="relative z-10 space-y-6">
              
              {/* Board Header */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-6 border-b border-stone-200/70">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-mono tracking-widest text-[#8c0f20] font-bold uppercase bg-stone-200/50 py-1 px-3.5 rounded-full">
                    {language === 'en' ? 'Active Clinical Portfolio' : 'కార్యాచరణ పోర్ట్‌ఫోలియో'}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#350106] tracking-tight">
                    {selectedSpecialty.name}
                  </h3>
                </div>
                <button
                  onClick={onOpenAppointment}
                  className="inline-flex self-start items-center justify-center py-2 px-4 bg-white hover:bg-[#8c0f20] text-[#8c0f20] hover:text-white border border-[#8c0f20]/20 hover:border-transparent text-xs font-bold font-mono tracking-wide uppercase transition-all duration-300 rounded focus:outline-none"
                >
                  {t('procBookSlot')}
                </button>
              </div>

              {/* Department Bio Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono tracking-wider font-bold text-stone-500 uppercase">
                  {language === 'en' ? 'CLINICAL DESCRIPTION' : 'పరిచయం విశ్లేషణ'}
                </h4>
                <p className="text-stone-700 font-sans text-sm sm:text-base leading-relaxed font-light">
                  {selectedSpecialty.longDesc}
                </p>
              </div>

              {/* Core Procedures Grid / Advanced Interventions */}
              <div className="grid sm:grid-cols-2 gap-6 pt-2 text-left">
                <div className="bg-white border border-stone-200/70 p-5 rounded-lg">
                  <h5 className="text-xs font-mono tracking-widest font-bold text-[#8c0f20] uppercase mb-4 flex items-center gap-2">
                    <FlaskConical className="w-3.5 h-3.5" /> 
                    <span>{language === 'en' ? 'Core Procedures' : 'ముఖ్య చికిత్సలు'}</span>
                  </h5>
                  <ul className="space-y-3">
                    {selectedSpecialty.procedures.map((proc, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-stone-605 leading-normal">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#8c0f20] shrink-0 mt-0.5" />
                        <span className="text-stone-650 font-sans font-medium">{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-stone-200/70 p-5 rounded-lg">
                  <h5 className="text-xs font-mono tracking-widest font-bold text-[#8c0f20] uppercase mb-4 flex items-center gap-2">
                    <Stethoscope className="w-3.5 h-3.5" /> 
                    <span>{language === 'en' ? 'Active Technology' : 'వైద్య పరికరాలు'}</span>
                  </h5>
                  <ul className="space-y-3">
                    {selectedSpecialty.imagingTech.map((tech, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-stone-605 leading-normal">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#cb1c3b] mt-2 shrink-0" />
                        <span className="text-stone-650 font-sans font-medium">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Trust disclaimer */}
              <p className="text-[10px] text-stone-400 font-mono italic">
                {language === 'en' 
                  ? `* Note: All physical interventions within ${selectedSpecialty.name} are backed by real-time safety monitoring and audited daily.`
                  : `* గమనిక: ${selectedSpecialty.name} లొ అందించే అన్ని శస్త్రవైద్య విధానాలు సురక్షిత క్లినికల్ ప్రోటోకాల్స్ ఆధారంగా నిర్వహించబడుతాయి.`}
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
