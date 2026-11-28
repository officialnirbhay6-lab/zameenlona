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
