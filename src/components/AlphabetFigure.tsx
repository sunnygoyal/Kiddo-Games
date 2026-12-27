import React from 'react';
import { AlphabetData } from '../types';

interface AlphabetFigureProps {
  alphabet: AlphabetData;
  isCelebrating?: boolean;
}

export const AlphabetFigure: React.FC<AlphabetFigureProps> = ({
  alphabet,
  isCelebrating = false,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-end select-none transition-transform duration-300 ${
        isCelebrating ? 'scale-110 -translate-y-2' : ''
      }`}
    >
      {/* Word & Emoji pill badge above the letter */}
      <div className="mb-1.5 flex items-center gap-1.5 px-3 py-1 bg-white/95 rounded-full shadow-md border-2 border-amber-300 text-xs font-bold text-amber-950">
        <span className="text-base">{alphabet.emoji}</span>
        <span className="font-['Fredoka'] tracking-wide">{alphabet.word}</span>
      </div>

      {/* Chunky 3D Alphabet Letter Graphic */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 120 100"
          className="w-28 sm:w-32 h-24 sm:h-26 drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)]"
        >
          <defs>
            {/* 3D Drop-Shadow Filter */}
            <filter id={`shadow-${alphabet.letter}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            {/* Vibrant Gradient for Letter Face */}
            <linearGradient id={`grad-${alphabet.letter}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
              <stop offset="15%" stopColor={alphabet.color} />
              <stop offset="100%" stopColor={alphabet.cartBorderColor} />
            </linearGradient>

            {/* Specular Glint */}
            <linearGradient id={`shine-${alphabet.letter}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* 3D Extruded Depth Layers */}
          <text
            x="60"
            y="76"
            textAnchor="middle"
            fontSize="74"
            fontWeight="900"
            fontFamily="'Fredoka', 'Arial Rounded MT Bold', sans-serif"
            fill="#0F172A"
            opacity="0.35"
          >
            {alphabet.letter}
          </text>
          <text
            x="60"
            y="73"
            textAnchor="middle"
            fontSize="74"
            fontWeight="900"
            fontFamily="'Fredoka', 'Arial Rounded MT Bold', sans-serif"
            fill={alphabet.cartWheelColor}
          >
            {alphabet.letter}
          </text>
          <text
            x="60"
            y="71"
            textAnchor="middle"
            fontSize="74"
            fontWeight="900"
            fontFamily="'Fredoka', 'Arial Rounded MT Bold', sans-serif"
            fill={alphabet.cartBorderColor}
          >
            {alphabet.letter}
          </text>

          {/* Main Vibrant Letter Face with Thick White Outline */}
          <text
            x="60"
            y="68"
            textAnchor="middle"
            fontSize="74"
            fontWeight="900"
            fontFamily="'Fredoka', 'Arial Rounded MT Bold', sans-serif"
            fill={`url(#grad-${alphabet.letter})`}
            stroke="#FFFFFF"
            strokeWidth="5"
            paintOrder="stroke fill"
          >
            {alphabet.letter}
          </text>

          {/* Inner Highlight Reflection */}
          <text
            x="59"
            y="66"
            textAnchor="middle"
            fontSize="72"
            fontWeight="900"
            fontFamily="'Fredoka', 'Arial Rounded MT Bold', sans-serif"
            fill={`url(#shine-${alphabet.letter})`}
            opacity="0.5"
            pointerEvents="none"
          >
            {alphabet.letter}
          </text>

          {/* Cheerful Twinkle Stars */}
          <g transform="translate(18, 16) scale(0.65)" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1">
            <polygon points="10,0 13,7 20,10 13,13 10,20 7,13 0,10 7,7" />
          </g>
          <g transform="translate(92, 42) scale(0.55)" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1">
            <polygon points="10,0 13,7 20,10 13,13 10,20 7,13 0,10 7,7" />
          </g>
        </svg>
      </div>
    </div>
  );
};
