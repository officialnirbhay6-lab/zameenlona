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
      <g opacity="0.18" fill="#4E6F5E">
        <rect x="275" y="346" width="16" height="48" rx="1" />
        <rect x="296" y="324" width="22" height="70" rx="1" />
        <rect x="324" y="348" width="18" height="46" rx="1" />
        <rect x="348" y="332" width="24" height="62" rx="1" />
        <rect x="378" y="352" width="18" height="42" rx="1" />
        <rect x="402" y="336" width="20" height="58" rx="1" />
        <rect x="428" y="356" width="16" height="38" rx="1" />
      </g>

      {/* === ISOMETRIC GRASS LAWNS, PARKS, PLOTTED LANDS & ROAD NETWORK === */}
      <g>
        {/* Subtle Isometric Parcel Grid */}
        <g stroke="#E0DCD0" strokeOpacity="0.65" strokeWidth="1.2">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <line key={`nw-${i}`} x1={320 + i * 78} y1={490} x2={640 + i * 78} y2={40} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`ne-${i}`} x1={300} y1={120 + i * 56} x2={1140} y2={270 + i * 56} />
          ))}
        </g>

        {/* Lush Isometric Grass Lawns & Landscaped Green Blocks */}
        <polygon points="485,186 602,154 670,208 552,240" fill="#D2E6D6" fillOpacity="0.88" />
        <polygon points="568,242 678,210 744,264 634,296" fill="#C4DFCA" fillOpacity="0.9" />
        <polygon points="650,298 756,266 822,320 716,352" fill="#E9E7D5" fillOpacity="0.82" />
        <polygon points="748,212 856,180 924,234 816,266" fill="#C9E2CE" fillOpacity="0.9" />
        <polygon points="842,268 952,236 1022,290 912,322" fill="#D5E9D8" fillOpacity="0.9" />
        <polygon points="434,294 536,264 602,316 500,346" fill="#D9EAD8" fillOpacity="0.85" />
        <polygon points="536,362 642,330 712,384 606,416" fill="#C7E1CB" fillOpacity="0.9" />
        <polygon points="732,336 868,296 936,350 800,390" fill="#CFE6D3" fillOpacity="0.88" />
        {/* Ganga Riverbank Green Grass Strip */}
        <path
          d="M685 110 C755 148, 865 182, 1120 228 L1120 198 C875 152, 780 105, 725 45 Z"
          fill="#C2DFC8"
          fillOpacity="0.78"
        />

        {/* Minimal Grass Blade Tufts on Lawns */}
        {[
          [532, 206],
          [622, 272],
          [694, 248],
          [774, 232],
          [892, 278],
          [944, 294],
          [616, 386],
          [668, 368],
          [766, 348],
          [838, 356],
          [508, 316],
          [744, 152],
        ].map(([gx, gy], idx) => (
          <g key={`grass-${idx}`} stroke="#3C7F57" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
            <path d={`M${gx} ${gy} Q${gx - 2} ${gy - 6} ${gx - 5} ${gy - 8}`} />
            <path d={`M${gx} ${gy} L${gx} ${gy - 8}`} />
            <path d={`M${gx} ${gy} Q${gx + 2} ${gy - 6} ${gx + 5} ${gy - 8}`} />
          </g>
        ))}

        {/* === DETAILED ISOMETRIC PAVED ROADS & INTERSECTIONS === */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* NH-33 / Sabour Main Highway */}
          <path d="M350 402 C520 338, 705 282, 1115 248" stroke="#DDD8C8" strokeWidth="22" />
          <path d="M350 402 C520 338, 705 282, 1115 248" stroke="#FFFFFF" strokeWidth="17" />
          <path d="M350 402 C520 338, 705 282, 1115 248" stroke="#9AA99E" strokeWidth="1.5" strokeDasharray="8 7" />

          {/* Barari – Zero Mile – Jicho Bypass North-South Arterial */}
          <path d="M652 468 C718 362, 792 252, 872 106" stroke="#DDD8C8" strokeWidth="19" />
          <path d="M652 468 C718 362, 792 252, 872 106" stroke="#FFFFFF" strokeWidth="14.5" />
          <path d="M652 468 C718 362, 792 252, 872 106" stroke="#9AA99E" strokeWidth="1.4" strokeDasharray="7 6" />

          {/* Adampur – Tilkamanjhi – Jicho Bypass – Jagdishpur Link Road */}
          <path d="M442 248 C568 292, 686 344, 864 438" stroke="#DDD8C8" strokeWidth="16" />
          <path d="M442 248 C568 292, 686 344, 864 438" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M442 248 C568 292, 686 344, 864 438" stroke="#9AA99E" strokeWidth="1.2" strokeDasharray="6 6" />

          {/* Mundichak – Tilkamanjhi Cross Street */}
          <path d="M472 346 L678 176" stroke="#DDD8C8" strokeWidth="13" />
          <path d="M472 346 L678 176" stroke="#FFFFFF" strokeWidth="9.5" />
        </g>

        {/* Zero Mile Chowk Roundabout Island */}
        <g transform="translate(794, 272)">
          <ellipse cx="0" cy="0" rx="22" ry="12" fill="#FFFFFF" stroke="#DDD8C8" strokeWidth="2.5" />
          <ellipse cx="0" cy="0" rx="11" ry="6" fill="#2E6F49" />
          <circle cx="0" cy="-1" r="3" fill="#BC831D" />
        </g>

        {/* Tilkamanjhi Chowk Roundabout Island */}
        <g transform="translate(562, 294)">
          <ellipse cx="0" cy="0" rx="16" ry="9" fill="#FFFFFF" stroke="#DDD8C8" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="8" ry="4.5" fill="#0D331E" />
          <circle cx="0" cy="-0.5" r="2.2" fill="#BC831D" />
        </g>

        {/* River Ganges + Vikramshila Setu (upper-right) */}
        <path
          d="M715 -10 C775 78, 865 142, 1135 205 L1135 128 C915 72, 845 32, 795 -10 Z"
          fill="url(#gangaGrad)"
        />
        <path d="M845 78 Q915 95 975 112" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M842 128 L912 36" stroke="#DDD8C8" strokeWidth="9" strokeLinecap="round" />
        <path d="M842 128 L912 36" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M842 128 L912 36" stroke="#0D331E" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
        {[0.25, 0.5, 0.75].map((t, idx) => (
          <circle key={idx} cx={842 + (912 - 842) * t} cy={128 + (36 - 128) * t} r="2.4" fill="#BC831D" />
        ))}

        {/* === ARCHITECTURAL 3D ISOMETRIC BUILDINGS === */}

        {/* 1. Zero Mile Landmark Twin Setback Towers */}
        <g transform="translate(790, 124)">
          <polygon points="0,84 24,96 52,82 28,70" fill="#0D331E" fillOpacity="0.1" />
          <polygon points="0,24 22,13 44,24 22,35" fill="#164A2C" />
          <polygon points="0,24 22,35 22,94 0,83" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.22" />
          <polygon points="44,24 22,35 22,94 44,83" fill="#CFE0D6" stroke="#0D331E" strokeOpacity="0.22" />
          <g transform="translate(7, -11)">
            <polygon points="0,16 15,8 30,16 15,24" fill="#0D331E" />
            <polygon points="0,16 15,24 15,35 0,27" fill="#F8EFE0" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="30,16 15,24 15,35 30,27" fill="#D8B77B" stroke="#0D331E" strokeOpacity="0.2" />
            <line x1="15" y1="8" x2="15" y2="-4" stroke="#BC831D" strokeWidth="1.6" />
          </g>
          {[36, 46, 56, 66, 76].map((wy, idx) => (
            <g key={idx}>
              <polygon points={`4,${wy} 18,${wy + 7} 18,${wy + 11} 4,${wy + 4}`} fill={idx === 0 ? '#BC831D' : '#8DB49E'} fillOpacity="0.72" />
              <polygon points={`26,${wy + 7} 40,${wy} 40,${wy + 4} 26,${wy + 11}`} fill="#6C947D" fillOpacity="0.45" />
            </g>
          ))}
          <polygon points="4,80 18,87 18,92 4,85" fill="#BC831D" />

          <g transform="translate(48, 22)">
            <polygon points="0,18 17,9 34,18 17,27" fill="#BC831D" />
            <polygon points="0,18 17,27 17,74 0,65" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="34,18 17,27 17,74 34,65" fill="#D7E5DC" stroke="#0D331E" strokeOpacity="0.2" />
            {[29, 38, 47, 56].map((wy, idx) => (
              <g key={idx}>
                <polygon points={`3,${wy} 14,${wy + 5.5} 14,${wy + 9} 3,${wy + 3.5}`} fill="#92B8A2" fillOpacity="0.7" />
                <polygon points={`20,${wy + 5.5} 31,${wy} 31,${wy + 3.5} 20,${wy + 9}`} fill="#729B84" fillOpacity="0.45" />
              </g>
            ))}
          </g>
        </g>

        {/* 2. Tilkamanjhi Architectural Civic Plaza & Pitched-Crown Complex */}
        <g transform="translate(592, 176)">
          <polygon points="0,60 24,72 52,58 28,46" fill="#0D331E" fillOpacity="0.09" />
          <polygon points="0,20 22,9 44,20 22,31" fill="#0D331E" />
          <polygon points="0,20 22,31 22,68 0,57" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="44,20 22,31 22,68 44,57" fill="#D9E6DE" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="8,16 22,4 36,16 22,23" fill="#BC831D" />
          {[32, 41].map((wy, idx) => (
            <g key={idx}>
              <polygon points={`4,${wy} 18,${wy + 7} 18,${wy + 11} 4,${wy + 4}`} fill="#8FB6A0" fillOpacity="0.7" />
              <polygon points={`26,${wy + 7} 40,${wy} 40,${wy + 4} 26,${wy + 11}`} fill="#709882" fillOpacity="0.45" />
            </g>
          ))}
          <polygon points="7,54 15,58 15,64 7,60" fill="#BC831D" />
          <g transform="translate(46, 16)">
            <polygon points="0,14 15,6 30,14 15,22" fill="#BC831D" />
            <polygon points="0,14 15,22 15,50 0,42" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="30,14 15,22 15,50 30,42" fill="#E3ECE6" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="3,26 12,30.5 12,34 3,29.5" fill="#92B8A2" fillOpacity="0.7" />
            <polygon points="3,34 12,38.5 12,42 3,37.5" fill="#92B8A2" fillOpacity="0.7" />
          </g>
        </g>

        {/* 3. Barari Riverfront Terraced Residency */}
        <g transform="translate(722, 90)">
          <polygon points="0,15 18,6 36,15 18,24" fill="#0D331E" />
          <polygon points="0,15 18,24 18,56 0,47" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="36,15 18,24 18,56 36,47" fill="#D7E5DD" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="3,25 15,31 15,34 3,28" fill="#BC831D" fillOpacity="0.85" />
          <polygon points="3,34 15,40 15,43 3,37" fill="#8FB6A0" fillOpacity="0.7" />
          <polygon points="21,31 33,25 33,28 21,34" fill="#709882" fillOpacity="0.45" />
        </g>

        {/* 4. Sabour BAU Campus Complex */}
        <g transform="translate(918, 218)">
          <polygon points="0,15 24,4 48,15 24,26" fill="#0D331E" />
          <polygon points="0,15 24,26 24,54 0,43" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="48,15 24,26 24,54 48,43" fill="#D7E5DC" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="14,12 24,0 34,12 24,18" fill="#BC831D" />
          <polygon points="5,27 19,34 19,38 5,31" fill="#8FB6A0" fillOpacity="0.7" />
          <polygon points="29,34 43,27 43,31 29,38" fill="#709882" fillOpacity="0.45" />
          <g transform="translate(50, 12)">
            <polygon points="0,12 14,5 28,12 14,19" fill="#184C2F" />
            <polygon points="0,12 14,19 14,40 0,33" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="28,12 14,19 14,40 28,33" fill="#E2EDE6" stroke="#0D331E" strokeOpacity="0.2" />
          </g>
        </g>

        {/* 5. Jicho Bypass Modern Pitched-Roof Gated Villas */}
        {[
          { x: 740, y: 288, roof: '#0D331E' },
          { x: 786, y: 306, roof: '#BC831D' },
          { x: 832, y: 324, roof: '#0D331E' },
        ].map((v, i) => (
          <g key={`villa-${i}`} transform={`translate(${v.x}, ${v.y})`}>
            <polygon points="0,14 16,3 32,14 16,22" fill={v.roof} />
            <polygon points="2,15 16,22 16,40 2,33" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="30,15 16,22 16,40 30,33" fill="#E3EDE6" stroke="#0D331E" strokeOpacity="0.2" />
            <polygon points="6,24 12,27 12,35 6,32" fill="#BC831D" fillOpacity="0.85" />
            <polygon points="20,24 26,21 26,26 20,29" fill="#8FB6A0" fillOpacity="0.7" />
          </g>
        ))}

        {/* 6. Adampur & Mundichak Multi-Story Urban Homes */}
        <g transform="translate(500, 144)">
          <polygon points="0,15 17,7 34,15 17,23" fill="#0D331E" />
          <polygon points="0,15 17,23 17,48 0,40" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="34,15 17,23 17,48 34,40" fill="#DEE9E2" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="4,24 14,29 14,32.5 4,27.5" fill="#BC831D" fillOpacity="0.75" />
          <polygon points="4,32 14,37 14,40.5 4,35.5" fill="#8FB6A0" fillOpacity="0.7" />
        </g>
        <g transform="translate(518, 286)">
          <polygon points="0,15 16,7 32,15 16,23" fill="#184C2F" />
          <polygon points="0,15 16,23 16,50 0,42" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="32,15 16,23 16,50 32,42" fill="#DCE6DF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="4,24 13,28.5 13,32 4,27.5" fill="#8FB6A0" fillOpacity="0.75" />
          <polygon points="4,32 13,36.5 13,40 4,35.5" fill="#BC831D" fillOpacity="0.75" />
        </g>

        {/* 7. Jagdishpur Plotted Bungalow */}
        <g transform="translate(616, 354)">
          <polygon points="0,13 15,3 30,13 15,21" fill="#BC831D" />
          <polygon points="2,14 15,21 15,37 2,30" fill="#FFFFFF" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="28,14 15,21 15,37 28,30" fill="#E6EFE8" stroke="#0D331E" strokeOpacity="0.2" />
          <polygon points="6,23 11,25.5 11,32 6,29.5" fill="#0D331E" />
        </g>

        {/* === LUSH MINIMAL TREES ACROSS CORRIDORS === */}
        {[
          [538, 210, 7.5],
          [556, 222, 6],
          [684, 226, 8],
          [702, 236, 6],
          [748, 254, 7.5],
          [876, 286, 8],
          [894, 294, 6],
          [664, 338, 7.5],
          [570, 358, 7],
          [948, 300, 8.5],
          [966, 306, 6],
          [854, 174, 7.5],
          [704, 150, 7],
          [888, 204, 7],
          [616, 270, 7.5],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <ellipse cx={cx} cy={cy + r} rx={r} ry={r * 0.42} fill="#0D331E" fillOpacity="0.12" />
            <rect x={cx - 1.2} y={cy + 2} width="2.4" height={r * 0.75} fill="#5C4A33" />
            <circle cx={cx} cy={cy} r={r} fill="#215E3C" />
            <circle cx={cx + r * 0.35} cy={cy - r * 0.22} r={r * 0.72} fill="#368056" />
          </g>
        ))}

        {/* Soft Rolling Green Grass Foreground Hill & Detailed Tree Clusters (above Search Bar) */}
        <path
          d="M170 434 C330 382, 510 394, 670 436 C820 474, 960 412, 1120 442 L1120 560 L170 560 Z"
          fill="#CBE2CF"
          fillOpacity="0.9"
        />
        {[
          [340, 424],
          [462, 422],
          [540, 428],
          [688, 434],
          [828, 444],
          [972, 434],
        ].map(([gx, gy], idx) => (
          <g key={`fg-grass-${idx}`} stroke="#34754F" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
            <path d={`M${gx} ${gy} Q${gx - 2} ${gy - 7} ${gx - 5} ${gy - 9}`} />
            <path d={`M${gx} ${gy} L${gx} ${gy - 9}`} />
            <path d={`M${gx} ${gy} Q${gx + 2} ${gy - 7} ${gx + 5} ${gy - 9}`} />
          </g>
        ))}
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
            <circle cx={cx} cy={cy} r={r} fill="#3A7850" fillOpacity="0.92" />
            <circle cx={cx + r * 0.28} cy={cy - r * 0.25} r={r * 0.7} fill="#599D6F" fillOpacity="0.9" />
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
