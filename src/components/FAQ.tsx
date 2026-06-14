/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FAQ() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const { faqs, t, language } = useLanguage();

  const toggleFAQ = (index: number) => {
    if (openFAQIndex === index) {
      setOpenFAQIndex(null);
    } else {
      setOpenFAQIndex(index);
    }
  };

  return (
    <section id="resources" className="py-20 bg-white border-b border-stone-200/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono tracking-widest text-[#8c0f20] font-bold uppercase">
            {t('faqSectionTitle')}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 mt-2 tracking-tight">
            {t('faqSectionSub')}
          </h2>
          <div className="w-16 h-1 bg-[#8c0f20] mx-auto mt-4" />
          <p className="text-stone-500 font-sans text-sm mt-4 font-light leading-relaxed max-w-2xl mx-auto">
            {t('faqSectionDesc')}
          </p>
        </div>

        {/* Accordion Deck */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFAQIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-stone-50 border border-stone-200/70 rounded-lg overflow-hidden transition-all duration-300 hover:border-[#8c0f20]/20 text-left"
              >
                {/* Trigger Button bar */}
                <button
                  id={`faq-trigger-${idx}`}
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex gap-3.5 items-start">
                    <HelpCircle className="w-5 h-5 text-[#8c0f20] shrink-0 mt-0.5" />
                    <span className="font-sans text-[13.5px] sm:text-[14.5px] font-semibold text-stone-850 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-550 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#8c0f20]' : ''
                    }`}
                  />
                </button>

                {/* Collapsed content sheet */}
                {isOpen && (
                  <div className="px-5 pb-5 pl-14 text-xs sm:text-sm font-sans text-stone-605 font-light leading-relaxed border-t border-stone-150/40 pt-4 bg-white animate-[fadeIn_0.3s_ease]">
                    <p className="max-w-3xl leading-relaxed text-stone-600 font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Micro commitment Badge Plate */}
        <div className="mt-16 bg-gradient-to-r from-[#350106]/[0.02] to-transparent border border-amber-400/25 p-5 rounded-lg flex flex-col sm:flex-row gap-4 items-center max-w-3xl mx-auto text-left">
          <div className="p-2.5 h-11 w-11 bg-white border border-amber-400/20 text-[#8c0f20] rounded-full flex items-center justify-center shadow-sm shrink-0">
            <Shield className="w-5.5 h-5.5" />
          </div>
          <div className="text-left text-xs sm:text-xs">
            <h4 className="font-serif font-bold text-stone-900 leading-tight">{t('pledgeTitle')}</h4>
            <p className="text-stone-500 font-sans mt-1 leading-normal font-light">
              {t('pledgeDesc')}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
