import React from 'react';
import { SkyEnvironment } from './SkyEnvironment';

interface JungleBackgroundProps {
  isNightMode: boolean;
  onToggleNightMode: () => void;
  isRaining: boolean;
  onToggleRain: () => void;
  children?: React.ReactNode;
}

export const JungleBackground: React.FC<JungleBackgroundProps> = ({
  isNightMode,
  onToggleNightMode,
  isRaining,
  onToggleRain,
  children,
}) => {
  const isNight = isNightMode;

  return (
    <SkyEnvironment
      isNightMode={isNightMode}
      onToggleNightMode={onToggleNightMode}
      isRaining={isRaining}
      onToggleRain={onToggleRain}
    >
      {/* Distant Misty Jungle Hills & Canopy Ridge */}
      <svg
        className="absolute bottom-[20%] w-full h-[38%] z-0 pointer-events-none transition-colors duration-1000"
        preserveAspectRatio="none"
        viewBox="0 0 1440 320"
      >
        <path
          d="M 0 320 L 0 180 Q 150 90 320 155 Q 490 60 690 140 Q 900 50 1120 130 Q 1280 70 1440 150 L 1440 320 Z"
          fill={isNight ? '#062C22' : '#4ADE80'}
          opacity={isNight ? 0.92 : 0.65}
        />
        <path
          d="M 0 320 L 0 215 Q 200 135 420 190 Q 650 110 880 185 Q 1140 105 1440 180 L 1440 320 Z"
          fill={isNight ? '#064E3B' : '#22C55E'}
          opacity={isNight ? 0.95 : 0.85}
        />
        {/* Distant tree silhouettes */}
        <g fill={isNight ? '#022C22' : '#16A34A'} opacity="0.65">
          <circle cx="120" cy="175" r="36" />
          <circle cx="160" cy="165" r="28" />
          <circle cx="420" cy="160" r="34" />
          <circle cx="660" cy="150" r="38" />
          <circle cx="910" cy="160" r="32" />
          <circle cx="1180" cy="152" r="40" />
          <circle cx="1320" cy="168" r="30" />
        </g>
      </svg>

      {/* Midground Jungle Floor & Mossy Bank */}
      <svg
        className="absolute bottom-0 w-full h-[30%] z-[2] pointer-events-none transition-colors duration-1000"
        preserveAspectRatio="none"
        viewBox="0 0 1440 240"
      >
        <path
          d="M 0 60 Q 320 20 720 55 Q 1120 90 1440 45 L 1440 240 L 0 240 Z"
          fill={isNight ? '#04382A' : '#16A34A'}
        />
        <path
          d="M 0 110 Q 360 135 720 100 Q 1080 65 1440 110 L 1440 240 L 0 240 Z"
          fill={isNight ? '#032920' : '#15803D'}
        />
        {/* Stepping stones & mossy patches */}
        <ellipse cx="380" cy="175" rx="48" ry="12" fill={isNight ? '#064E3B' : '#22C55E'} opacity="0.55" />
        <ellipse cx="760" cy="195" rx="64" ry="14" fill={isNight ? '#064E3B' : '#22C55E'} opacity="0.5" />
        <ellipse cx="1090" cy="172" rx="42" ry="11" fill={isNight ? '#064E3B' : '#22C55E'} opacity="0.55" />
        {/* Grass tufts */}
        <g fill={isNight ? '#065F46' : '#4ADE80'} opacity="0.7">
          <path d="M 190 190 L 184 170 L 194 185 L 200 164 L 206 186 L 214 172 L 210 190 Z" />
          <path d="M 520 198 L 514 178 L 524 193 L 530 172 L 536 194 L 544 180 L 540 198 Z" />
          <path d="M 920 192 L 914 172 L 924 187 L 930 166 L 936 188 L 944 174 L 940 192 Z" />
          <path d="M 1240 200 L 1234 180 L 1244 195 L 1250 174 L 1256 196 L 1264 182 L 1260 200 Z" />
        </g>
      </svg>

      {/* Subtle Fireflies at Night framing the 3 zones (trees left, bushes mid, waterfall right) */}
      {isNight && (
        <div className="absolute inset-0 pointer-events-none z-[18]">
          {[
            { top: '54%', left: '12%', delay: '0s' },
            { top: '66%', left: '24%', delay: '0.8s' },
            { top: '62%', left: '44%', delay: '1.4s' },
            { top: '58%', left: '54%', delay: '0.4s' },
            { top: '52%', left: '78%', delay: '1.9s' },
            { top: '68%', left: '86%', delay: '1.1s' },
            { top: '40%', left: '88%', delay: '2.1s' },
          ].map((f, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_12px_4px_rgba(253,224,71,0.75)] animate-pulse"
              style={{ top: f.top, left: f.left, animationDelay: f.delay, animationDuration: '2.2s' }}
            />
          ))}
        </div>
      )}

      {/* Jungle Hiding Spots, Trees, Bushes & Peeking Animals */}
      {children}
    </SkyEnvironment>
  );
};
