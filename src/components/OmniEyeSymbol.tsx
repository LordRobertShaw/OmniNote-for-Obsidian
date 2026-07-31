/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface OmniEyeSymbolProps {
  className?: string;
  size?: number;
}

export function OmniEyeSymbol({ className = '', size = 48 }: OmniEyeSymbolProps) {
  return (
    <svg
      id="omni-eye-symbol"
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      <defs>
        {/* Deep space cosmic purple radial glow */}
        <radialGradient id="cosmicGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="1" />
          <stop offset="30%" stopColor="#7c3aed" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#4c1d95" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Eye center white hot core */}
        <radialGradient id="eyeCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#e9d5ff" />
          <stop offset="60%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#6b21a8" />
        </radialGradient>

        {/* Metallic chrome gradient */}
        <linearGradient id="metallicChrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="25%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="75%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>

        {/* Dark gold alignment rings */}
        <linearGradient id="goldenOrbits" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#d97706" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#b45309" stopOpacity="0.4" />
        </linearGradient>

        {/* Shadow filters for depth */}
        <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="15" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* --- Cosmic Nebula Background Glow --- */}
      <circle cx="250" cy="250" r="220" fill="url(#cosmicGlow)" />

      {/* --- Golden Sacred Geometry & Orbit Lines --- */}
      <circle cx="250" cy="250" r="180" stroke="url(#goldenOrbits)" strokeWidth="1.5" strokeDasharray="3,3" />
      <circle cx="250" cy="250" r="150" stroke="url(#goldenOrbits)" strokeWidth="1" />
      
      {/* Decorative intersecting lines representing alignment */}
      <path d="M 250 10 L 250 490" stroke="url(#goldenOrbits)" strokeWidth="0.75" strokeDasharray="10,10" />
      <path d="M 10 250 L 490 250" stroke="url(#goldenOrbits)" strokeWidth="0.75" strokeDasharray="10,10" />

      {/* --- Outer Metallic Celestial Circle --- */}
      <circle cx="250" cy="250" r="190" stroke="url(#metallicChrome)" strokeWidth="4" opacity="0.3" />
      <circle cx="250" cy="250" r="200" stroke="url(#metallicChrome)" strokeWidth="2" opacity="0.15" />

      {/* --- The Majestic Triangular Portal --- */}
      <path
        d="M 250 40 L 440 370 L 60 370 Z"
        stroke="url(#metallicChrome)"
        strokeWidth="8"
        strokeLinejoin="miter"
        fill="none"
        filter="drop-shadow(0px 10px 15px rgba(0, 0, 0, 0.7))"
      />
      
      {/* Inner thin triangular detail */}
      <path
        d="M 250 65 L 420 355 L 80 355 Z"
        stroke="url(#metallicChrome)"
        strokeWidth="2"
        strokeLinejoin="miter"
        fill="none"
        opacity="0.6"
      />

      {/* --- Concentric Metallic Crest Rings --- */}
      <circle
        cx="250"
        cy="250"
        r="125"
        stroke="url(#metallicChrome)"
        strokeWidth="10"
        fill="none"
        filter="drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.5))"
      />
      <circle
        cx="250"
        cy="250"
        r="115"
        stroke="#0c0a0f"
        strokeWidth="4"
        fill="none"
      />

      {/* --- The Arcane Crown Decals & Wing Gates (Top of Circle) --- */}
      <path
        d="M 170 180 C 210 155, 290 155, 330 180"
        stroke="url(#metallicChrome)"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      
      <path
        d="M 190 195 L 210 180 L 290 180 L 310 195"
        stroke="url(#metallicChrome)"
        strokeWidth="4"
        fill="none"
      />

      {/* Apex Pyramid Cap */}
      <path
        d="M 250 115 L 265 140 L 235 140 Z"
        fill="url(#metallicChrome)"
      />

      {/* --- The All-Seeing Wisdom Eye (Omni Eye) --- */}
      
      {/* Eye Outer Arch Shadow */}
      <path
        d="M 140 250 C 180 180, 320 180, 360 250 C 320 320, 180 320, 140 250 Z"
        fill="#050307"
        stroke="url(#metallicChrome)"
        strokeWidth="12"
        filter="drop-shadow(0px 8px 12px rgba(0, 0, 0, 0.8))"
      />

      {/* Eye Inner Metallic Border */}
      <path
        d="M 155 250 C 190 200, 310 200, 345 250 C 310 300, 190 300, 155 250 Z"
        stroke="url(#metallicChrome)"
        strokeWidth="3"
        fill="none"
        opacity="0.8"
      />

      {/* Cosmic Iris Glow */}
      <circle cx="250" cy="250" r="48" fill="#1e1b4b" />
      <circle cx="250" cy="250" r="44" fill="url(#cosmicGlow)" />

      {/* Pulsing White-Hot Lens Pupil */}
      <circle
        cx="250"
        cy="250"
        r="28"
        fill="url(#eyeCore)"
        filter="url(#glowEffect)"
      />
      
      {/* Absolute White Core Reflection */}
      <circle cx="244" cy="244" r="7" fill="#ffffff" opacity="0.9" />

      {/* Lower Eye Accent Pillar */}
      <path
        d="M 250 298 L 250 340"
        stroke="url(#metallicChrome)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Outer Alignment Anchors (Winged Runes) */}
      <path d="M 100 240 L 85 250 L 100 260" stroke="url(#metallicChrome)" strokeWidth="4" strokeLinecap="round" />
      <path d="M 400 240 L 415 250 L 400 260" stroke="url(#metallicChrome)" strokeWidth="4" strokeLinecap="round" />
      
      {/* Bottom Compass Triangle Anchor */}
      <path d="M 250 345 L 265 370 L 235 370 Z" fill="url(#metallicChrome)" />
    </svg>
  );
}
