import React from 'react';
import { AreaId } from '../types/realEstate';

/**
 * Distinct minimal isometric & architectural graphics for each of the 8 Bhagalpur areas.
 * Uses Zameenlona's minimal palette: soft sky/sage tints, #0D331E forest green,
 * #BC831D warm gold, and crisp #FFFFFF architectural geometry.
 */
export const AreaCardIllustration: React.FC<{ variant: AreaId; className?: string }> = ({
  variant,
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      {/* Shared Soft Minimal Backdrop */}
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="320" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF5F1" />
          <stop offset="100%" stopColor="#DFECE4" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" fill={`url(#bg-${variant})`} />
      <circle cx="270" cy="24" r="34" fill="#F8EFE0" fillOpacity="0.65" />

      {/* 1. TILKAMANJHI: Central Civic Square, Roundabout & Prime Plaza */}
      {variant === 'tilkamanjhi' && (
        <g>
          <path d="M0 78 L320 78 L320 120 L0 120 Z" fill="#C9DFD1" />
          {/* Cross roads & central chowk roundabout */}
          <path d="M0 94 L320 94" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M160 66 L160 120" stroke="#FFFFFF" strokeWidth="12" />
          <ellipse cx="160" cy="94" rx="22" ry="9" fill="#0D331E" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="160" cy="92" r="4" fill="#BC831D" />

          {/* Civic Tower / University Block Left */}
          <rect x="44" y="34" width="44" height="50" rx="3" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="44" y="34" width="44" height="8" rx="2" fill="#0D331E" />
          <rect x="52" y="48" width="8" height="8" rx="1" fill="#D5E5DB" />
          <rect x="64" y="48" width="8" height="8" rx="1" fill="#D5E5DB" />
          <rect x="76" y="48" width="6" height="8" rx="1" fill="#BC831D" fillOpacity="0.65" />
          <rect x="52" y="62" width="8" height="8" rx="1" fill="#D5E5DB" />
          <rect x="64" y="62" width="8" height="8" rx="1" fill="#D5E5DB" />

          {/* Central Landmark Dome */}
          <path d="M138 56 C138 40, 182 40, 182 56 Z" fill="#0D331E" />
          <rect x="134" y="56" width="52" height="24" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="155" y="63" width="10" height="17" rx="1" fill="#BC831D" />

          {/* Modern Commercial Block Right */}
          <rect x="224" y="42" width="42" height="42" rx="3" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="230" y="49" width="30" height="6" rx="1" fill="#0D331E" fillOpacity="0.15" />
          <rect x="230" y="59" width="30" height="6" rx="1" fill="#0D331E" fillOpacity="0.15" />
          <rect x="230" y="69" width="14" height="15" rx="1" fill="#BC831D" fillOpacity="0.8" />

          {/* Trees */}
          <circle cx="110" cy="76" r="8" fill="#1B5634" />
          <circle cx="206" cy="76" r="7" fill="#2A6E47" />
        </g>
      )}

      {/* 2. ADAMPUR: Posh Heritage Villas & Tree-Lined Avenue */}
      {variant === 'adampur' && (
        <g>
          <path d="M0 74 Q160 66 320 76 L320 120 L0 120 Z" fill="#CFE1D2" />
          <path d="M-10 105 Q160 80 330 104" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M-10 105 Q160 80 330 104" stroke="#BC831D" strokeWidth="1.2" strokeDasharray="5 5" strokeOpacity="0.6" />

          {/* Left Luxury Bungalow */}
          <polygon points="50,56 76,38 102,56" fill="#0D331E" />
          <rect x="56" y="56" width="40" height="24" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="70" y="64" width="10" height="16" fill="#BC831D" />
          <rect x="61" y="63" width="6" height="6" fill="#D5E5DB" />

          {/* Center Modern Duplex */}
          <rect x="132" y="34" width="54" height="46" rx="3" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="128" y="32" width="62" height="6" rx="2" fill="#BC831D" />
          <rect x="140" y="45" width="16" height="12" rx="1.5" fill="#DCEAE1" />
          <rect x="162" y="45" width="16" height="12" rx="1.5" fill="#0D331E" fillOpacity="0.85" />
          <rect x="148" y="63" width="22" height="17" rx="1" fill="#0D331E" fillOpacity="0.12" />

          {/* Right Villa */}
          <polygon points="218,58 242,42 266,58" fill="#184C2F" />
          <rect x="223" y="58" width="38" height="22" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="237" y="66" width="9" height="14" fill="#BC831D" />

          {/* Avenue Trees */}
          <circle cx="34" cy="76" r="8" fill="#23613D" />
          <circle cx="116" cy="74" r="7" fill="#2E744B" />
          <circle cx="202" cy="74" r="7" fill="#23613D" />
          <circle cx="284" cy="76" r="8" fill="#2E744B" />
        </g>
      )}

      {/* 3. ZERO MILE: NH-33 / NH-80 Junction Interchange & Commercial Growth */}
      {variant === 'zero-mile' && (
        <g>
          <path d="M0 72 L320 68 L320 120 L0 120 Z" fill="#C6DDD1" />
          {/* 4-Way Highway Crossing */}
          <path d="M0 98 L320 82" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M132 58 L194 120" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M0 98 L320 82" stroke="#0D331E" strokeWidth="1.2" strokeDasharray="6 6" strokeOpacity="0.4" />
          <circle cx="164" cy="90" r="14" fill="#0D331E" stroke="#FFFFFF" strokeWidth="3.5" />
          <circle cx="164" cy="90" r="5" fill="#BC831D" />

          {/* Highway Signpost Pill */}
          <rect x="34" y="34" width="44" height="18" rx="4" fill="#0D331E" />
          <rect x="54" y="52" width="3" height="28" fill="#0D331E" />
          <text x="56" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">NH 33</text>

          {/* Commercial Hub Towers */}
          <rect x="206" y="26" width="32" height="52" rx="3" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <rect x="206" y="26" width="32" height="7" rx="2" fill="#BC831D" />
          <rect x="212" y="39" width="20" height="5" rx="1" fill="#CFE2D6" />
          <rect x="212" y="48" width="20" height="5" rx="1" fill="#CFE2D6" />
          <rect x="212" y="57" width="20" height="5" rx="1" fill="#CFE2D6" />

          <rect x="244" y="40" width="24" height="38" rx="2" fill="#F7FAF8" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="250" y="48" width="12" height="6" rx="1" fill="#0D331E" fillOpacity="0.2" />
          <rect x="250" y="58" width="12" height="6" rx="1" fill="#0D331E" fillOpacity="0.2" />

          {/* Plotted Sector Left */}
          <polygon points="82,76 124,70 132,84 90,90" fill="#E8F4EC" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {/* 4. SABOUR: BAU University Green Campus & NH-80 Corridor */}
      {variant === 'sabour' && (
        <g>
          <path d="M0 74 L320 70 L320 120 L0 120 Z" fill="#BCE0C8" />
          <path d="M0 100 L320 96" stroke="#FFFFFF" strokeWidth="11" />
          <path d="M0 100 L320 96" stroke="#0D331E" strokeWidth="1.2" strokeDasharray="6 5" strokeOpacity="0.4" />

          {/* Campus Arch & Clock Building */}
          <rect x="114" y="40" width="92" height="38" rx="3" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="148" y="24" width="24" height="54" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.22" />
          <polygon points="144,24 160,12 176,24" fill="#0D331E" />
          <circle cx="160" cy="34" r="5" fill="#BC831D" />
          <rect x="122" y="50" width="16" height="14" rx="1" fill="#D5E8DC" />
          <rect x="182" y="50" width="16" height="14" rx="1" fill="#D5E8DC" />
          <rect x="155" y="56" width="10" height="22" rx="1" fill="#0D331E" />

          {/* Lush Green Trees & Park Plots */}
          <circle cx="52" cy="70" r="12" fill="#1F5D3A" />
          <circle cx="68" cy="74" r="9" fill="#2E7A4F" />
          <circle cx="246" cy="72" r="12" fill="#1F5D3A" />
          <circle cx="264" cy="75" r="9" fill="#358759" />
          <circle cx="90" cy="76" r="7" fill="#2E7A4F" />
        </g>
      )}

      {/* 5. BARARI: River Ganges + Vikramshila Setu Bridge & Riverside Homes */}
      {variant === 'barari' && (
        <g>
          {/* Ganga River Band */}
          <path d="M0 54 C90 42, 210 62, 320 44 L320 78 C210 92, 95 72, 0 82 Z" fill="#9BC9DF" fillOpacity="0.7" />
          <path d="M24 62 Q68 58 104 62" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />
          <path d="M196 58 Q242 54 288 58" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />

          {/* Vikramshila Setu Bridge Deck & Piers */}
          <path d="M0 48 L320 38" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M0 48 L320 38" stroke="#0D331E" strokeWidth="1.2" strokeOpacity="0.45" />
          {[42, 98, 154, 210, 266].map((x) => (
            <g key={x}>
              <rect x={x - 2} y="42" width="4" height="24" fill="#0D331E" fillOpacity="0.65" />
              <line x1={x} y1="30" x2={x} y2="42" stroke="#BC831D" strokeWidth="1.5" />
            </g>
          ))}

          {/* Green Riverbank & Homes */}
          <path d="M0 80 L320 74 L320 120 L0 120 Z" fill="#C6E0D0" />
          <path d="M0 102 L320 96" stroke="#FFFFFF" strokeWidth="9" />

          <polygon points="74,76 94,62 114,76" fill="#0D331E" />
          <rect x="78" y="76" width="32" height="18" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="90" y="82" width="7" height="12" fill="#BC831D" />

          <rect x="198" y="64" width="38" height="28" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="204" y="70" width="10" height="8" rx="1" fill="#D5E5DB" />
          <rect x="218" y="70" width="10" height="8" rx="1" fill="#BC831D" fillOpacity="0.75" />

          <circle cx="144" cy="82" r="8" fill="#1E5B38" />
          <circle cx="254" cy="82" r="8" fill="#2D754B" />
        </g>
      )}

      {/* 6. JICHO BYPASS: Elevated Bypass Expressway, Gated Colony & School */}
      {variant === 'jicho-bypass' && (
        <g>
          <path d="M0 72 L320 68 L320 120 L0 120 Z" fill="#C7DFCA" />
          {/* Sweeping Bypass Highway */}
          <path d="M-10 108 C90 88, 220 82, 330 98" stroke="#FFFFFF" strokeWidth="14" />
          <path d="M-10 108 C90 88, 220 82, 330 98" stroke="#BC831D" strokeWidth="1.4" strokeDasharray="7 5" />

          {/* Plotted Grid Parcels */}
          <polygon points="34,76 88,68 98,84 44,92" fill="#EAF4ED" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="61" y1="72" x2="71" y2="88" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Modern Gated Colony Houses */}
          <rect x="120" y="48" width="44" height="32" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="120" y="48" width="44" height="6" rx="1" fill="#0D331E" />
          <rect x="128" y="60" width="10" height="8" rx="1" fill="#D5E5DB" />
          <rect x="144" y="60" width="10" height="8" rx="1" fill="#BC831D" fillOpacity="0.7" />

          {/* Right Villa + Pin */}
          <polygon points="196,62 216,48 236,62" fill="#0D331E" />
          <rect x="200" y="62" width="32" height="18" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="212" y="68" width="7" height="12" fill="#BC831D" />

          {/* Solar Streetlight */}
          <line x1="258" y1="54" x2="258" y2="82" stroke="#0D331E" strokeWidth="2" />
          <circle cx="258" cy="52" r="4" fill="#BC831D" />

          <circle cx="106" cy="74" r="7" fill="#23613D" />
          <circle cx="280" cy="74" r="8" fill="#2E744B" />
        </g>
      )}

      {/* 7. MUNDICHAK: Central Urban Grid, Mid-Rise & Station Connectivity */}
      {variant === 'mundichak' && (
        <g>
          <path d="M0 74 L320 74 L320 120 L0 120 Z" fill="#D2E0D7" />
          <path d="M0 98 L320 98" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M98 70 L98 120" stroke="#FFFFFF" strokeWidth="8" />
          <path d="M222 70 L222 120" stroke="#FFFFFF" strokeWidth="8" />

          {/* Urban Apartment / Clinic Blocks */}
          <rect x="42" y="42" width="38" height="44" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="48" y="49" width="10" height="7" rx="1" fill="#D5E5DB" />
          <rect x="64" y="49" width="10" height="7" rx="1" fill="#D5E5DB" />
          <rect x="48" y="61" width="10" height="7" rx="1" fill="#BC831D" fillOpacity="0.7" />
          <rect x="64" y="61" width="10" height="7" rx="1" fill="#D5E5DB" />

          <rect x="122" y="28" width="46" height="58" rx="3" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.22" />
          <rect x="122" y="28" width="46" height="8" rx="2" fill="#0D331E" />
          <rect x="130" y="43" width="12" height="8" rx="1" fill="#D5E5DB" />
          <rect x="148" y="43" width="12" height="8" rx="1" fill="#D5E5DB" />
          <rect x="130" y="56" width="12" height="8" rx="1" fill="#D5E5DB" />
          <rect x="148" y="56" width="12" height="8" rx="1" fill="#BC831D" fillOpacity="0.8" />
          <rect x="140" y="70" width="10" height="16" rx="1" fill="#0D331E" />

          <rect x="176" y="46" width="30" height="40" rx="2" fill="#F4F8F5" stroke="#0D331E" strokeOpacity="0.16" />
          <rect x="242" y="50" width="36" height="36" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.18" />
          <rect x="252" y="64" width="16" height="22" rx="1" fill="#BC831D" fillOpacity="0.75" />
        </g>
      )}

      {/* 8. JAGDISHPUR: Open Green Highway Corridor & Boundary-Demarcated Plots */}
      {variant === 'jagdishpur' && (
        <g>
          <path d="M0 70 L320 66 L320 120 L0 120 Z" fill="#CBE0C5" />
          <path d="M0 102 L320 92" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M0 102 L320 92" stroke="#0D331E" strokeWidth="1.2" strokeDasharray="6 6" strokeOpacity="0.45" />

          {/* Sun Horizon */}
          <circle cx="244" cy="44" r="18" fill="#BC831D" fillOpacity="0.85" />

          {/* Large Demarcated Plot Parcels with Boundary Pillars */}
          <polygon points="44,76 112,68 124,88 56,96" fill="#E8F4EC" stroke="#0D331E" strokeOpacity="0.28" strokeWidth="1.5" />
          <polygon points="134,72 206,64 218,84 146,92" fill="#F6EFE0" stroke="#BC831D" strokeOpacity="0.6" strokeWidth="1.5" />
          {[
            [44, 76],
            [112, 68],
            [134, 72],
            [206, 64],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.5" fill="#0D331E" />
          ))}

          {/* Starter Home on Plot */}
          <polygon points="154,60 172,46 190,60" fill="#0D331E" />
          <rect x="158" y="60" width="28" height="16" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <rect x="168" y="66" width="7" height="10" fill="#BC831D" />

          <circle cx="268" cy="72" r="9" fill="#1F5D3A" />
          <circle cx="282" cy="76" r="6" fill="#2E7A4F" />
        </g>
      )}

      {/* Minimal Floating Gold-Center Location Marker */}
      <g transform="translate(14, 14)">
        <circle cx="8" cy="8" r="7" fill="#0D331E" fillOpacity="0.9" />
        <circle cx="8" cy="8" r="2.8" fill="#BC831D" />
      </g>
    </svg>
  );
};

/**
 * Distinct minimal isometric site-plan graphic for Verified Project cards
 * (clean boundary plots, paved internal road, directional compass/gate, and greenery).
 */
export const ProjectCardIllustration: React.FC<{ variant: AreaId; className?: string }> = ({
  variant,
  className = '',
}) => {
  const configs: Record<
    AreaId,
    {
      bg: string;
      gridFill: string;
      sunX: number;
      flip: boolean;
      hasTower: boolean;
      hasPark: boolean;
    }
  > = {
    tilkamanjhi: { bg: '#ECF3EE', gridFill: '#CFE2D5', sunX: 282, flip: false, hasTower: true, hasPark: false },
    'zero-mile': { bg: '#E9F2F0', gridFill: '#C7DFD3', sunX: 44, flip: true, hasTower: true, hasPark: true },
    'jicho-bypass': { bg: '#EEF4EC', gridFill: '#CCE0C7', sunX: 268, flip: false, hasTower: false, hasPark: true },
    sabour: { bg: '#EBF4EE', gridFill: '#BFE0CA', sunX: 54, flip: true, hasTower: false, hasPark: true },
    barari: { bg: '#E8F2F6', gridFill: '#CAE1D5', sunX: 276, flip: false, hasTower: false, hasPark: false },
    adampur: { bg: '#F0F3EC', gridFill: '#D2E2CC', sunX: 46, flip: true, hasTower: true, hasPark: false },
    mundichak: { bg: '#EDF1F0', gridFill: '#CEDBD4', sunX: 282, flip: false, hasTower: true, hasPark: false },
    jagdishpur: { bg: '#EFF3E8', gridFill: '#CDE0C0', sunX: 254, flip: true, hasTower: false, hasPark: true },
  };
  const cfg = configs[variant];

  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      <rect width="320" height="120" fill={cfg.bg} />
      <circle cx={cfg.sunX} cy="24" r="28" fill="#F8EFE0" fillOpacity="0.85" />

      <g transform={cfg.flip ? 'translate(320,0) scale(-1,1)' : undefined}>
        {/* Isometric Master Plot Grid */}
        <polygon points="24,84 160,38 296,84 160,118" fill={cfg.gridFill} stroke="#FFFFFF" strokeWidth="2" />

        {/* Internal Blacktop / Concrete Layout Roads */}
        <path d="M88 62 L224 102" stroke="#FFFFFF" strokeWidth="9" />
        <path d="M96 102 L228 60" stroke="#FFFFFF" strokeWidth="9" />
        <path d="M88 62 L224 102" stroke="#0D331E" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 4" />

        {/* Individual Demarcated Plot Blocks */}
        <polygon points="116,58 158,44 186,54 144,68" fill="#FFFFFF" fillOpacity="0.88" stroke="#0D331E" strokeOpacity="0.18" />
        <polygon points="164,72 206,58 234,68 192,82" fill="#F8EFE0" stroke="#BC831D" strokeOpacity="0.55" />
        <polygon points="74,76 116,62 144,72 102,86" fill="#FFFFFF" fillOpacity="0.88" stroke="#0D331E" strokeOpacity="0.18" />

        {/* Model Home or Commercial Tower */}
        {cfg.hasTower ? (
          <g>
            <rect x="142" y="28" width="32" height="36" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.22" />
            <rect x="142" y="28" width="32" height="6" rx="1.5" fill="#0D331E" />
            <rect x="148" y="39" width="8" height="6" rx="1" fill="#D5E5DB" />
            <rect x="160" y="39" width="8" height="6" rx="1" fill="#BC831D" fillOpacity="0.7" />
            <rect x="154" y="51" width="8" height="13" rx="1" fill="#0D331E" />
          </g>
        ) : (
          <g>
            <polygon points="140,48 160,34 180,48" fill="#0D331E" />
            <rect x="145" y="48" width="30" height="18" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.22" />
            <rect x="157" y="54" width="7" height="12" fill="#BC831D" />
          </g>
        )}

        {/* Green Park Patch */}
        {cfg.hasPark && (
          <ellipse cx="198" cy="70" rx="14" ry="7" fill="#2E7A4F" fillOpacity="0.32" />
        )}

        {/* Subtle Corner Boundary Stakes */}
        <circle cx="160" cy="38" r="2.5" fill="#BC831D" />
        <circle cx="24" cy="84" r="2.5" fill="#0D331E" />
        <circle cx="296" cy="84" r="2.5" fill="#0D331E" />

        {/* Trees */}
        <circle cx="62" cy="70" r="7" fill="#1F5D3A" />
        <circle cx="256" cy="72" r="8" fill="#1F5D3A" />
        <circle cx="266" cy="76" r="5" fill="#2E7A4F" />
      </g>

      {/* Minimal River Accent for Barari */}
      {variant === 'barari' && (
        <path d="M0 24 Q160 12 320 26 L320 34 Q160 20 0 32 Z" fill="#9BC9DF" fillOpacity="0.55" />
      )}
    </svg>
  );
};

/**
 * Minimal Corridor Graphic Header for Developments Cards (full-bleed edge-to-edge)
 */
export const CorridorGraphic: React.FC<{ id: string }> = ({ id }) => (
  <svg
    viewBox="0 0 360 72"
    fill="none"
    preserveAspectRatio="none"
    className="w-full h-[72px] rounded-xl border border-[#EEF2F4]"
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
    {/* Subtle sun rays behind shield */}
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
    {/* Isometric green plot parcel */}
    <polygon points="30,64 130,44 230,64 130,80" fill="#CFE2D3" stroke="#0D331E" strokeOpacity="0.18" />
    <line x1="80" y1="54" x2="180" y2="72" stroke="#FFFFFF" strokeWidth="3" />
    <line x1="180" y1="54" x2="80" y2="72" stroke="#FFFFFF" strokeWidth="3" />
    {/* Civic tower + Home */}
    <rect x="64" y="34" width="24" height="30" rx="2" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.25" />
    <rect x="70" y="40" width="5" height="5" fill="#0D331E" fillOpacity="0.25" />
    <rect x="78" y="40" width="5" height="5" fill="#0D331E" fillOpacity="0.25" />
    <polygon points="106,46 130,28 154,46" fill="#0D331E" />
    <rect x="112" y="46" width="36" height="22" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.25" />
    <rect x="126" y="54" width="8" height="14" fill="#BC831D" />
    {/* Trees */}
    <circle cx="48" cy="54" r="7" fill="#1F5938" />
    <circle cx="172" cy="52" r="8" fill="#1F5938" />
    <circle cx="182" cy="55" r="6" fill="#357A52" />
  </svg>
);

/**
 * Minimal Isometric Bhagalpur Hero Graphic — seamlessly integrates into #FAFAF7
 * in the exact spirit of zameenlo.in's isometric grid map, tailored to Bhagalpur's
 * 8 corridors + River Ganges & Vikramshila Setu.
 */
export const HeroIsometricGraphic: React.FC<{
  onSelectAreaById?: (id: AreaId) => void;
}> = ({ onSelectAreaById }) => {
  const pins: {
    id: AreaId;
    label: string;
    x: number;
    y: number;
    tone: 'green' | 'gold';
    pillW: number;
  }[] = [
    { id: 'barari', label: 'Barari', x: 780, y: 112, tone: 'green', pillW: 66 },
    { id: 'zero-mile', label: 'Zero Mile', x: 855, y: 206, tone: 'gold', pillW: 82 },
    { id: 'sabour', label: 'Sabour', x: 965, y: 266, tone: 'green', pillW: 72 },
    { id: 'tilkamanjhi', label: 'Tilkamanjhi', x: 642, y: 246, tone: 'green', pillW: 96 },
    { id: 'adampur', label: 'Adampur', x: 586, y: 174, tone: 'gold', pillW: 84 },
    { id: 'mundichak', label: 'Mundichak', x: 576, y: 314, tone: 'green', pillW: 92 },
    { id: 'jicho-bypass', label: 'Jicho Bypass', x: 786, y: 328, tone: 'gold', pillW: 102 },
    { id: 'jagdishpur', label: 'Jagdishpur', x: 662, y: 382, tone: 'green', pillW: 94 },
  ];

  return (
    <svg
      viewBox="0 0 1120 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMaxYMid slice"
      className="relative z-[2] w-full h-full select-none"
      aria-label="Minimal isometric map of Bhagalpur corridors with buildings and trees"
    >
      <defs>
        <radialGradient id="heroWarmGlow" cx="72%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#F5E9D3" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#FAFAF7" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FAFAF7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gangaGrad" x1="650" y1="0" x2="1080" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9D2E5" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#85BDD7" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="leftFade" x1="0" y1="0" x2="575" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAFAF7" stopOpacity="1" />
          <stop offset="70%" stopColor="#FAFAF7" stopOpacity="0.93" />
          <stop offset="100%" stopColor="#FAFAF7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bottomFade" x1="0" y1="420" x2="0" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAFAF7" stopOpacity="0" />
          <stop offset="100%" stopColor="#FAFAF7" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Transparent over the softly masked Bhagalpur map image, with warm left/bottom cream fade */}
      <rect width="1120" height="560" fill="url(#heroWarmGlow)" />

      {/* Subtle Distant City Skyline Silhouette (left-center horizon behind trees) */}
      <g opacity="0.2" fill="#4E6F5E">
        <rect x="275" y="346" width="16" height="48" rx="1" />
        <rect x="296" y="324" width="22" height="70" rx="1" />
        <rect x="324" y="348" width="18" height="46" rx="1" />
        <rect x="348" y="332" width="24" height="62" rx="1" />
        <rect x="378" y="352" width="18" height="42" rx="1" />
        <rect x="402" y="336" width="20" height="58" rx="1" />
        <rect x="428" y="356" width="16" height="38" rx="1" />
      </g>

      {/* Isometric Land Grid (right 65% of canvas) */}
      <g>
        <g stroke="#E3DFD1" strokeOpacity="0.75" strokeWidth="1.4">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <line key={`nw-${i}`} x1={320 + i * 78} y1={490} x2={640 + i * 78} y2={40} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`ne-${i}`} x1={300} y1={120 + i * 56} x2={1140} y2={270 + i * 56} />
          ))}
        </g>

        {/* Soft Translucent Isometric Plot Blocks */}
        <polygon points="505,190 595,165 655,212 565,238" fill="#E6EFE7" fillOpacity="0.68" />
        <polygon points="575,244 665,218 728,266 638,294" fill="#DCE9DF" fillOpacity="0.72" />
        <polygon points="650,300 742,272 805,320 712,348" fill="#F2EBDC" fillOpacity="0.72" />
        <polygon points="755,216 845,190 912,238 822,265" fill="#E2EDE5" fillOpacity="0.72" />
        <polygon points="846,272 938,244 1005,292 912,320" fill="#DDEADF" fillOpacity="0.72" />
        <polygon points="440,295 530,268 592,315 502,342" fill="#EAEFE4" fillOpacity="0.68" />
        <polygon points="538,365 630,338 696,386 604,414" fill="#E4EDE4" fillOpacity="0.72" />

        {/* Main Highway Corridors */}
        <path d="M360 398 C520 335, 700 282, 1110 250" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="13" strokeLinecap="round" />
        <path d="M360 398 C520 335, 700 282, 1110 250" stroke="#D2CCB9" strokeWidth="1.3" strokeDasharray="7 6" />
        <path d="M665 460 C725 360, 795 255, 868 110" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="11" strokeLinecap="round" />
        <path d="M445 252 C565 292, 680 342, 855 435" stroke="#FFFFFF" strokeOpacity="0.88" strokeWidth="9" strokeLinecap="round" />

        {/* River Ganges + Vikramshila Setu (upper-right) */}
        <path
          d="M715 -10 C775 78, 865 142, 1135 205 L1135 128 C915 72, 845 32, 795 -10 Z"
          fill="url(#gangaGrad)"
        />
        <path d="M845 78 Q915 95 975 112" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M842 128 L912 36" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <path d="M842 128 L912 36" stroke="#0D331E" strokeOpacity="0.4" strokeWidth="1.2" />
        {[0.25, 0.5, 0.75].map((t, idx) => (
          <circle key={idx} cx={842 + (912 - 842) * t} cy={128 + (36 - 128) * t} r="2.2" fill="#BC831D" />
        ))}

        {/* === RICH 3D ISOMETRIC BUILDINGS === */}
        {/* 1. Zero Mile Twin Commercial Towers */}
        <g transform="translate(788, 134)">
          <polygon points="0,24 20,14 40,24 20,34" fill="#0D331E" />
          <polygon points="0,24 20,34 20,94 0,84" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="40,24 20,34 20,94 40,84" fill="#D4E2DA" stroke="#0D331E" strokeOpacity="0.2" />
          <rect x="5" y="38" width="10" height="4" fill="#BC831D" fillOpacity="0.8" />
          <rect x="5" y="48" width="10" height="4" fill="#0D331E" fillOpacity="0.22" />
          <rect x="5" y="58" width="10" height="4" fill="#0D331E" fillOpacity="0.22" />
          <rect x="5" y="68" width="10" height="4" fill="#0D331E" fillOpacity="0.22" />
          {/* Adjacent Glass Tower */}
          <g transform="translate(46, 18)">
            <polygon points="0,18 16,10 32,18 16,26" fill="#BC831D" />
            <polygon points="0,18 16,26 16,74 0,66" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="32,18 16,26 16,74 32,66" fill="#DCE7E0" stroke="#0D331E" strokeOpacity="0.2" />
            <rect x="4" y="30" width="8" height="3.5" fill="#0D331E" fillOpacity="0.25" />
            <rect x="4" y="39" width="8" height="3.5" fill="#0D331E" fillOpacity="0.25" />
            <rect x="4" y="48" width="8" height="3.5" fill="#0D331E" fillOpacity="0.25" />
          </g>
        </g>

        {/* 2. Tilkamanjhi Civic Hub + Mid-Rise Plaza */}
        <g transform="translate(592, 186)">
          <polygon points="0,18 20,9 40,18 20,27" fill="#BC831D" />
          <polygon points="0,18 20,27 20,66 0,57" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="40,18 20,27 20,66 40,57" fill="#DFEAE3" stroke="#0D331E" strokeOpacity="0.2" />
          <rect x="5" y="31" width="10" height="4" fill="#0D331E" fillOpacity="0.25" />
          <rect x="5" y="41" width="10" height="4" fill="#0D331E" fillOpacity="0.25" />
          {/* Adjacent Building */}
          <g transform="translate(42, 16)">
            <polygon points="0,14 14,7 28,14 14,21" fill="#0D331E" />
            <polygon points="0,14 14,21 14,48 0,41" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="28,14 14,21 14,48 28,41" fill="#E6EFE9" stroke="#0D331E" strokeOpacity="0.2" />
          </g>
        </g>

        {/* 3. Barari Riverfront Apartments */}
        <g transform="translate(724, 96)">
          <polygon points="0,14 16,7 32,14 16,21" fill="#0D331E" />
          <polygon points="0,14 16,21 16,52 0,45" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="32,14 16,21 16,52 32,45" fill="#DCE7E0" stroke="#0D331E" strokeOpacity="0.2" />
          <rect x="4" y="25" width="8" height="3.5" fill="#BC831D" fillOpacity="0.7" />
          <rect x="4" y="33" width="8" height="3.5" fill="#0D331E" fillOpacity="0.22" />
        </g>

        {/* 4. Sabour Institutional Campus Buildings */}
        <g transform="translate(918, 224)">
          <polygon points="0,14 22,5 44,14 22,23" fill="#0D331E" />
          <polygon points="0,14 22,23 22,50 0,41" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="44,14 22,23 22,50 44,41" fill="#DCE7DF" stroke="#0D331E" strokeOpacity="0.2" />
          <rect x="6" y="27" width="10" height="4" fill="#BC831D" fillOpacity="0.65" />
          <g transform="translate(46, 12)">
            <polygon points="0,12 14,6 28,12 14,18" fill="#184C2F" />
            <polygon points="0,12 14,18 14,38 0,32" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="28,12 14,18 14,38 28,32" fill="#E5EFE8" stroke="#0D331E" strokeOpacity="0.2" />
          </g>
        </g>

        {/* 5. Jicho Bypass Gated Villas */}
        <g transform="translate(740, 290)">
          <polygon points="0,14 16,6 32,14 16,22" fill="#0D331E" />
          <polygon points="0,14 16,22 16,42 0,34" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="32,14 16,22 16,42 32,34" fill="#E8EFEA" stroke="#0D331E" strokeOpacity="0.2" />
        </g>
        <g transform="translate(784, 308)">
          <polygon points="0,12 14,5 28,12 14,19" fill="#BC831D" />
          <polygon points="0,12 14,19 14,36 0,29" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="28,12 14,19 14,36 28,29" fill="#E8EFEA" stroke="#0D331E" strokeOpacity="0.2" />
        </g>
        <g transform="translate(830, 326)">
          <polygon points="0,12 13,6 26,12 13,18" fill="#0D331E" />
          <polygon points="0,12 13,18 13,34 0,28" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="26,12 13,18 13,34 26,28" fill="#DCE6E0" stroke="#0D331E" strokeOpacity="0.2" />
        </g>

        {/* 6. Adampur & Mundichak Residential Towers */}
        <g transform="translate(502, 148)">
          <polygon points="0,14 16,7 32,14 16,21" fill="#0D331E" />
          <polygon points="0,14 16,21 16,44 0,37" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="32,14 16,21 16,44 32,37" fill="#E2EAE5" stroke="#0D331E" strokeOpacity="0.2" />
        </g>
        <g transform="translate(524, 294)">
          <polygon points="0,14 15,7 30,14 15,21" fill="#0D331E" />
          <polygon points="0,14 15,21 15,44 0,37" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="30,14 15,21 15,44 30,37" fill="#DCE6DF" stroke="#0D331E" strokeOpacity="0.2" />
        </g>

        {/* 7. Jagdishpur Plotted Homes */}
        <g transform="translate(618, 358)">
          <polygon points="0,12 13,5 26,12 13,19" fill="#BC831D" />
          <polygon points="0,12 13,19 13,34 0,27" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="26,12 13,19 13,34 26,27" fill="#E6EFE8" stroke="#0D331E" strokeOpacity="0.2" />
        </g>

        {/* === LUSH MINIMAL TREES ACROSS CORRIDORS === */}
        {[
          [540, 212, 7.5],
          [556, 224, 6],
          [686, 228, 8],
          [702, 238, 6],
          [748, 256, 7.5],
          [876, 288, 8],
          [894, 296, 6],
          [662, 340, 7.5],
          [568, 360, 7],
          [948, 302, 8.5],
          [966, 308, 6],
          [854, 174, 7.5],
          [704, 152, 7],
          [888, 206, 7],
          [616, 274, 7.5],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <ellipse cx={cx} cy={cy + r} rx={r} ry={r * 0.42} fill="#0D331E" fillOpacity="0.12" />
            <rect x={cx - 1.2} y={cy + 2} width="2.4" height={r * 0.75} fill="#5C4A33" />
            <circle cx={cx} cy={cy} r={r} fill="#215E3C" />
            <circle cx={cx + r * 0.35} cy={cy - r * 0.22} r={r * 0.72} fill="#368056" />
          </g>
        ))}

        {/* Soft Rolling Green Foreground Hill & Detailed Tree Clusters (above Search Bar like zameenlo.in) */}
        <path
          d="M180 434 C335 384, 515 398, 668 438 C815 476, 955 414, 1120 444 L1120 560 L180 560 Z"
          fill="#D4E5D7"
          fillOpacity="0.82"
        />
        {[
          [392, 418, 12],
          [416, 408, 16],
          [444, 416, 13],
          [480, 402, 19],
          [508, 412, 14],
          [556, 418, 15],
          [588, 424, 12],
          [720, 428, 13],
          [750, 422, 16],
          [904, 422, 14],
          [934, 416, 17],
        ].map(([cx, cy, r], idx) => (
          <g key={`fg-tree-${idx}`}>
            <rect x={cx - 1.6} y={cy + 6} width="3.2" height="14" fill="#5D4B34" />
            <circle cx={cx} cy={cy} r={r} fill="#3F7C55" fillOpacity="0.88" />
            <circle cx={cx + r * 0.28} cy={cy - r * 0.25} r={r * 0.7} fill="#5CA072" fillOpacity="0.85" />
          </g>
        ))}
      </g>

      {/* Left & Bottom Seamless Cream Fades into #FAFAF7 */}
      <rect width="575" height="560" fill="url(#leftFade)" />
      <rect y="420" width="1120" height="140" fill="url(#bottomFade)" />

      {/* Interactive Minimal Location Pins for all 8 Bhagalpur Areas */}
      <g>
        {pins.map((pin) => {
          const pinColor = pin.tone === 'gold' ? '#BC831D' : '#0D331E';
          return (
            <g
              key={pin.id}
              transform={`translate(${pin.x}, ${pin.y})`}
              onClick={() => onSelectAreaById?.(pin.id)}
              className={onSelectAreaById ? 'cursor-pointer group' : ''}
            >
              {/* Soft Shadow */}
              <rect
                x="0"
                y="2"
                width={pin.pillW + 24}
                height="28"
                rx="14"
                fill="#0D331E"
                fillOpacity="0.09"
              />
              {/* Pill Badge */}
              <rect
                x="0"
                y="0"
                width={pin.pillW + 24}
                height="27"
                rx="13.5"
                fill="#FFFFFF"
                stroke="#E6ECEF"
                strokeWidth="1.2"
              />
              {/* Pin Circle */}
              <circle cx="13.5" cy="13.5" r="7.5" fill={pinColor} />
              <circle cx="13.5" cy="13.5" r="2.6" fill="#FFFFFF" />
              <text
                x="26"
                y="17.5"
                fill="#0E1B2A"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {pin.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};
