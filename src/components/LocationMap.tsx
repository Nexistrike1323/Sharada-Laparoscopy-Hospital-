/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { MapPin, Clock, Navigation, Phone, Compass, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LocationMap() {
  const { language } = useLanguage();

  const translations = {
    en: {
      sectionTitle: 'HOSPITAL GEOLOCATION & ACCESS',
      sectionSub: 'Find Us In Narsipatnam',
      sectionDesc: 'Locate Sharada Laparoscopy Hospital relative to public transition hubs. Visit our multi-specialty facility for secure diagnostics and recovery.',
      addressHeader: 'Physical Landmark Address',
      landmarkNote: 'Located on Main Road, opposite Bangarraju Theatre, with dedicated visitor vehicle layouts.',
      hoursHeader: 'Clinical Shift Windows',
      opdHours: 'Morning: 10:00 AM – 01:30 PM | Evening: 05:00 PM – 08:30 PM',
      emergencyHours: '24/7 Trauma casualty & keyhole surgical teams always on high readiness.',
      getDirectionsBtn: 'Get GPS Directions',
      callDeskBtn: 'Voice Contact Reception',
      parkingHeader: 'Parking & Accessibility',
      parkingText: 'Free front-facade patient parking, wheelchair-friendly ramp entrances, and state-of-the-art ambulance docking.',
    },
    te: {
      sectionTitle: 'ఆసుపత్రి మార్గం & చిరునామా',
      sectionSub: 'నర్సీపట్నంలో మమ్మల్ని సులభంగా చేరుకోండి',
      sectionDesc: 'నర్సీపట్నం పరిసర ప్రాంతాల వారికి శారద లాపరోస్కోపీ హాస్పిటల్ సులువైన రవాణా మార్గంలో ఉంది. మీ సంప్రదింపుల కొరకు ఈ క్రింది ప్యానెల్ సహాయంతో చేరుకోవచ్చు.',
      addressHeader: 'కచ్చితమైన చిరునామా',
      landmarkNote: 'మెయిన్ రోడ్, బంగారరాజు థియేటర్ ఎదురుగా, నర్సీపట్నం. రోగుల వాహనాలకు ప్రత్యేక పార్కింగ్ సదుపాయం కలదు.',
      hoursHeader: 'సందర్శన సమయాలు',
      opdHours: 'ఉదయం: 10:00 - మధ్యాహ్నం 01:30 | సాయంత్రం: 05:00 - రాత్రి 08:30',
      emergencyHours: 'అత్యవసర ప్రమాద విభాగం మరియు శస్త్రచికిత్స వైద్యులు 24 గంటలు సిద్ధంగా ఉంటారు.',
      getDirectionsBtn: 'జీపీఎస్ డైరెక్షన్స్',
      callDeskBtn: 'రిసెప్షన్ సంప్రదించండి',
      parkingHeader: 'పార్కింగ్ & యాక్సెసిబిలిటీ',
      parkingText: 'ఉచిత రోగి పార్కింగ్ సేవలు, వీల్‌చైర్ సదుపాయం గల ప్రవేశ ద్వారం మరియు సులభతరమైన అంబులెన్స్ ప్రవేశ మార్గం.',
    }
  };

  const tLocal = translations[language] || translations['en'];

  const googleMapsUrl = 'https://maps.google.com/maps?q=Sharada%20Laparoscopy%20Hospital%252C%20Opposite%20Bangarraju%20Theatre%252C%20Narsipatnam&t=&z=16&ie=UTF8&iwloc=&output=embed';
  const getDirectionsLink = 'https://www.google.com/maps/dir/?api=1&destination=Sharada+Laparoscopy+Hospital+Narsipatnam';

  return (
    <section id="location-map" className="py-20 bg-stone-50 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Unit Header Block */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono tracking-widest text-[#8c0f20] font-bold uppercase">
            {tLocal.sectionTitle}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 mt-2 tracking-tight">
            {tLocal.sectionSub}
          </h2>
          <div className="w-16 h-1 bg-[#8c0f20] mx-auto mt-4" />
          <p className="text-stone-500 font-sans text-sm mt-4 font-light leading-relaxed max-w-2xl mx-auto">
            {tLocal.sectionDesc}
          </p>
        </div>

        {/* Grid Area: Map frame & Text directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Embedded Map Area */}
          <div className="lg:col-span-7 h-[350px] sm:h-[450px] lg:h-auto min-h-[350px] rounded-2xl overflow-hidden border border-stone-200/80 shadow-md relative bg-white flex flex-col">
            <iframe
              title="Sharada Laparoscopy Hospital Map Location"
              src={googleMapsUrl}
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right Block: Structured Text Parameter Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-stone-200/60 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-left flex-1 flex flex-col justify-center">
              
              {/* Parameter Row 1: Address Landmark */}
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-[#8c0f20]/5 flex items-center justify-center text-[#8c0f20] border border-[#8c0f20]/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-900">
                    {tLocal.addressHeader}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 mt-1 font-sans font-medium leading-relaxed">
                    {language === 'en' ? (
                      <>
                        Sharada Laparoscopy Hospital,<br />
                        Opposite Bangarraju Theatre,<br />
                        Narsipatnam 531116, AP, India
                      </>
                    ) : (
                      <>
                        శారద లాపరోస్కోపీ హాస్పిటల్,<br />
                        బంగారరాజు థియేటర్ ఎదురుగా,<br />
                        నర్సీపట్నం 531116, ఆంధ్రప్రదేశ్, భారతదేశం
                      </>
                    )}
                  </p>
                  <p className="text-[11px] text-stone-500 mt-1 font-sans italic">
                    {tLocal.landmarkNote}
                  </p>
                </div>
              </div>

              {/* Parameter Row 2: Consultation shifts */}
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-amber-500/5 flex items-center justify-center text-amber-600 border border-amber-500/10">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-900">
                    {tLocal.hoursHeader}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 mt-1 font-mono tracking-tight leading-relaxed">
                    {tLocal.opdHours}
                  </p>
                  <p className="text-[11px] text-emerald-600 mt-1.5 font-sans font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {tLocal.emergencyHours}
                  </p>
                </div>
              </div>

              {/* Parameter Row 3: Parking accessibility info */}
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-emerald-50/80 flex items-center justify-center text-emerald-600 border border-emerald-500/10">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-stone-900">
                    {tLocal.parkingHeader}
                  </h4>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed font-sans font-light">
                    {tLocal.parkingText}
                  </p>
                </div>
              </div>

            </div>

            {/* Micro Interventions Panel - Dual GPS & Call Trigger */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={getDirectionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#8c0f20] hover:bg-[#720a17] text-white text-xs sm:text-sm font-sans font-bold rounded-xl shadow-sm transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4 fill-white" />
                <span>{tLocal.getDirectionsBtn}</span>
              </a>
              <a
                href="tel:+917569711706"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-stone-200 hover:border-stone-300 text-stone-850 text-xs sm:text-sm font-sans font-bold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 text-[#8c0f20]" />
                <span>{tLocal.callDeskBtn}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
