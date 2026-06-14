/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function WhatsAppButton() {
  const { language } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(true);

  // Close tooltip after 7 seconds so it doesn't obstruct content permanently
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 7500);
    return () => clearTimeout(timer);
  }, []);

  const tooltipText = language === 'en' 
    ? 'Chat with Emergency Support' 
    : 'వాట్సాప్ ద్వారా అత్యవసర సహాయం';

  const predefinedMessage = language === 'en'
    ? 'Hello Sharada Laparoscopy Hospital, I would like to inquire about medical treatment or book an appointment.'
    : 'నమస్కారం శారద హాస్పిటల్, నేను వైద్య చికిత్స లేదా అపాయింట్‌మెంట్స్ గురించి తెలుసుకోవాలనుకుంటున్నాను.';

  const encodedMsg = encodeURIComponent(predefinedMessage);
  const whatsappUrl = `https://wa.me/917569711706?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Tooltip speech balloon */}
      {showTooltip && (
        <div className="mb-3.5 bg-neutral-900/95 text-white text-[11px] sm:text-xs font-sans font-semibold py-2 px-3.5 rounded-xl shadow-xl border border-white/10 relative transition-all duration-300 transform scale-100 animate-bounce pointer-events-auto max-w-[220px]">
          <div className="relative z-10 flex items-center gap-2">
            <span>{tooltipText}</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="hover:text-[#25D366] font-bold text-[9px] ml-1 opacity-70 hover:opacity-100 cursor-pointer"
              title="Close"
            >
              ✕
            </button>
          </div>
          {/* Tooltip pointer triangle */}
          <div className="absolute bottom-[-5px] right-5 w-2.5 h-2.5 bg-neutral-900/95 rotate-45 border-r border-b border-white/10" />
        </div>
      )}

      {/* Floating Action Circle */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        title="Contact Emergency Desk on WhatsApp"
        id="whatsapp-chat-float"
      >
        {/* Pulsing focal ring glow effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-75 -z-10 group-hover:animate-none" />

        {/* WhatsApp Official SVG Logo Icon */}
        <svg 
          className="w-7 h-7 fill-white transition-transform duration-300 group-hover:rotate-6" 
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
