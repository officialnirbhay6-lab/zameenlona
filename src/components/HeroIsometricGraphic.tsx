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
    { id: 'barari', label: 'Barari', x: 1225, y: 148, tone: 'green', pillW: 66 },
    { id: 'zero-mile', label: 'Zero Mile', x: 1155, y: 274, tone: 'gold', pillW: 84 },
    { id: 'sabour', label: 'Sabour', x: 1388, y: 392, tone: 'green', pillW: 72 },
    { id: 'adampur', label: 'Adampur', x: 825, y: 180, tone: 'gold', pillW: 84 },
    { id: 'tilkamanjhi', label: 'Tilkamanjhi', x: 668, y: 355, tone: 'green', pillW: 96 },
    { id: 'mundichak', label: 'Mundichak', x: 735, y: 558, tone: 'green', pillW: 92 },
    { id: 'jicho-bypass', label: 'Jicho Bypass', x: 1138, y: 494, tone: 'gold', pillW: 102 },
    { id: 'jagdishpur', label: 'Jagdishpur', x: 962, y: 628, tone: 'green', pillW: 94 },
  ];

  return (
    <svg
      viewBox={mobileCrop ? '610 100 940 620' : '0 0 1600 900'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio={mobileCrop ? 'xMidYMid slice' : 'xMaxYMid slice'}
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
                stroke="#E6ECEF"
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
