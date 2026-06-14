/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { CheckCircle, Scaling, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SuitesTour() {
  const { rooms, t, language } = useLanguage();
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>('');

  useEffect(() => {
    if (rooms && rooms.length > 0 && !selectedSuiteId) {
      setSelectedSuiteId(rooms[0].id);
    }
  }, [rooms, selectedSuiteId]);

  const activeSuite = rooms.find((r) => r.id === selectedSuiteId) || rooms[0];

  if (!activeSuite) {
    return null;
  }

  return (
    <section id="suites" className="py-20 bg-stone-50 border-b border-stone-200/50 relative overflow-hidden">
      
      {/* Decorative background visual objects */}
      <div className="absolute top-[20%] left-[-200px] w-[500px] h-[500px] rounded-full bg-stone-200/50 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-widest text-[#8c0f20] font-bold uppercase">
            {t('suitesSectionTitle')}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 mt-2 tracking-tight">
            {t('suitesSectionSub')}
          </h2>
          <div className="w-16 h-1 bg-[#8c0f20] mx-auto mt-4" />
          <p className="text-stone-500 font-sans text-sm mt-4 font-light leading-relaxed">
            {t('suitesSectionDesc')}
          </p>
        </div>

        {/* Dynamic Showcase Deck */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Image Viewer */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="relative h-[340px] md:h-[450px] rounded-xl overflow-hidden bg-stone-900 border border-stone-200 shadow-md group">
              <img
                src={activeSuite.image}
                alt={activeSuite.name}
                className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              
              {/* Badge elements */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-[#8c0f20] text-[#fef2f4] text-[10px] font-mono tracking-wider font-bold py-1.5 px-3.5 rounded-md shadow">
                  {activeSuite.tier}
                </span>
                <span className="bg-white/95 text-stone-900 py-1.5 px-3.5 text-[10px] font-mono tracking-wider font-bold rounded-md shadow flex items-center gap-1.5">
                  <Scaling className="w-3.5 h-3.5 text-[#8c0f20]" />
                  {activeSuite.sqft} {t('sqftLabel')}
                </span>
              </div>

              {/* In-photo Text */}
              <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                <p className="text-[10px] text-amber-300 font-mono tracking-widest uppercase font-bold">{t('statusBadge')}</p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold mt-1 tracking-tight">{activeSuite.name}</h3>
                <p className="text-xs text-stone-300 mt-2 font-light leading-relaxed max-w-xl font-sans">
                  {activeSuite.description}
                </p>
              </div>
            </div>

            {/* Quick selector buttons */}
            <div className={`grid gap-2 ${rooms.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {rooms.map((room) => (
                <button
                  key={room.id}
                  id={`room-tour-tab-${room.id}`}
                  onClick={() => setSelectedSuiteId(room.id)}
                  className={`py-3.5 px-2 text-center rounded-xl border text-xs font-bold uppercase font-sans tracking-wide transition-all duration-300 cursor-pointer focus:outline-none ${
                    room.id === selectedSuiteId
                      ? 'bg-[#8c0f20] text-white border-transparent shadow'
                      : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Block: Complete Amenities details */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-sm">
            <div className="space-y-6 text-left">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-[#8c0f20] font-bold uppercase block mb-1">
                  {t('accentsLabel')}
                </span>
                <h3 className="font-serif text-lg font-bold text-stone-900 tracking-tight">
                  {t('hospitalityTitle')}
                </h3>
              </div>

              {/* Listed Amenities */}
              <div className="space-y-3">
                {activeSuite.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex gap-3 bg-stone-50 p-3.5 rounded-xl border border-stone-100/80">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-stone-705 leading-normal font-sans font-semibold">
                        {amenity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Priority Medical Note */}
              <div className="bg-[#8c0f20]/5 p-4 rounded-xl border border-[#8c0f20]/15 flex gap-3">
                <ShieldAlert className="w-5 h-5 text-[#8c0f20] shrink-0 mt-0.5 animate-pulse" />
                <p className="text-[11px] text-stone-700 leading-relaxed font-sans font-medium">
                  <strong>{language === 'en' ? 'Clinical Sterility Promise:' : 'పరిశుభ్రత భరోసా:'}</strong> {language === 'en' ? 'All surgical rooms are double-scrubbed daily and equipped with rapid air replacement systems to ensure complete isolation and pure air quality.' : 'ఆపరేషన్ గదులు మరియు పేషెంట్ రికవరీ గదులు ప్రతినిత్యం తుడవబడుతాయి మరియు గాలి శుద్దీకరణ వేగవంతం చేయబడుతుంది.'}
                </p>
              </div>
            </div>

            {/* Room code footer */}
            <div className="pt-6 mt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left w-full sm:w-auto">
                <p className="text-[10px] text-stone-400 font-mono">{t('suiteCode')}</p>
                <p className="text-xs font-bold text-stone-800 font-sans uppercase">SHARADA-{activeSuite.id.toUpperCase()}</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
