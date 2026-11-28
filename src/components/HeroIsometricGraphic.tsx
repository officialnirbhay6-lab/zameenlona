import React from 'react';
import { AreaId } from '../types/realEstate';

/**
 * Studio-grade static 3D isometric Bhagalpur land-plot hero graphic
 * anchored to public/images/bhagalpur-hero-3d.jpg with precision-locked
 * clickable corridor pins & seamless #FAFAF7 cream edge blending.
 */
export const HeroIsometricGraphic: React.FC<{
  onSelectAreaById?: (id: AreaId) => void;
  mobileCrop?: boolean;
}> = ({ onSelectAreaById, mobileCrop = false }) => {
  const pins: {
    id: AreaId;
    label: string;
    x: number;
    y: number;
    tone: 'green' | 'gold';
    pillW: number;
  }[] = [
    { id: 'barari', label: 'Barari', x: 1068, y: 226, tone: 'green', pillW: 66 },
    { id: 'zero-mile', label: 'Zero Mile', x: 1152, y: 372, tone: 'gold', pillW: 84 },
    { id: 'sabour', label: 'Sabour', x: 1396, y: 372, tone: 'green', pillW: 72 },
    { id: 'adampur', label: 'Adampur', x: 706, y: 248, tone: 'gold', pillW: 84 },
    { id: 'tilkamanjhi', label: 'Tilkamanjhi', x: 710, y: 372, tone: 'green', pillW: 96 },
    { id: 'mundichak', label: 'Mundichak', x: 705, y: 472, tone: 'green', pillW: 92 },
    { id: 'jicho-bypass', label: 'Jicho Bypass', x: 1138, y: 452, tone: 'gold', pillW: 102 },
    { id: 'jagdishpur', label: 'Jagdishpur', x: 962, y: 492, tone: 'green', pillW: 94 },
  ];

  return (
    <svg
      viewBox={mobileCrop ? '600 10 980 700' : '0 0 1600 900'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio={mobileCrop ? 'xMidYMid slice' : 'xMaxYMin slice'}
      className="relative z-[2] w-full h-full select-none"
      aria-label="3D isometric map of Bhagalpur boundary-walled plots and 4-way chowks"
    >
      <defs>
        <linearGradient id="heroLeftBlend" x1="0" y1="0" x2="680" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAFAF7" stopOpacity="1" />
          <stop offset="72%" stopColor="#FAFAF7" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FAFAF7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="heroBottomBlend" x1="0" y1="735" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAFAF7" stopOpacity="0" />
          <stop offset="100%" stopColor="#FAFAF7" stopOpacity="1" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="#FAFAF7" />
      <image
        href="/images/bhagalpur-hero-3d.jpg"
        x="0"
        y="0"
        width="1600"
        height="900"
        preserveAspectRatio="none"
      />

      {!mobileCrop && <rect width="680" height="900" fill="url(#heroLeftBlend)" />}
      {!mobileCrop && <rect y="735" width="1600" height="165" fill="url(#heroBottomBlend)" />}

      {/* Ganga River & Vikramshila Setu Labels */}
      <g className="pointer-events-none select-none">
        {/* Ganga River label angled cleanly inside the blue water */}
        <text
          x="1355"
          y="156"
          transform="rotate(26 1355 156)"
          fill="#FFFFFF"
          fillOpacity="0.96"
          fontSize="17"
          fontWeight="700"
          letterSpacing="0.06em"
          fontFamily="Inter, system-ui, sans-serif"
          style={{ filter: 'drop-shadow(0 1px 2px rgba(13,51,30,0.35))' }}
        >
          Ganga River
        </text>

        {/* Vikramshila Setu label cleanly on the bridge span */}
        <g transform="translate(1134, 62)">
          <rect
            x="0"
            y="2"
            width="142"
            height="27"
            rx="13.5"
            fill="#0D331E"
            fillOpacity="0.14"
          />
          <rect
            x="0"
            y="0"
            width="142"
            height="26"
            rx="13"
            fill="#0D331E"
            fillOpacity="0.92"
            stroke="#D8B77B"
            strokeWidth="1.2"
          />
          <text
            x="71"
            y="17"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            letterSpacing="0.02em"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Vikramshila Setu
          </text>
        </g>

        {/* Naugachhia label on the land across the Ganga & bridge */}
        <g transform="translate(1395, 36)">
          <rect
            x="0"
            y="2"
            width="112"
            height="27"
            rx="13.5"
            fill="#0D331E"
            fillOpacity="0.1"
          />
          <rect
            x="0"
            y="0"
            width="112"
            height="26"
            rx="13"
            fill="#FFFFFF"
            fillOpacity="0.94"
            stroke="#E6ECEF"
            strokeWidth="1.2"
          />
          <circle cx="13.5" cy="13" r="4.5" fill="#0D331E" />
          <text
            x="24"
            y="17"
            fill="#0E1B2A"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Naugachhia
          </text>
        </g>
      </g>

      <g>
        {pins.map((pin) => {
          const pinColor = pin.tone === 'gold' ? '#BC831D' : '#0D331E';
          return (
            <g
              key={pin.id}
              transform={`translate(${pin.x}, ${pin.y})`}
              onClick={() => onSelectAreaById?.(pin.id)}
              className={onSelectAreaById ? 'cursor-pointer' : ''}
            >
              <rect
                x="0"
                y="3"
                width={pin.pillW + 26}
                height="32"
                rx="16"
                fill="#0D331E"
                fillOpacity="0.12"
              />
              <rect
                x="0"
                y="0"
                width={pin.pillW + 26}
                height="31"
                rx="15.5"
                fill="#FFFFFF"
                fillOpacity="0.84"
                stroke="#FFFFFF"
                strokeWidth="1.4"
              />
              <circle cx="15.5" cy="15.5" r="8.5" fill={pinColor} />
              <circle cx="15.5" cy="15.5" r="3" fill="#FFFFFF" />
              <text
                x="30"
                y="20"
                fill="#0E1B2A"
                fontSize="13.5"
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
