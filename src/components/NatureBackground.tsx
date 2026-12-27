import React from 'react';
import { SkyEnvironment } from './SkyEnvironment';

interface NatureBackgroundProps {
  trackLengthPercent?: number;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  isRaining?: boolean;
  onToggleRain?: () => void;
}

export const NatureBackground: React.FC<NatureBackgroundProps> = ({
  isNightMode = false,
  onToggleNightMode,
  isRaining = false,
  onToggleRain,
}) => {
  const isNight = isNightMode;

  return (
    <SkyEnvironment
      isNightMode={isNightMode}
      onToggleNightMode={onToggleNightMode}
      isRaining={isRaining}
      onToggleRain={onToggleRain}
    >
      {/* Distant Mountains (Shaded for Day or Moonlight Night) */}
      <svg
        className="absolute bottom-36 sm:bottom-44 w-full h-44 sm:h-56 z-0 pointer-events-none transition-colors duration-1000"
        preserveAspectRatio="none"
        viewBox="0 0 1440 220"
      >
        <path
          d="M 0 220 L 0 110 L 160 50 L 340 130 L 520 40 L 720 140 L 910 30 L 1100 120 L 1280 60 L 1440 100 L 1440 220 Z"
          fill={isNight ? '#0F172A' : '#93C5FD'}
          opacity={isNight ? 0.9 : 0.7}
        />
        {/* Mountain snow caps */}
        <polygon points="160,50 130,76 190,76" fill={isNight ? '#334155' : '#EFF6FF'} opacity="0.9" />
        <polygon points="520,40 485,72 555,72" fill={isNight ? '#334155' : '#EFF6FF'} opacity="0.9" />
        <polygon points="910,30 870,68 950,68" fill={isNight ? '#334155' : '#EFF6FF'} opacity="0.9" />
        <polygon points="1280,60 1250,84 1310,84" fill={isNight ? '#334155' : '#EFF6FF'} opacity="0.9" />
      </svg>

      {/* Midground Rolling Hills */}
      <svg
        className="absolute bottom-20 sm:bottom-28 w-full h-48 sm:h-64 z-1 pointer-events-none transition-colors duration-1000"
        preserveAspectRatio="none"
        viewBox="0 0 1440 260"
      >
        <path
          d="M 0 150 Q 240 60 520 120 Q 820 180 1120 90 Q 1320 30 1440 80 L 1440 260 L 0 260 Z"
          fill={isNight ? '#064E3B' : '#86EFAC'}
        />
        <path
          d="M 0 190 Q 320 110 680 160 Q 1040 210 1440 130 L 1440 260 L 0 260 Z"
          fill={isNight ? '#065F46' : '#4ADE80'}
          opacity={isNight ? 0.9 : 0.85}
        />
        {/* Cartoon Pine Trees along the ridge */}
        <g fill={isNight ? '#022C22' : '#15803D'}>
          <polygon points="180,120 170,145 190,145" />
          <polygon points="180,132 166,160 194,160" />
          <polygon points="460,95 450,118 470,118" />
          <polygon points="460,108 446,132 474,132" />
          <polygon points="760,140 750,165 770,165" />
          <polygon points="760,152 746,180 774,180" />
          <polygon points="1020,110 1010,135 1030,135" />
          <polygon points="1020,122 1006,150 1034,150" />
        </g>
        {/* Fluffy Round Trees */}
        <g fill={isNight ? '#047857' : '#16A34A'}>
          <circle cx="280" cy="100" r="20" />
          <circle cx="620" cy="130" r="18" />
          <circle cx="880" cy="155" r="22" />
          <circle cx="1200" cy="120" r="18" />
          <circle cx="1320" cy="105" r="16" />
        </g>
        <circle cx="275" cy="96" r="3" fill="#EF4444" />
        <circle cx="288" cy="104" r="3" fill="#EF4444" />
        <circle cx="875" cy="150" r="3.5" fill="#EF4444" />
        <circle cx="890" cy="158" r="3.5" fill="#EF4444" />
      </svg>

      {/* Foreground Meadow Hill */}
      <svg
        className="absolute bottom-0 w-full h-52 sm:h-64 z-2 pointer-events-none transition-colors duration-1000"
        preserveAspectRatio="none"
        viewBox="0 0 1440 240"
      >
        <path
          d="M 0 120 Q 360 150 720 110 Q 1080 70 1440 110 L 1440 240 L 0 240 Z"
          fill={isNight ? '#064E3B' : '#22C55E'}
        />
        {/* Wildflower Daisies & Tulips */}
        <g fill={isNight ? '#FDE047' : '#FBBF24'}>
          <circle cx="90" cy="170" r="4" />
          <circle cx="220" cy="185" r="4" />
          <circle cx="410" cy="175" r="4" />
          <circle cx="620" cy="190" r="4" />
          <circle cx="850" cy="180" r="4" />
          <circle cx="1060" cy="175" r="4" />
          <circle cx="1280" cy="185" r="4" />
        </g>
        <g fill="#FFFFFF">
          <circle cx="90" cy="165" r="2.5" />
          <circle cx="95" cy="170" r="2.5" />
          <circle cx="85" cy="170" r="2.5" />
          <circle cx="90" cy="175" r="2.5" />
          <circle cx="410" cy="170" r="2.5" />
          <circle cx="415" cy="175" r="2.5" />
          <circle cx="405" cy="175" r="2.5" />
          <circle cx="410" cy="180" r="2.5" />
          <circle cx="1060" cy="170" r="2.5" />
          <circle cx="1065" cy="175" r="2.5" />
          <circle cx="1055" cy="175" r="2.5" />
          <circle cx="1060" cy="180" r="2.5" />
        </g>
        <g fill="#EF4444">
          <circle cx="220" cy="182" r="3" />
          <circle cx="620" cy="187" r="3" />
          <circle cx="850" cy="177" r="3" />
          <circle cx="1280" cy="182" r="3" />
        </g>
      </svg>
    </SkyEnvironment>
  );
};
