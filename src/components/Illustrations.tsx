import React from 'react';
import { AreaId } from '../types/realEstate';

/**
 * Studio-grade 3D isometric miniature diorama graphics for each of the 8 Bhagalpur areas.
 */
export const AreaCardIllustration: React.FC<{ variant: AreaId; className?: string }> = ({
  variant,
  className = '',
}) => (
  <img
    src={`/images/areas/${variant}.jpg`}
    alt=""
    loading="lazy"
    className={`h-full w-full object-cover object-center ${className}`}
  />
);

/**
 * Project card visual anchored to the corresponding Bhagalpur 3D corridor render
 * with subtle warm sunlit framing.
 */
export const ProjectCardIllustration: React.FC<{ variant: AreaId; className?: string }> = ({
  variant,
  className = '',
}) => (
  <img
    src={`/images/areas/${variant}.jpg`}
    alt=""
    loading="lazy"
    className={`h-full w-full object-cover object-center scale-[1.06] ${className}`}
  />
);

/**
 * Minimal Corridor Graphic Header for Developments Cards (full-bleed edge-to-edge)
 */
export const CorridorGraphic: React.FC<{ id: string }> = ({ id }) => (
  <svg
    viewBox="0 0 360 72"
    fill="none"
    preserveAspectRatio="none"
    className="w-full h-[72px] rounded-xl border border-white/80"
    aria-hidden="true"
  >
    <rect width="360" height="72" fill="#F2F6F3" />
    <path d="M0 54 Q180 34 360 52 L360 72 L0 72 Z" fill="#D5E6DA" />
    <path d="M0 44 Q180 28 360 44" stroke="#FFFFFF" strokeWidth="8" />
    <path d="M0 44 Q180 28 360 44" stroke="#0D331E" strokeWidth="1.4" strokeDasharray="6 5" strokeOpacity="0.55" />
    {id.includes('vikramshila') && (
      <path d="M0 28 L360 28" stroke="#9BC9DF" strokeWidth="10" strokeOpacity="0.6" />
    )}
    <circle cx="96" cy="40" r="6" fill="#0D331E" />
    <circle cx="96" cy="40" r="2.4" fill="#BC831D" />
    <circle cx="180" cy="36" r="7" fill="#BC831D" />
    <circle cx="180" cy="36" r="2.8" fill="#FFFFFF" />
    <circle cx="264" cy="40" r="6" fill="#0D331E" />
    <circle cx="264" cy="40" r="2.4" fill="#BC831D" />
  </svg>
);

/**
 * Why Zameenlona Shield Graphic (minimal forest-green & gold emblem)
 */
export const WhyZameenlonaShield: React.FC = () => (
  <svg
    viewBox="0 0 132 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-28 h-[70px]"
    aria-hidden="true"
  >
    <circle cx="66" cy="40" r="34" fill="#F8EFE0" />
    <path d="M98 18 L106 12 M104 28 L114 26 M90 12 L94 4" stroke="#BC831D" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
    <path
      d="M66 13L90 22V40C90 54.5 79.7 65.5 66 70C52.3 65.5 42 54.5 42 40V22L66 13Z"
      fill="#0D331E"
    />
    <path
      d="M66 17L86 24.5V39.5C86 51.5 77.5 60.8 66 65V17Z"
      fill="#154D2E"
    />
    <path
      d="M56 40L63 47L77 32"
      stroke="#D8B77B"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="30" cy="52" r="3" fill="#0D331E" fillOpacity="0.22" />
  </svg>
);

/**
 * Bottom CTA Banner Isometric Bhagalpur Plot & Bridge City Strip
 */
export const CtaPlotCityIllustration: React.FC = () => (
  <svg
    viewBox="0 0 260 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-[74px] w-auto"
    aria-hidden="true"
  >
    <ellipse cx="130" cy="74" rx="118" ry="11" fill="#EBDAC0" />
    <circle cx="204" cy="26" r="15" fill="#BC831D" fillOpacity="0.88" />
    <path d="M180 26 L170 22 M204 7 L204 1 M226 16 L232 10" stroke="#BC831D" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />
    <polygon points="30,64 130,44 230,64 130,80" fill="#CFE2D3" stroke="#0D331E" strokeOpacity="0.18" />
    <line x1="80" y1="54" x2="180" y2="72" stroke="#FFFFFF" strokeWidth="3" />
    <line x1="180" y1="54" x2="80" y2="72" stroke="#FFFFFF" strokeWidth="3" />
    <rect x="64" y="34" width="24" height="30" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.25" />
    <rect x="70" y="40" width="5" height="5" fill="#0D331E" fillOpacity="0.25" />
    <rect x="78" y="40" width="5" height="5" fill="#0D331E" fillOpacity="0.25" />
    <polygon points="106,46 130,28 154,46" fill="#0D331E" />
    <rect x="112" y="46" width="36" height="22" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.25" />
    <rect x="126" y="54" width="8" height="14" fill="#BC831D" />
    <circle cx="48" cy="54" r="7" fill="#1F5938" />
    <circle cx="172" cy="52" r="8" fill="#1F5938" />
    <circle cx="182" cy="55" r="6" fill="#357A52" />
  </svg>
);
