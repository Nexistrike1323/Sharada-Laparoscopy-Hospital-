/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useMemo } from 'react';
import { Search, Star, GraduationCap, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PhysiciansDirectoryProps {
  onSelectDoctor: (doctorId: string, specialtyId: string) => void;
  onViewFullPortfolios?: () => void;
}

export default function PhysiciansDirectory({ onSelectDoctor, onViewFullPortfolios }: PhysiciansDirectoryProps) {
  const { doctors, specialties, t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState('all');
  const [expandedDoctorId, setExpandedDoctorId] = useState<string | null>(null);

  // Filter criteria memoized
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesSearch =
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.education.some((edu) => edu.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesSpecialty =
        selectedSpecialtyId === 'all' || doc.specialtyId === selectedSpecialtyId;

      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, searchTerm, selectedSpecialtyId]);

  const toggleBio = (doctorId: string) => {
    if (expandedDoctorId === doctorId) {
      setExpandedDoctorId(null);
    } else {
      setExpandedDoctorId(doctorId);
    }
  };

  return (
    <section id="faculty" className="py-20 bg-[#350106]/[0.02] border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono tracking-widest text-[#8c0f20] font-bold uppercase">
            {t('doctorsSectionTitle')}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#350106] mt-2 tracking-tight">
            {t('doctorsSectionSub')}
          </h2>
          <div className="w-16 h-1 bg-[#8c0f20] mx-auto mt-4" />
          <p className="text-stone-500 font-sans text-sm mt-4 font-light leading-relaxed">
            {t('doctorsSectionDesc')}
          </p>
          {onViewFullPortfolios && (
            <button
              onClick={onViewFullPortfolios}
              className="mt-5 inline-flex items-center gap-1.5 px-6 py-3 bg-[#8c0f20]/5 hover:bg-[#8c0f20]/10 text-[#8c0f20] text-xs font-bold tracking-widest uppercase rounded-lg border border-[#8c0f20]/15 transition-all duration-300 cursor-pointer focus:outline-none"
            >
              <span>{language === 'en' ? 'Explore Extensive Verified Portfolios & Daily Shifts →' : 'పూర్తి వైద్యుల ప్రొఫైల్స్ & సర్టిఫికేట్లు →'}</span>
            </button>
          )}
        </div>

        {/* Directory Filters & Search Console */}
        <div className="bg-white border border-stone-200/70 p-4 md:p-6 rounded-xl shadow-sm mb-12 max-w-5xl mx-auto space-y-4">
          <div className="grid md:grid-cols-12 gap-4 items-center">
            
            {/* High end search bar */}
            <div className="md:col-span-6 relative">
              <input
                id="doctor-search-input"
                type="text"
                placeholder={language === 'en' ? "Search by name, credential, or background..." : "పేరు, విద్యార్హతలు లేదా విభాగంతో శోధించండి..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-200 text-sm font-sans focus:outline-none focus:border-[#8c0f20] focus:ring-1 focus:ring-[#8c0f20] text-stone-900"
              />
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
            </div>

            {/* Specialty tag picker */}
            <div className="md:col-span-6">
              <select
                id="doctor-specialty-select"
                value={selectedSpecialtyId}
                onChange={(e) => setSelectedSpecialtyId(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-3 text-sm text-stone-850 font-sans focus:outline-none focus:ring-1 focus:ring-[#8c0f20] text-stone-700"
              >
                <option value="all">
                  {language === 'en' ? '🔍 Show All Specialty Portfolios' : '🔍 అన్ని వైద్య విభాగాలను చూపించు'}
                </option>
                {specialties.map((spec) => (
                  <option key={spec.id} value={spec.id}>
                    {spec.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
            <span className="text-[10px] text-stone-400 font-mono self-center mr-2 uppercase">
              {language === 'en' ? 'QUICK PRESETS:' : 'త్వరిత ఎంపికలు:'}
            </span>
            <button
              id="preset-all"
              onClick={() => setSelectedSpecialtyId('all')}
              className={`py-1 px-3.5 rounded text-xs font-medium transition-all cursor-pointer ${
                selectedSpecialtyId === 'all'
                  ? 'bg-[#8c0f20] text-white font-semibold'
                  : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {language === 'en' ? 'All Faculty' : 'అందరు వైద్యులు'}
            </button>
            {specialties.map((spec) => (
              <button
                key={spec.id}
                onClick={() => setSelectedSpecialtyId(spec.id)}
                className={`py-1 px-3.5 rounded text-xs font-medium transition-all cursor-pointer ${
                  selectedSpecialtyId === spec.id
                    ? 'bg-[#8c0f20] text-white font-semibold'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                {spec.name.split(' & ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Results count indicator */}
        <div className="max-w-5xl mx-auto mb-6 text-left">
          <p className="text-xs text-stone-400 font-mono">
            {language === 'en' ? 'RESULTS FOUND:' : 'మొత్తం వైద్యులు:'} <span className="text-stone-700 font-bold">{filteredDoctors.length} {language === 'en' ? 'Specialists matched' : 'వైద్యులు లభించారు'}</span>
          </p>
        </div>

        {/* Faculty Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="bg-white border border-stone-250 p-12 rounded-xl text-center max-w-lg mx-auto">
            <p className="text-stone-500 font-sans">
              {language === 'en' 
                ? 'No matching specialists found. Try adjusting your search tags or specialty presets.' 
                : 'ఎటువంటి ఫలితాలు లభించలేదు. శోధన పదాలను మార్చి ప్రయత్నించండి.'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredDoctors.map((doc) => {
              const isExpanded = expandedDoctorId === doc.id;
              return (
                <div
                  key={doc.id}
                  id={`faculty-card-${doc.id}`}
                  className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
                >
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur shadow-sm border border-stone-100 rounded-full px-2.5 py-1 text-[10px] font-mono font-bold text-amber-600 flex items-center gap-1 z-10">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{doc.rating}</span>
                  </div>

                  <div>
                    {/* Portrait Photo */}
                    <div className="relative h-72 bg-stone-100 overflow-hidden">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover opacity-95 transition-all duration-500 hover:scale-102"
                        style={{
                          objectPosition: doc.id === 'dr_d_ajay_sravanth' ? 'center 60%' : 'center 20%'
                        }}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const fallbacks: Record<string, string> = {
                            dr_d_ajay_sravanth: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
                            dr_p_sreenivasulu_reddy: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
                            dr_sai_kishore_arigela: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop',
                            dr_g_ghana_shyam: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop',
                            dr_attada_prudhvi_raj: 'https://images.unsplash.com/photo-1582750433449-6490e28c9f7b?q=80&w=800&auto=format&fit=crop'
                          };
                          e.currentTarget.src = fallbacks[doc.id] || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop';
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900 via-stone-900/10 to-transparent p-4 text-white text-left">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-amber-300">
                          {doc.specialtyName}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg font-bold leading-tight mt-0.5">
                          {doc.name}
                        </h3>
                        <p className="text-xs text-stone-200 mt-1 font-sans">{doc.role}</p>
                      </div>
                    </div>

                    {/* Quick Academic Details Preview */}
                    <div className="p-5 text-left space-y-4">
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-stone-400 block uppercase font-bold">
                          {t('doctorEducation')}
                        </span>
                        <div className="space-y-1">
                          {doc.education.slice(0, 3).map((edu, idx) => (
                            <p key={idx} className="text-xs text-stone-605 flex items-start gap-1.5 leading-normal font-sans font-medium">
                              <GraduationCap className="w-4 h-4 text-[#8c0f20] shrink-0 mt-0.5" />
                              <span className="text-stone-705 font-sans font-medium">{edu}</span>
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Bio Collapsible section */}
                      {isExpanded && (
                        <div className="pt-4 border-t border-stone-100 bg-[#350106]/[0.01] p-3 rounded-lg space-y-3 animate-[fadeIn_0.3s_ease]">
                          <p className="text-xs text-stone-600 leading-relaxed font-sans font-light">
                            {doc.bio}
                          </p>
                          <div className="space-y-2 pt-2 border-t border-stone-200/50">
                            <p className="text-[10px] text-stone-400 font-mono uppercase font-bold">{t('doctorAvailability')}</p>
                            {doc.availability.map((avail, i) => (
                              <div key={i} className="flex items-center gap-1.5 text-xs text-stone-700">
                                <Clock className="w-3.5 h-3.5 text-[#cb1c3b]" />
                                <span className="font-sans font-medium">{avail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="p-5 pt-0 border-t border-stone-100/60 mt-auto flex gap-3">
                    <button
                      id={`btn-toggle-bio-${doc.id}`}
                      onClick={() => toggleBio(doc.id)}
                      className="w-1/2 text-center py-2.5 text-xs font-semibold text-stone-600 border border-stone-200 hover:bg-stone-50 rounded cursor-pointer focus:outline-none"
                    >
                      {isExpanded 
                        ? (language === 'en' ? 'Hide Details' : 'వివరాలు దాచు') 
                        : (language === 'en' ? 'Qualifications' : 'అనుభవం & అర్హతలు')}
                    </button>
                    <button
                      id={`btn-schedule-doc-${doc.id}`}
                      onClick={() => onSelectDoctor(doc.id, doc.specialtyId)}
                      className="w-1/2 text-center py-2.5 text-xs font-semibold text-white bg-[#8c0f20] hover:bg-[#6f0a17] shadow rounded transition-colors cursor-pointer focus:outline-none"
                    >
                      {language === 'en' ? 'Call Doctor Directly' : 'వైద్యుడిని సంప్రదించండి (కాల్)'}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
