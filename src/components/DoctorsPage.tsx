/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { Award, GraduationCap, Clock, Star, Heart, ShieldCheck, Mail, Phone, CalendarCheck, BookOpen, Stethoscope, Search, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface DoctorsPageProps {
  onSelectDoctor: (doctorId: string, specialtyId: string) => void;
}

export default function DoctorsPage({ onSelectDoctor }: DoctorsPageProps) {
  const { doctors, specialties, language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSpecialtyFilter, setActiveSpecialtyFilter] = useState('all');

  // Filter doctors based on search queries and specialty categories
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.education.some((edu) => edu.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesSpecialty =
      activeSpecialtyFilter === 'all' || doc.specialtyId === activeSpecialtyFilter;

    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="bg-stone-50 min-h-screen pt-[115px] pb-24 font-sans selection:bg-[#8c0f20]/10 selection:text-[#8c0f20]" id="doctors-page-wrapper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero Board Header */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 mb-12 relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-32 h-full bg-stone-100/50 rounded-l-full pointer-events-none" />
          <div className="max-w-3xl relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#8c0f20]/5 py-1 px-3.5 rounded-full border border-[#8c0f20]/15">
              <BookOpen className="w-4 h-4 text-[#8c0f20]" />
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#8c0f20] font-extrabold">
                {language === 'en' ? 'VERIFIED SURGICAL PORTFOLIOS' : 'నిపుణులైన సర్జన్ల అధికారిక రికార్డులు'}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#350106] font-normal tracking-tight">
              {language === 'en' ? 'Surgical Faculty Directories' : 'నిపుణులైన శస్త్రచికిత్స వైద్యులు'}
            </h1>
            <p className="text-stone-500 text-sm leading-relaxed font-light">
              {language === 'en'
                ? "Consult with highly trained board-certified specialists, minimal access laparoscopic fellowships, laser proctologists and gastroenterology leaders. All clinicians maintain active registrations and strict compliance with global medical safety guidelines."
                : "శారద హాస్పిటల్ లోని ప్రముఖ సర్జన్ల అనుభవం, సర్టిఫికేట్లు మరియు సంప్రదింపు సమయాలు ఇక్కడ తెలుసుకోవచ్చు. ప్రతి వైద్యుడు సుదీర్ఘ అనుభవంతో నర్సీపట్నంలో సురక్షితమైన వైద్యం అందిస్తున్నారు."}
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-[#8c0f20]/5 border border-[#8c0f20]/10 rounded-lg p-4 font-mono select-none">
            <Award className="w-5 h-5 text-[#8c0f20] shrink-0" />
            <div className="text-left">
              <p className="text-[10px] text-[#8c0f20] font-bold uppercase tracking-wider">
                {language === 'en' ? 'Board Certified' : 'బోర్డు ధృవీకృత వైద్యులు'}
              </p>
              <p className="text-[9px] text-stone-500 font-medium leading-none mt-0.5">
                {language === 'en' ? '100% Verified Registrations' : 'నమ్మకమైన రిజిస్ట్రేషన్ నంబర్లు'}
              </p>
            </div>
          </div>
        </div>

        {/* Filters and Live Search console panel */}
        <div className="bg-white border border-stone-200 p-5 rounded-2xl shadow-sm mb-12 max-w-5xl mx-auto space-y-4">
          <div className="grid md:grid-cols-12 gap-4 items-center">
            
            {/* Realtime filter input */}
            <div className="md:col-span-7 relative">
              <input
                id="doctors-page-search"
                type="text"
                placeholder={language === 'en' ? "Search doctors by name, license key, or education..." : "వైద్యుడి పేరు, ల్యాబ్ నిపుణులు లేదా విద్యార్హతలతో వెతకండి..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 text-sm font-sans focus:outline-none focus:border-[#8c0f20] focus:ring-1 focus:ring-[#8c0f20] text-stone-900 bg-stone-50/50"
              />
              <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-stone-400" />
            </div>

            {/* Selector filter dropdown */}
            <div className="md:col-span-5">
              <select
                id="doctors-page-specialty-filter"
                value={activeSpecialtyFilter}
                onChange={(e) => setActiveSpecialtyFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm text-stone-705 font-sans focus:outline-none focus:ring-1 focus:ring-[#8c0f20] text-stone-800 font-medium"
              >
                <option value="all">
                  {language === 'en' ? '🔍 Filter by Specialty Room' : '🔍 అన్ని వైద్య విభాగాలు'}
                </option>
                {specialties.map((spec) => (
                  <option key={spec.id} value={spec.id}>
                    {spec.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Preset Buttons quick selections */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100 items-center justify-start text-left">
            <span className="text-[10px] text-stone-400 font-mono uppercase font-bold mr-2">
              {language === 'en' ? 'CATEGORY SHORTCUTS:' : 'త్వరిత ఫిల్టర్లు:'}
            </span>
            <button
              onClick={() => setActiveSpecialtyFilter('all')}
              className={`py-1 px-3.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeSpecialtyFilter === 'all'
                  ? 'bg-[#8c0f20] text-white'
                  : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200/80'
              }`}
            >
              {language === 'en' ? 'All Surgeons' : 'అందరు సర్జన్లు'}
            </button>
            {specialties.map((spec) => (
              <button
                key={spec.id}
                onClick={() => setActiveSpecialtyFilter(spec.id)}
                className={`py-1 px-3.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeSpecialtyFilter === spec.id
                    ? 'bg-[#8c0f20] text-white'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200/80'
                }`}
              >
                {spec.name.split(' & ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Total found count */}
        <p className="text-xs text-stone-400 font-mono text-left max-w-5xl mx-auto mb-6">
          {language === 'en' ? 'SEARCH OUTCOME:' : 'ఫలితాల సంఖ్య:'} <span className="font-bold text-stone-700">{filteredDoctors.length} {language === 'en' ? 'Eligible Clinical Experts found' : 'సర్జన్లు పరిశీలించబడ్డారు'}</span>
        </p>

        {/* Doctor portfolio list structure */}
        {filteredDoctors.length === 0 ? (
          <div className="bg-white border border-stone-250 p-16 rounded-2xl text-center max-w-lg mx-auto">
            <Stethoscope className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-stone-800">
              {language === 'en' ? 'No Clinicians Matches found' : 'ఎటువంటి ఫలితాలు లేవు'}
            </h3>
            <p className="text-stone-500 text-xs mt-2">
              {language === 'en' 
                ? 'Try adapting your text queries or reset specialized filters above.'
                : 'సరియైన సమాచారం కొరకు శోధన పదాలను సవరించండి.'}
            </p>
          </div>
        ) : (
          <div className="space-y-12 max-w-5xl mx-auto">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                id={`dr-portfolio-${doc.id}`}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row text-left"
              >
                {/* Doctor profile image / Portrait column */}
                <div className="md:w-2/5 relative min-h-[300px] md:min-h-auto bg-stone-100 shrink-0">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover opacity-95 hover:scale-101 transition-transform duration-500"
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
                  
                  {/* Satisfaction level bar overlay */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur shadow-sm border border-stone-100 rounded-lg px-3 py-1.5 text-xs font-mono font-bold text-amber-600 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span>{doc.rating} {language === 'en' ? '/ Patient Index' : 'పేషెంట్ హ్యాపీనెస్'}</span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent p-6 text-white pb-6 md:hidden">
                    <span className="text-[10px] font-mono tracking-widest text-[#f5a3b2] uppercase font-bold block">
                      {doc.specialtyName}
                    </span>
                    <h2 className="font-serif text-2xl font-bold leading-tight mt-1">{doc.name}</h2>
                    <p className="text-xs text-stone-250 font-medium font-sans mt-0.5">{doc.role}</p>
                  </div>
                </div>

                {/* Right Content / Extensive portfolio board */}
                <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-between space-y-6">
                  
                  {/* Doctor heading line */}
                  <div className="hidden md:block space-y-1">
                    <span className="text-[10px] font-mono tracking-widest text-[#8c0f20] uppercase font-bold block bg-stone-100 py-1 px-2.5 rounded-md inline-block">
                      {doc.specialtyName}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-900 leading-tight">
                      {doc.name}
                    </h2>
                    <p className="text-stone-600 font-semibold text-sm leading-none mt-1">{doc.role}</p>
                  </div>

                  {/* Biography statement */}
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-mono tracking-wider text-stone-400 font-bold uppercase">
                      {language === 'en' ? 'CLINICAL CLINICIAN BIOGRAPHY & FOCUS' : 'వైద్యుడి నేపథ్యం & అనుభవం'}
                    </h3>
                    <p className="text-stone-700 text-sm leading-relaxed font-light font-sans">
                      {doc.bio}
                    </p>
                  </div>

                  {/* Dual Credentials column layout */}
                  <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-b border-stone-100 py-4">
                    
                    {/* Education and Fellowship column */}
                    <div className="space-y-3 text-left">
                      <h4 className="text-[10.5px] font-mono text-[#8c0f20] uppercase font-bold flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4" />
                        <span>{language === 'en' ? 'Qualifications & Fellowships' : 'విద్యార్హతలు & అర్హతలు'}</span>
                      </h4>
                      <ul className="space-y-2">
                        {doc.education.map((edu, idx) => (
                          <li key={idx} className="text-xs text-stone-605 flex items-start gap-2 font-sans font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#cb1c3b] mt-1.5 shrink-0" />
                            <span className="text-stone-650 leading-relaxed font-sans">{edu}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Booking consultation shifts and emergency times */}
                    <div className="space-y-3 text-left">
                      <h4 className="text-[10.5px] font-mono text-[#8c0f20] uppercase font-bold flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{language === 'en' ? 'Consultation Shifts' : 'కన్సల్టేషన్ సమయాలు'}</span>
                      </h4>
                      <div className="space-y-2.5">
                        {doc.availability.map((avail, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-stone-600">
                            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="font-sans font-medium">{avail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Actions line */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex gap-4 text-stone-400 text-[10.5px] font-mono w-full sm:w-auto text-left">
                      <span>{language === 'en' ? '📍 NARSIPATNAM CARE' : '📍 నర్సీపట్నం బ్రాంచ్'}</span>
                    </div>

                    <button
                      id={`doctorspage-btn-book-${doc.id}`}
                      onClick={() => onSelectDoctor(doc.id, doc.specialtyId)}
                      className="w-full sm:w-auto px-6 py-3.5 bg-[#8c0f20] hover:bg-[#6f0a17] text-white text-xs font-bold tracking-widest uppercase shadow hover:shadow-lg transition-all duration-300 rounded cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      <span>{language === 'en' ? 'Call to Consult Specialist' : 'వైద్యుడిని సంప్రదించండి (కాల్)'}</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* ISO Medical Board clinical standards certification footer line */}
        <div className="mt-16 bg-white border border-stone-200 rounded-2xl p-6 text-left max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-4">
          <div className="p-3 h-12 w-12 bg-[#8c0f20]/5 text-[#8c0f20] rounded-full flex items-center justify-center shrink-0">
            <CheckCircle className="w-6 h-6 stroke-[2]" />
          </div>
          <div>
            <h4 className="font-serif text-sm font-bold text-stone-900 leading-tight">
              {language === 'en' ? 'Universal Credential Guarantee Portfolio' : 'పరిపూర్ణ యోగ్యత ప్రమాణ హామీ'}
            </h4>
            <p className="text-stone-500 text-xs mt-1 leading-normal font-light font-sans max-w-3xl">
              {language === 'en'
                ? "Every surgeon listed maintains complete double-blind board certifications and registered state license tokens under guidelines. Patient evaluations and healing logs are evaluated daily to guarantee safe treatment."
                : "శారద హాస్పిటల్ లోని సర్జన్లు అందరూ ప్రభుత్వం చేత ఆమోదించబడిన వైద్య లైసెన్స్ మరియు బోర్డ్ సర్టిఫికెట్స్ కలిగి ఉన్నారు. చికిత్సా ఫలితాలు నిరంతర ఆడిట్ కు లోబడి ఉంటాయి."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
