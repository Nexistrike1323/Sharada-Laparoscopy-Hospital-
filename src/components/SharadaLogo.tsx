/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface SharadaLogoProps {
  className?: string;
  lightMode?: boolean;
}

export default function SharadaLogo({ className = "w-10 h-10", lightMode = false }: SharadaLogoProps) {
  const [logoSrc, setLogoSrc] = useState<string | null>(null);

  useEffect(() => {
    // Probing paths for the user's uploaded logo image
    const candidates = ['/logo/logo.png', '/logo.png'];
    let currentIdx = 0;

    const testNextCandidate = () => {
      if (currentIdx >= candidates.length) {
        setLogoSrc(null); // Fallback to custom SVG
        return;
      }
      const candidate = candidates[currentIdx];
      const img = new Image();
      img.src = candidate;
      img.onload = () => {
        setLogoSrc(candidate);
      };
      img.onerror = () => {
        currentIdx++;
        testNextCandidate();
      };
    };

    testNextCandidate();
  }, []);

  if (logoSrc) {
    return (
      <img 
        src={logoSrc} 
        alt="Sharada Hospital Logo" 
        className={`${className} object-contain`} 
        referrerPolicy="no-referrer"
      />
    );
  }

  // Brand colors matching the uploaded actual logo image:
  // - Petals: Medical Crimson (#8c0f20)
  // - Shield Outline / Cross: Deep Navy Blue (#0f2d59)
  const petalColor = lightMode ? "#ffffff" : "#8c0f20";
  const shieldOutlineColor = lightMode ? "#ffffff" : "#0f2d59";
  const crossColor = lightMode ? "#ffffff" : "#0f2d59";
  const shieldBgColor = lightMode ? "transparent" : "#ffffff";

  return (
    <svg 
      className={className} 
      viewBox="7 5 86 77" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      id="sharada-hospital-brand-logo"
    >
      <defs>
        <mask id="mask-human-cutout-sharada">
          {/* Base of mask is fully opaque white */}
          <rect x="0" y="0" width="100" height="100" fill="#ffffff" />
          {/* Human Head and Body are black to create perfect transparency notches */}
          <circle cx="50" cy="23" r="5.5" fill="#000000" />
          <path 
            d="M45 38 C45 31, 55 31, 55 38 C55 42, 53 49, 51 60 H49 C47 49, 45 42, 45 38 Z" 
            fill="#000000" 
          />
        </mask>
      </defs>

      {/* 3 Rose-like Crimson Petals (Masked with the human silhouette for perfect transparency) */}
      <g mask="url(#mask-human-cutout-sharada)">
        {/* Top Center Petal */}
        <path 
          id="logo-top-petal"
          d="M50 8 C43 20, 43 40, 50 43 C57 40, 57 20, 50 8 Z" 
          fill={petalColor} 
        />

        {/* Left Wing / Petal */}
        <path 
          id="logo-left-petal"
          d="M50 43 C35 37, 18 21, 10 32 C6 36, 12 48, 25 55 C34 60, 46 61, 50 62 Z" 
          fill={petalColor} 
        />

        {/* Right Wing / Petal */}
        <path 
          id="logo-right-petal"
          d="M50 43 C65 37, 82 21, 90 32 C94 36, 88 48, 75 55 C66 60, 54 61, 50 62 Z" 
          fill={petalColor} 
        />
      </g>

      {/* 4. Shield at the bottom center */}
      <path 
        id="logo-shield"
        d="M40 56 C40 56, 40 73, 50 79 C60 73, 60 56, 60 56 H40 Z" 
        fill={shieldBgColor}
        stroke={shieldOutlineColor}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* 5. Shield Cross Symbol */}
      <line 
        id="logo-cross-v"
        x1="50" y1="59" x2="50" y2="76" 
        stroke={crossColor} 
        strokeWidth="3" 
        strokeLinecap="round" 
      />
      <line 
        id="logo-cross-h"
        x1="43.5" y1="67.5" x2="56.5" y2="67.5" 
        stroke={crossColor} 
        strokeWidth="3" 
        strokeLinecap="round" 
      />
    </svg>
  );
}

