import React, { useState } from 'react';
import { AlphabetData } from '../types';
import { AlphabetFigure } from './AlphabetFigure';

interface LowFlatbedCartProps {
  alphabet: AlphabetData;
  isMoving?: boolean;
  isBouncing?: boolean;
  onCartClick?: () => void;
  className?: string;
}

export const LowFlatbedCart: React.FC<LowFlatbedCartProps> = ({
  alphabet,
  isMoving = false,
  isBouncing = false,
  onCartClick,
  className = '',
}) => {
  const [celebrating, setCelebrating] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCelebrating(true);
    if (onCartClick) {
      onCartClick();
    }
    setTimeout(() => {
      setCelebrating(false);
    }, 900);
  };

  return (
    <div
      onClick={handleClick}
      title={`Click Letter ${alphabet.letter} for ${alphabet.word}!`}
      className={`relative w-[220px] h-[160px] select-none cursor-pointer group flex flex-col items-center justify-end ${className}`}
    >
      {/* Inner bounce wrapper leaving 3D track transform undisturbed */}
      <div
        className={`relative w-full h-full flex flex-col items-center justify-end ${
          isBouncing ? 'animate-coupling-bounce origin-bottom' : ''
        }`}
      >
        {/*
          Alphabet Figure sitting directly atop the low flatbed deck.
          Because the flatbed is very low, the letter has massive headroom and visibility!
        */}
        <div className="absolute bottom-[42px] z-20 flex justify-center items-end pointer-events-auto">
          <AlphabetFigure
            alphabet={alphabet}
            isCelebrating={celebrating}
          />
        </div>

        {/*
          Very Low Flatbed Cart SVG:
          ViewBox: 0 0 220 160
          - Chassis: y=118 to 128
          - Flatbed deck: y=104 to 118 (super low profile!)
          - Couplers: y=110 (fits standard engine & carts)
          - Wheels: cy=134, r=18
        */}
        <svg
          viewBox="0 0 220 160"
          className="w-full h-full drop-shadow-lg relative z-10 pointer-events-none"
        >
          {/* Rear Coupler */}
          <rect x="0" y="110" width="16" height="8" rx="3" fill="#334155" />
          <circle cx="8" cy="114" r="3" fill="#0F172A" />

          {/* Front Coupler */}
          <rect x="204" y="110" width="16" height="8" rx="3" fill="#334155" />
          <circle cx="212" cy="114" r="3" fill="#0F172A" />

          {/* Underbody Chassis Beam */}
          <rect x="12" y="118" width="196" height="12" rx="3" fill="#0F172A" />

          {/* Brake reservoir tanks & detail */}
          <rect x="90" y="121" width="40" height="6" rx="3" fill="#334155" />
          <line x1="86" y1="124" x2="134" y2="124" stroke="#64748B" strokeWidth="1.5" />

          {/* Low Flatbed Platform Deck Body (Very low profile: y=104 to 118, height=14) */}
          <rect
            x="14"
            y="104"
            width="192"
            height="14"
            rx="4"
            fill={alphabet.cartColor}
            stroke={alphabet.cartBorderColor}
            strokeWidth="2.5"
          />

          {/* Heavy Wooden Deck Planks pattern */}
          <line x1="14" y1="109" x2="206" y2="109" stroke={alphabet.cartBorderColor} strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="60" y1="104" x2="60" y2="118" stroke={alphabet.cartBorderColor} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="110" y1="104" x2="110" y2="118" stroke={alphabet.cartBorderColor} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="160" y1="104" x2="160" y2="118" stroke={alphabet.cartBorderColor} strokeWidth="1" strokeOpacity="0.4" />

          {/* Industrial Yellow-Black Hazard Caution Stripes on Deck Lip */}
          <g opacity="0.85">
            <rect x="16" y="113" width="188" height="4" fill="#EAB308" />
            <polygon points="30,113 36,113 32,117 26,117" fill="#0F172A" />
            <polygon points="50,113 56,113 52,117 46,117" fill="#0F172A" />
            <polygon points="70,113 76,113 72,117 66,117" fill="#0F172A" />
            <polygon points="90,113 96,113 92,117 86,117" fill="#0F172A" />
            <polygon points="110,113 116,113 112,117 106,117" fill="#0F172A" />
            <polygon points="130,113 136,113 132,117 126,117" fill="#0F172A" />
            <polygon points="150,113 156,113 152,117 146,117" fill="#0F172A" />
            <polygon points="170,113 176,113 172,117 166,117" fill="#0F172A" />
            <polygon points="190,113 196,113 192,117 186,117" fill="#0F172A" />
          </g>

          {/* Heavy Steel Corner Stanchions & Tie-down Rings */}
          <rect x="14" y="101" width="8" height="17" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1" />
          <circle cx="18" cy="104" r="2.5" fill="#E2E8F0" />
          <rect x="198" y="101" width="8" height="17" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1" />
          <circle cx="202" cy="104" r="2.5" fill="#E2E8F0" />

          {/* Letter Label Plaque on Center Front Deck */}
          <rect
            x="76"
            y="105"
            width="68"
            height="11"
            rx="3"
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="1"
          />
          <text
            x="110"
            y="113"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="bold"
            fill="#78350F"
            fontFamily="'Fredoka', sans-serif"
            letterSpacing="0.8"
          >
            {alphabet.letter} · {alphabet.word.toUpperCase()}
          </text>

          {/* Left Wheel (cy=134, r=18) */}
          <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[54px_134px]' : ''}>
            <circle cx="54" cy="134" r="18" fill={alphabet.cartWheelColor} stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="54" cy="134" r="13" fill="#334155" stroke="#1E293B" strokeWidth="1" />
            <line x1="54" y1="116" x2="54" y2="152" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="36" y1="134" x2="72" y2="134" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="41" y1="121" x2="67" y2="147" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="41" y1="147" x2="67" y2="121" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <circle cx="54" cy="134" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
          </g>

          {/* Right Wheel (cy=134, r=18) */}
          <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[166px_134px]' : ''}>
            <circle cx="166" cy="134" r="18" fill={alphabet.cartWheelColor} stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="166" cy="134" r="13" fill="#334155" stroke="#1E293B" strokeWidth="1" />
            <line x1="166" y1="116" x2="166" y2="152" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="148" y1="134" x2="184" y2="134" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="153" y1="121" x2="179" y2="147" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="153" y1="147" x2="179" y2="121" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <circle cx="166" cy="134" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
          </g>
        </svg>
      </div>
    </div>
  );
};
