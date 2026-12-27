import React from 'react';
import { AnimalId } from '../types';

interface AnimalFigureProps {
  id: AnimalId;
  isCelebrating?: boolean;
  className?: string;
}

export const AnimalFigure: React.FC<AnimalFigureProps> = ({ id, isCelebrating = false, className = '' }) => {
  return (
    <div
      className={`relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 transition-transform duration-300 filter drop-shadow-lg ${
        isCelebrating ? 'animate-bounce' : 'animate-animal-idle'
      } ${className}`}
    >
      {renderAnimalSvg(id)}
    </div>
  );
};

function renderAnimalSvg(id: AnimalId) {
  switch (id) {
    case 'lion':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Tail */}
          <path d="M 25 80 Q 10 70 12 55 Q 14 50 18 52" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="12" cy="53" r="5" fill="#78350F" />
          {/* Back Body */}
          <rect x="25" y="55" width="55" height="40" rx="16" fill="#F59E0B" />
          {/* Big Majestic Mane */}
          <circle cx="70" cy="48" r="34" fill="#B45309" />
          <circle cx="70" cy="48" r="30" fill="#92400E" />
          {/* Ears */}
          <circle cx="50" cy="26" r="8" fill="#F59E0B" />
          <circle cx="50" cy="26" r="4" fill="#FEF3C7" />
          <circle cx="90" cy="26" r="8" fill="#F59E0B" />
          <circle cx="90" cy="26" r="4" fill="#FEF3C7" />
          {/* Head */}
          <circle cx="70" cy="50" r="23" fill="#FBBF24" />
          {/* Eyes */}
          <circle cx="62" cy="45" r="3.5" fill="#1F2937" />
          <circle cx="63" cy="44" r="1.2" fill="#FFFFFF" />
          <circle cx="78" cy="45" r="3.5" fill="#1F2937" />
          <circle cx="79" cy="44" r="1.2" fill="#FFFFFF" />
          {/* Muzzle */}
          <ellipse cx="70" cy="56" rx="9" ry="6" fill="#FEF3C7" />
          <path d="M 67 52 L 73 52 L 70 56 Z" fill="#78350F" />
          <path d="M 70 56 Q 66 60 64 58 M 70 56 Q 74 60 76 58" stroke="#78350F" strokeWidth="1.5" fill="none" />
          {/* Whiskers */}
          <line x1="56" y1="55" x2="48" y2="54" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="56" y1="58" x2="48" y2="59" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="84" y1="55" x2="92" y2="54" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="84" y1="58" x2="92" y2="59" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          {/* Front Paws */}
          <ellipse cx="60" cy="88" rx="8" ry="6" fill="#F59E0B" />
          <ellipse cx="80" cy="88" rx="8" ry="6" fill="#F59E0B" />
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Tail */}
          <path d="M 22 75 Q 16 85 18 92" stroke="#64748B" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Body */}
          <rect x="22" y="48" width="60" height="45" rx="20" fill="#94A3B8" />
          {/* Left Large Floppy Ear */}
          <ellipse cx="44" cy="45" rx="15" ry="20" fill="#64748B" transform="rotate(-10 44 45)" />
          <ellipse cx="45" cy="45" rx="10" ry="14" fill="#FDA4AF" opacity="0.6" transform="rotate(-10 45 45)" />
          {/* Head */}
          <circle cx="70" cy="48" r="22" fill="#94A3B8" />
          {/* Right Ear */}
          <ellipse cx="88" cy="46" rx="14" ry="18" fill="#64748B" transform="rotate(15 88 46)" />
          <ellipse cx="87" cy="46" rx="9" ry="12" fill="#FDA4AF" opacity="0.6" transform="rotate(15 87 46)" />
          {/* Eyes */}
          <circle cx="64" cy="42" r="3.5" fill="#0F172A" />
          <circle cx="65" cy="41" r="1.2" fill="#FFFFFF" />
          <circle cx="77" cy="42" r="3.5" fill="#0F172A" />
          <circle cx="78" cy="41" r="1.2" fill="#FFFFFF" />
          {/* Curved Happy Trunk */}
          <path
            d="M 70 54 Q 72 70 82 72 Q 94 72 96 60 Q 97 56 93 56"
            stroke="#64748B"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          {/* Tusks */}
          <path d="M 64 57 Q 60 65 65 67" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 78 57 Q 82 65 77 67" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Feet */}
          <ellipse cx="50" cy="88" rx="8" ry="5" fill="#64748B" />
          <ellipse cx="74" cy="88" rx="8" ry="5" fill="#64748B" />
        </svg>
      );

    case 'cow':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Horns */}
          <path d="M 50 25 Q 46 16 42 20" stroke="#FDE68A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M 78 25 Q 82 16 86 20" stroke="#FDE68A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Body */}
          <rect x="25" y="52" width="55" height="40" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          {/* Holstein Black Spots on Body */}
          <path d="M 30 65 Q 40 60 38 75 Q 32 82 27 75 Z" fill="#1E293B" />
          <path d="M 55 54 Q 68 56 64 68 Q 54 70 55 54 Z" fill="#1E293B" />
          {/* Ears */}
          <ellipse cx="44" cy="38" rx="10" ry="5" fill="#1E293B" transform="rotate(-20 44 38)" />
          <ellipse cx="84" cy="38" rx="10" ry="5" fill="#F8FAFC" transform="rotate(20 84 38)" />
          {/* Head */}
          <ellipse cx="64" cy="45" rx="22" ry="20" fill="#F8FAFC" />
          <path d="M 52 30 Q 64 35 60 48 Q 48 45 52 30 Z" fill="#1E293B" />
          {/* Eyes */}
          <circle cx="56" cy="40" r="3.5" fill="#0F172A" />
          <circle cx="57" cy="39" r="1.2" fill="#FFFFFF" />
          <circle cx="72" cy="40" r="3.5" fill="#0F172A" />
          <circle cx="73" cy="39" r="1.2" fill="#FFFFFF" />
          {/* Cute Pink Snout */}
          <ellipse cx="64" cy="56" rx="13" ry="9" fill="#FDA4AF" />
          <circle cx="59" cy="55" r="2.2" fill="#881337" />
          <circle cx="69" cy="55" r="2.2" fill="#881337" />
          {/* Cowbell Ribbon & Golden Bell */}
          <path d="M 48 70 Q 64 78 80 70" stroke="#DC2626" strokeWidth="3" fill="none" />
          <polygon points="61,74 67,74 69,82 59,82" fill="#FBBF24" />
          <circle cx="64" cy="82" r="2" fill="#D97706" />
        </svg>
      );

    case 'sheep':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Fluffy Wool Body (overlapping cloud bubbles) */}
          <g fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1">
            <circle cx="35" cy="65" r="14" />
            <circle cx="48" cy="56" r="16" />
            <circle cx="65" cy="54" r="16" />
            <circle cx="78" cy="64" r="15" />
            <circle cx="65" cy="74" r="15" />
            <circle cx="45" cy="75" r="14" />
          </g>
          {/* Sheep Ears */}
          <ellipse cx="44" cy="46" rx="8" ry="4" fill="#334155" transform="rotate(-30 44 46)" />
          <ellipse cx="80" cy="46" rx="8" ry="4" fill="#334155" transform="rotate(30 80 46)" />
          {/* Face */}
          <ellipse cx="62" cy="50" rx="14" ry="16" fill="#334155" />
          {/* Fluffy Crown on Top of Head */}
          <circle cx="56" cy="35" r="7" fill="#F8FAFC" />
          <circle cx="67" cy="35" r="7" fill="#F8FAFC" />
          <circle cx="62" cy="31" r="6" fill="#F8FAFC" />
          {/* Big Gentle Eyes */}
          <circle cx="56" cy="48" r="3.2" fill="#FFFFFF" />
          <circle cx="56.5" cy="48" r="1.8" fill="#0F172A" />
          <circle cx="68" cy="48" r="3.2" fill="#FFFFFF" />
          <circle cx="68.5" cy="48" r="1.8" fill="#0F172A" />
          {/* Cute Nose and Smile */}
          <path d="M 60 56 Q 62 58 64 56" stroke="#FDA4AF" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Hooves */}
          <rect x="42" y="85" width="8" height="6" rx="3" fill="#1E293B" />
          <rect x="70" y="85" width="8" height="6" rx="3" fill="#1E293B" />
        </svg>
      );

    case 'giraffe':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Long Slender Neck */}
          <path d="M 52 90 L 56 34 L 72 34 L 74 90 Z" fill="#FBBF24" />
          {/* Giraffe Mane along neck */}
          <rect x="71" y="36" width="4" height="48" rx="2" fill="#92400E" />
          {/* Polygonal Patches along neck */}
          <path d="M 57 42 Q 62 40 66 43 Q 65 48 58 47 Z" fill="#B45309" />
          <path d="M 58 54 Q 68 53 67 62 Q 59 63 58 54 Z" fill="#B45309" />
          <path d="M 56 68 Q 69 67 68 76 Q 57 78 56 68 Z" fill="#B45309" />
          {/* Ossicones (Horns with fuzzy tips) */}
          <line x1="58" y1="26" x2="56" y2="16" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <circle cx="55" cy="15" r="3.5" fill="#78350F" />
          <line x1="70" y1="26" x2="72" y2="16" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <circle cx="73" cy="15" r="3.5" fill="#78350F" />
          {/* Ears */}
          <ellipse cx="48" cy="26" rx="7" ry="4" fill="#FBBF24" transform="rotate(-30 48 26)" />
          <ellipse cx="80" cy="26" rx="7" ry="4" fill="#FBBF24" transform="rotate(30 80 26)" />
          {/* Head */}
          <ellipse cx="64" cy="30" rx="14" ry="12" fill="#FBBF24" />
          {/* Large Friendly Eyes */}
          <circle cx="58" cy="27" r="3.2" fill="#0F172A" />
          <circle cx="59" cy="26" r="1.2" fill="#FFFFFF" />
          <circle cx="70" cy="27" r="3.2" fill="#0F172A" />
          <circle cx="71" cy="26" r="1.2" fill="#FFFFFF" />
          {/* Muzzle */}
          <ellipse cx="64" cy="36" rx="8" ry="5" fill="#FDE68A" />
          <circle cx="61" cy="36" r="1.2" fill="#78350F" />
          <circle cx="67" cy="36" r="1.2" fill="#78350F" />
        </svg>
      );

    case 'turtle':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Little Tail */}
          <path d="M 24 75 Q 18 78 22 82" stroke="#15803D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Large Domed Carapace (Shell) */}
          <ellipse cx="58" cy="65" rx="34" ry="24" fill="#15803D" />
          <ellipse cx="58" cy="65" rx="30" ry="20" fill="#16A34A" />
          {/* Hexagonal Scute Patterns */}
          <polygon points="58,52 68,57 68,68 58,73 48,68 48,57" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
          <polygon points="38,58 46,61 46,70 38,72 32,67 32,61" fill="#4ADE80" stroke="#14532D" strokeWidth="1.5" />
          <polygon points="78,58 84,61 84,67 78,72 70,70 70,61" fill="#4ADE80" stroke="#14532D" strokeWidth="1.5" />
          {/* Shell Yellow Rim */}
          <path d="M 27 75 Q 58 84 89 75" stroke="#FBBF24" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Friendly Head sticking out */}
          <ellipse cx="94" cy="62" rx="13" ry="10" fill="#22C55E" />
          {/* Turtle Eye */}
          <circle cx="98" cy="59" r="3.2" fill="#064E3B" />
          <circle cx="99" cy="58" r="1.2" fill="#FFFFFF" />
          {/* Smiling Beak */}
          <path d="M 94 66 Q 102 68 104 63" stroke="#14532D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="44" cy="84" rx="7" ry="5" fill="#16A34A" />
          <ellipse cx="76" cy="84" rx="7" ry="5" fill="#16A34A" />
        </svg>
      );

    case 'deer':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Branching Antlers */}
          <path d="M 54 28 L 48 14 M 48 18 L 42 16 M 49 15 L 47 9" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          <path d="M 72 28 L 78 14 M 78 18 L 84 16 M 77 15 L 79 9" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          {/* Body */}
          <rect x="28" y="55" width="50" height="36" rx="14" fill="#C2410C" />
          {/* White Fawn Spots */}
          <circle cx="38" cy="62" r="2" fill="#FFF7ED" />
          <circle cx="48" cy="64" r="2.2" fill="#FFF7ED" />
          <circle cx="58" cy="62" r="2" fill="#FFF7ED" />
          <circle cx="44" cy="72" r="2" fill="#FFF7ED" />
          <circle cx="54" cy="74" r="2" fill="#FFF7ED" />
          {/* Tail */}
          <path d="M 26 65 Q 20 62 23 70" stroke="#FFF7ED" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Big Deer Ears */}
          <ellipse cx="46" cy="34" rx="9" ry="5" fill="#EA580C" transform="rotate(-30 46 34)" />
          <ellipse cx="46" cy="34" rx="5" ry="3" fill="#FED7AA" transform="rotate(-30 46 34)" />
          <ellipse cx="80" cy="34" rx="9" ry="5" fill="#EA580C" transform="rotate(30 80 34)" />
          <ellipse cx="80" cy="34" rx="5" ry="3" fill="#FED7AA" transform="rotate(30 80 34)" />
          {/* Head */}
          <ellipse cx="63" cy="40" rx="16" ry="14" fill="#EA580C" />
          {/* Big Gentle Eyes */}
          <circle cx="56" cy="37" r="3.5" fill="#431407" />
          <circle cx="57" cy="36" r="1.3" fill="#FFFFFF" />
          <circle cx="70" cy="37" r="3.5" fill="#431407" />
          <circle cx="71" cy="36" r="1.3" fill="#FFFFFF" />
          {/* Fawn Muzzle */}
          <ellipse cx="63" cy="46" rx="9" ry="6" fill="#FFEDD5" />
          <ellipse cx="63" cy="43" rx="3.5" ry="2.2" fill="#431407" />
          <path d="M 63 46 L 63 49" stroke="#431407" strokeWidth="1.5" />
        </svg>
      );

    case 'bear':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Round Fuzzy Ears */}
          <circle cx="46" cy="30" r="10" fill="#713F12" />
          <circle cx="46" cy="30" r="6" fill="#A16207" />
          <circle cx="82" cy="30" r="10" fill="#713F12" />
          <circle cx="82" cy="30" r="6" fill="#A16207" />
          {/* Body */}
          <rect x="26" y="52" width="60" height="42" rx="18" fill="#713F12" />
          {/* Head */}
          <circle cx="64" cy="46" r="23" fill="#854D0E" />
          {/* Eyes */}
          <circle cx="56" cy="42" r="3.5" fill="#1C1917" />
          <circle cx="57" cy="41" r="1.2" fill="#FFFFFF" />
          <circle cx="72" cy="42" r="3.5" fill="#1C1917" />
          <circle cx="73" cy="41" r="1.2" fill="#FFFFFF" />
          {/* Tan Muzzle */}
          <ellipse cx="64" cy="53" rx="13" ry="9" fill="#FEF08A" />
          <ellipse cx="64" cy="49" rx="5" ry="3.5" fill="#1C1917" />
          <path d="M 64 53 Q 60 57 58 55 M 64 53 Q 68 57 70 55" stroke="#451A03" strokeWidth="1.8" fill="none" />
          {/* Round Paws with cute claws */}
          <ellipse cx="50" cy="86" rx="8" ry="6" fill="#713F12" />
          <ellipse cx="76" cy="86" rx="8" ry="6" fill="#713F12" />
        </svg>
      );

    case 'panda':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Round Jet Black Ears */}
          <circle cx="44" cy="28" r="10" fill="#09090B" />
          <circle cx="82" cy="28" r="10" fill="#09090B" />
          {/* Black Arms / Body Back */}
          <rect x="25" y="55" width="60" height="38" rx="16" fill="#09090B" />
          <rect x="36" y="55" width="40" height="38" rx="14" fill="#F8FAFC" />
          {/* White Head */}
          <circle cx="63" cy="46" r="23" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          {/* Iconic Black Eye Patches (Angled) */}
          <ellipse cx="52" cy="44" rx="7.5" ry="9" fill="#09090B" transform="rotate(-18 52 44)" />
          <ellipse cx="74" cy="44" rx="7.5" ry="9" fill="#09090B" transform="rotate(18 74 44)" />
          {/* White Twinkly Eyes */}
          <circle cx="53" cy="43" r="2.8" fill="#FFFFFF" />
          <circle cx="53.5" cy="43" r="1.6" fill="#09090B" />
          <circle cx="73" cy="43" r="2.8" fill="#FFFFFF" />
          <circle cx="73.5" cy="43" r="1.6" fill="#09090B" />
          {/* Nose & Smile */}
          <ellipse cx="63" cy="54" rx="4.5" ry="3" fill="#09090B" />
          <path d="M 63 57 Q 59 61 57 59 M 63 57 Q 67 61 69 59" stroke="#09090B" strokeWidth="1.6" fill="none" />
          {/* Green Bamboo Stalk */}
          <path d="M 85 85 L 94 48" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 91 58 Q 98 54 99 58" stroke="#22C55E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 88 70 Q 96 66 97 70" stroke="#22C55E" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'cat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Tail */}
          <path d="M 22 70 Q 12 55 18 42" stroke="#EA580C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Body */}
          <rect x="28" y="55" width="52" height="38" rx="16" fill="#F97316" />
          {/* Pointed Triangular Ears with Pink Interior */}
          <polygon points="46,36 38,18 56,26" fill="#EA580C" />
          <polygon points="46,33 41,22 52,27" fill="#FDA4AF" />
          <polygon points="78,36 86,18 68,26" fill="#EA580C" />
          <polygon points="78,33 83,22 72,27" fill="#FDA4AF" />
          {/* Head */}
          <circle cx="62" cy="48" r="21" fill="#FB923C" />
          {/* Tabby Stripes on Forehead */}
          <path d="M 62 30 L 62 36 M 57 32 L 59 37 M 67 32 L 65 37" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          {/* Expressive Cat Eyes */}
          <ellipse cx="54" cy="45" rx="4" ry="4.5" fill="#A3E635" />
          <ellipse cx="54" cy="45" rx="1.8" ry="4" fill="#0F172A" />
          <circle cx="55" cy="43" r="1.2" fill="#FFFFFF" />
          <ellipse cx="70" cy="45" rx="4" ry="4.5" fill="#A3E635" />
          <ellipse cx="70" cy="45" rx="1.8" ry="4" fill="#0F172A" />
          <circle cx="71" cy="43" r="1.2" fill="#FFFFFF" />
          {/* Pink Nose */}
          <polygon points="60,52 64,52 62,55" fill="#F43F5E" />
          <path d="M 62 55 Q 58 59 56 57 M 62 55 Q 66 59 68 57" stroke="#9A3412" strokeWidth="1.5" fill="none" />
          {/* Delicate Long Whiskers */}
          <line x1="48" y1="52" x2="36" y2="50" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="48" y1="55" x2="35" y2="56" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="76" y1="52" x2="88" y2="50" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="76" y1="55" x2="89" y2="56" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'dog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Wagging Tail with White Tip */}
          <path d="M 22 72 Q 10 65 14 52" stroke="#D97706" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <circle cx="14" cy="52" r="3" fill="#FEF3C7" />
          {/* Body */}
          <rect x="26" y="54" width="56" height="38" rx="16" fill="#F59E0B" />
          {/* Big Floppy Ears on Sides */}
          <ellipse cx="42" cy="46" rx="9" ry="17" fill="#B45309" transform="rotate(-15 42 46)" />
          <ellipse cx="84" cy="46" rx="9" ry="17" fill="#B45309" transform="rotate(15 84 46)" />
          {/* Head */}
          <circle cx="63" cy="46" r="22" fill="#FBBF24" />
          {/* Dark Eye Patch on one eye */}
          <circle cx="54" cy="42" r="7" fill="#F59E0B" />
          {/* Friendly Eyes */}
          <circle cx="54" cy="42" r="3.5" fill="#0F172A" />
          <circle cx="55" cy="41" r="1.3" fill="#FFFFFF" />
          <circle cx="72" cy="42" r="3.5" fill="#0F172A" />
          <circle cx="73" cy="41" r="1.3" fill="#FFFFFF" />
          {/* Snout with Black Button Nose */}
          <ellipse cx="63" cy="54" rx="11" ry="8" fill="#FEF3C7" />
          <ellipse cx="63" cy="50" rx="4.5" ry="3" fill="#1E293B" />
          {/* Playful Pink Tongue */}
          <path d="M 63 56 Q 63 65 67 65 Q 71 65 67 56" fill="#FB7185" />
          {/* Red Collar with Gold Bell */}
          <path d="M 46 68 Q 63 76 80 68" stroke="#EF4444" strokeWidth="4" fill="none" />
          <circle cx="63" cy="74" r="3" fill="#FBBF24" />
        </svg>
      );

    case 'pig':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Spiral Corkscrew Curly Tail */}
          <path d="M 24 74 Q 15 68 18 60 Q 22 55 18 50" stroke="#F43F5E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Rosy Body */}
          <rect x="26" y="52" width="56" height="40" rx="18" fill="#FDA4AF" />
          {/* Triangular Floppy Ears */}
          <polygon points="46,32 38,16 54,22" fill="#F43F5E" />
          <polygon points="78,32 86,16 70,22" fill="#F43F5E" />
          {/* Head */}
          <circle cx="62" cy="46" r="22" fill="#FDA4AF" />
          {/* Rosy Cheeks */}
          <circle cx="48" cy="49" r="4.5" fill="#FB7185" opacity="0.6" />
          <circle cx="76" cy="49" r="4.5" fill="#FB7185" opacity="0.6" />
          {/* Eyes */}
          <circle cx="53" cy="41" r="3.2" fill="#0F172A" />
          <circle cx="54" cy="40" r="1.2" fill="#FFFFFF" />
          <circle cx="71" cy="41" r="3.2" fill="#0F172A" />
          <circle cx="72" cy="40" r="1.2" fill="#FFFFFF" />
          {/* Iconic Oval Snout with 2 Round Nostrils */}
          <ellipse cx="62" cy="52" rx="12" ry="8" fill="#FB7185" />
          <ellipse cx="58" cy="52" rx="2.5" ry="3.5" fill="#9F1239" />
          <ellipse cx="66" cy="52" rx="2.5" ry="3.5" fill="#9F1239" />
          {/* Little Trotters */}
          <rect x="46" y="86" width="7" height="6" rx="3" fill="#F43F5E" />
          <rect x="72" y="86" width="7" height="6" rx="3" fill="#F43F5E" />
        </svg>
      );

    case 'monkey':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Curled Prehensile Tail */}
          <path d="M 26 76 Q 10 75 14 58 Q 18 45 28 50" stroke="#78350F" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Body */}
          <rect x="28" y="54" width="52" height="38" rx="16" fill="#92400E" />
          {/* Big Round Ears on Sides */}
          <circle cx="38" cy="45" r="10" fill="#92400E" />
          <circle cx="38" cy="45" r="6" fill="#FED7AA" />
          <circle cx="86" cy="45" r="10" fill="#92400E" />
          <circle cx="86" cy="45" r="6" fill="#FED7AA" />
          {/* Brown Head */}
          <circle cx="62" cy="46" r="22" fill="#92400E" />
          {/* Peach Heart-shaped Face Mask */}
          <path d="M 52 38 Q 62 43 72 38 Q 78 52 62 62 Q 46 52 52 38 Z" fill="#FED7AA" />
          {/* Friendly Eyes */}
          <circle cx="56" cy="44" r="3.2" fill="#1C1917" />
          <circle cx="57" cy="43" r="1.2" fill="#FFFFFF" />
          <circle cx="68" cy="44" r="3.2" fill="#1C1917" />
          <circle cx="69" cy="43" r="1.2" fill="#FFFFFF" />
          {/* Nose & Big Smile */}
          <circle cx="60" cy="50" r="1.2" fill="#78350F" />
          <circle cx="64" cy="50" r="1.2" fill="#78350F" />
          <path d="M 56 54 Q 62 60 68 54" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Holding Yellow Banana */}
          <path d="M 76 72 Q 88 70 85 82 Q 78 84 76 72" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        </svg>
      );

    case 'zebra':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Upright Striped Mane */}
          <path d="M 58 22 L 56 36 L 72 36 L 70 22 Z" fill="#09090B" />
          <rect x="58" y="22" width="3" height="14" fill="#FFFFFF" />
          <rect x="66" y="22" width="3" height="14" fill="#FFFFFF" />
          {/* Body */}
          <rect x="26" y="54" width="56" height="38" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          {/* Body Stripes */}
          <path d="M 36 54 L 38 78" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />
          <path d="M 46 54 L 48 82" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 56 54 L 58 84" stroke="#09090B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 68 54 L 70 80" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />
          {/* Ears */}
          <ellipse cx="48" cy="28" rx="7" ry="4" fill="#F8FAFC" stroke="#09090B" strokeWidth="1.5" transform="rotate(-30 48 28)" />
          <ellipse cx="78" cy="28" rx="7" ry="4" fill="#F8FAFC" stroke="#09090B" strokeWidth="1.5" transform="rotate(30 78 28)" />
          {/* Head */}
          <ellipse cx="63" cy="38" rx="16" ry="15" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.8" />
          {/* Face Zebra Stripes */}
          <path d="M 52 30 Q 60 36 54 44" stroke="#09090B" strokeWidth="2.2" fill="none" />
          <path d="M 74 30 Q 66 36 72 44" stroke="#09090B" strokeWidth="2.2" fill="none" />
          {/* Eyes */}
          <circle cx="56" cy="36" r="3.2" fill="#09090B" />
          <circle cx="57" cy="35" r="1.2" fill="#FFFFFF" />
          <circle cx="70" cy="36" r="3.2" fill="#09090B" />
          <circle cx="71" cy="35" r="1.2" fill="#FFFFFF" />
          {/* Dark Muzzle */}
          <ellipse cx="63" cy="46" rx="9" ry="6" fill="#18181B" />
          <circle cx="60" cy="46" r="1.5" fill="#71717A" />
          <circle cx="66" cy="46" r="1.5" fill="#71717A" />
        </svg>
      );

    case 'duck':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Plump Yellow Duck Body */}
          <ellipse cx="54" cy="68" rx="28" ry="20" fill="#FACC15" />
          {/* Tail Feathers Upcurled */}
          <path d="M 26 66 Q 16 62 20 54 Q 28 58 32 64 Z" fill="#EAB308" />
          {/* Wing */}
          <ellipse cx="50" cy="68" rx="15" ry="10" fill="#EAB308" transform="rotate(-10 50 68)" />
          <path d="M 44 68 Q 54 74 62 68" stroke="#CA8A04" strokeWidth="1.5" fill="none" />
          {/* Head */}
          <circle cx="70" cy="46" r="18" fill="#FACC15" />
          {/* Cute Tuft on Head */}
          <path d="M 68 28 Q 72 20 74 27 Q 76 22 78 28 Z" fill="#EAB308" />
          {/* Cheerful Eye */}
          <circle cx="74" cy="42" r="3.5" fill="#0F172A" />
          <circle cx="75" cy="41" r="1.3" fill="#FFFFFF" />
          {/* Big Orange Flat Duck Bill */}
          <path d="M 82 45 Q 102 46 98 54 Q 84 56 82 52 Z" fill="#F97316" />
          <circle cx="87" cy="48" r="1" fill="#C2410C" />
          {/* Orange Webbed Feet */}
          <ellipse cx="46" cy="88" rx="7" ry="3.5" fill="#F97316" />
          <ellipse cx="64" cy="88" rx="7" ry="3.5" fill="#F97316" />
        </svg>
      );

    case 'sea_lion':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Flipper Tail */}
          <path d="M 22 74 Q 10 70 14 62 Q 20 64 26 70" fill="#0F766E" />
          {/* Sleek Seal Body */}
          <path d="M 24 74 Q 40 54 62 48 Q 78 44 84 56 Q 84 76 56 82 Q 36 84 24 74 Z" fill="#14B8A6" />
          {/* External Ear Flaps (Specific to Sea Lion) */}
          <path d="M 72 38 Q 70 34 68 37" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          {/* Head */}
          <circle cx="76" cy="46" r="16" fill="#14B8A6" />
          {/* Eye */}
          <circle cx="78" cy="42" r="3.2" fill="#042F2E" />
          <circle cx="79" cy="41" r="1.2" fill="#FFFFFF" />
          {/* Broad Snout with Long White Whiskers */}
          <ellipse cx="88" cy="50" rx="9" ry="7" fill="#CCFBF1" />
          <ellipse cx="90" cy="47" rx="3" ry="2" fill="#042F2E" />
          {/* Long Whiskers */}
          <line x1="88" y1="52" x2="98" y2="52" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="88" y1="54" x2="97" y2="57" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="84" y1="52" x2="74" y2="52" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          {/* Front Flipper Resting on Edge */}
          <ellipse cx="58" cy="74" rx="14" ry="7" fill="#0D9488" transform="rotate(25 58 74)" />
          {/* Beach Ball beside nose */}
          <circle cx="98" cy="34" r="9" fill="#EF4444" />
          <path d="M 98 25 A 9 9 0 0 1 107 34 L 98 34 Z" fill="#3B82F6" />
          <path d="M 98 34 L 89 34 A 9 9 0 0 1 98 25 Z" fill="#FBBF24" />
          <circle cx="98" cy="34" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'hippopotamus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Hippo Body */}
          <rect x="24" y="52" width="62" height="42" rx="18" fill="#818CF8" />
          {/* Small Hippo Ears */}
          <circle cx="44" cy="30" r="7" fill="#6366F1" />
          <circle cx="44" cy="30" r="4" fill="#FDA4AF" />
          <circle cx="84" cy="30" r="7" fill="#6366F1" />
          <circle cx="84" cy="30" r="4" fill="#FDA4AF" />
          {/* Hippo Head */}
          <circle cx="64" cy="45" r="22" fill="#818CF8" />
          {/* Big Rounded Snout */}
          <ellipse cx="64" cy="58" rx="18" ry="13" fill="#6366F1" />
          {/* Large Nostrils */}
          <ellipse cx="55" cy="54" rx="3.5" ry="4.5" fill="#312E81" />
          <ellipse cx="73" cy="54" rx="3.5" ry="4.5" fill="#312E81" />
          {/* Eyes */}
          <circle cx="54" cy="38" r="3.2" fill="#0F172A" />
          <circle cx="55" cy="37" r="1.2" fill="#FFFFFF" />
          <circle cx="74" cy="38" r="3.2" fill="#0F172A" />
          <circle cx="75" cy="37" r="1.2" fill="#FFFFFF" />
          {/* Small White Tusks peeking out */}
          <polygon points="48,64 52,64 50,70" fill="#FFFFFF" />
          <polygon points="76,64 80,64 78,70" fill="#FFFFFF" />
          {/* Friendly Smile */}
          <path d="M 52 64 Q 64 72 76 64" stroke="#312E81" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="48" cy="88" rx="8" ry="5" fill="#6366F1" />
          <ellipse cx="78" cy="88" rx="8" ry="5" fill="#6366F1" />
        </svg>
      );

    case 'crab':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Large Coral Red Carapace (Body) */}
          <ellipse cx="60" cy="65" rx="28" ry="18" fill="#EF4444" />
          <ellipse cx="60" cy="63" rx="24" ry="14" fill="#F87171" />
          {/* Walking Legs */}
          <path d="M 34 68 Q 20 74 24 86" stroke="#DC2626" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 38 72 Q 26 82 32 90" stroke="#DC2626" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 86 68 Q 100 74 96 86" stroke="#DC2626" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 82 72 Q 94 82 88 90" stroke="#DC2626" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Big Pincers (Claws) Raised Cheerfully */}
          <path d="M 38 60 Q 22 45 20 32" stroke="#DC2626" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 16 32 C 12 18 28 16 26 26 Z" fill="#EF4444" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M 22 34 C 28 20 40 24 32 32 Z" fill="#EF4444" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M 82 60 Q 98 45 100 32" stroke="#DC2626" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 104 32 C 108 18 92 16 94 26 Z" fill="#EF4444" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M 98 34 C 92 20 80 24 88 32 Z" fill="#EF4444" stroke="#DC2626" strokeWidth="1.5" />
          {/* Eye Stalks */}
          <rect x="48" y="44" width="4" height="12" fill="#DC2626" rx="2" />
          <rect x="68" y="44" width="4" height="12" fill="#DC2626" rx="2" />
          <circle cx="50" cy="42" r="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1" />
          <circle cx="51" cy="41" r="2.8" fill="#0F172A" />
          <circle cx="70" cy="42" r="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1" />
          <circle cx="71" cy="41" r="2.8" fill="#0F172A" />
          {/* Friendly Smile */}
          <path d="M 50 68 Q 60 76 70 68" stroke="#991B1B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'rooster':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Flowing Tail Feathers */}
          <path d="M 28 65 Q 12 40 18 28 Q 24 45 32 55" fill="#047857" />
          <path d="M 32 60 Q 18 32 28 22 Q 32 40 38 52" fill="#065F46" />
          {/* Plump Rooster Body */}
          <ellipse cx="54" cy="65" rx="26" ry="20" fill="#EA580C" />
          {/* Wing */}
          <path d="M 44 60 Q 64 64 56 78 Q 42 78 44 60 Z" fill="#C2410C" stroke="#9A3412" strokeWidth="1.2" />
          {/* Head & Neck */}
          <circle cx="74" cy="44" r="16" fill="#F97316" />
          {/* Bright Red Comb on Crown */}
          <path d="M 68 32 Q 70 20 74 24 Q 78 18 82 25 Q 86 20 88 32 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="1" />
          {/* Yellow Beak */}
          <polygon points="86,42 98,46 86,50" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
          {/* Red Wattle below beak */}
          <path d="M 84 50 Q 88 60 82 62 Q 78 56 82 50 Z" fill="#DC2626" />
          {/* Eye */}
          <circle cx="78" cy="40" r="3.2" fill="#0F172A" />
          <circle cx="79" cy="39" r="1.2" fill="#FFFFFF" />
          {/* Yellow Legs */}
          <line x1="48" y1="84" x2="48" y2="92" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="84" x2="62" y2="92" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'horse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Muscular Body & Shoulders */}
          <path d="M 28 88 Q 30 66 44 58 Q 58 54 70 66 Q 74 78 72 88 Z" fill="#8B4513" />
          <path d="M 30 84 Q 38 68 54 62" stroke="#5C2E0B" strokeWidth="2.5" fill="none" opacity="0.6" />

          {/* Flowing Dark Mane down the neck */}
          <path d="M 44 26 Q 34 38 32 54 Q 30 68 34 82 Q 42 66 48 48 Q 50 34 46 26 Z" fill="#2D1505" />
          <path d="M 36 34 Q 28 46 30 58 Q 34 52 40 44 Z" fill="#1C0D03" />
          <path d="M 32 50 Q 24 64 26 76 Q 30 68 36 60 Z" fill="#1C0D03" />

          {/* Arched Muscular Neck */}
          <path d="M 42 88 Q 46 58 56 36 Q 66 26 76 28 L 78 48 Q 66 64 68 88 Z" fill="#9A4D17" />

          {/* Forelock Hair Tuft between ears */}
          <path d="M 64 22 Q 62 30 66 34 Q 68 28 66 22 Z" fill="#2D1505" />

          {/* Equine Ears (Left & Right with inner ear shading) */}
          <path d="M 54 26 Q 52 10 58 12 Q 62 16 60 26 Z" fill="#8B4513" stroke="#5C2E0B" strokeWidth="1" />
          <path d="M 55 24 Q 54 14 58 15 Q 60 18 59 24 Z" fill="#D27D46" />
          <path d="M 66 24 Q 66 8 72 10 Q 75 14 72 25 Z" fill="#8B4513" stroke="#5C2E0B" strokeWidth="1" />
          <path d="M 67 22 Q 67 12 71 13 Q 73 16 71 23 Z" fill="#D27D46" />

          {/* Realistic Sculpted Equine Head (Cheek & Jawline) */}
          <path
            d="M 58 32 Q 72 26 82 28 Q 88 32 86 42 Q 84 50 94 56 Q 98 60 94 66 Q 86 70 80 64 Q 72 64 64 56 Q 58 46 58 32 Z"
            fill="#9A4D17"
            stroke="#5C2E0B"
            strokeWidth="1.2"
          />

          {/* Masseter Curved Jawline Muscle Shadow */}
          <ellipse cx="70" cy="46" rx="9" ry="8" fill="#8B4513" opacity="0.7" />

          {/* White Star and Blaze Stripe down forehead & nose */}
          <polygon points="70,30 73,34 71,37 68,36 67,32" fill="#FFFDF7" />
          <path d="M 72 37 Q 76 44 80 50 Q 86 54 84 58 Q 80 57 76 52 Q 71 44 72 37 Z" fill="#FFFDF7" />

          {/* Soft Dark Muzzle & Lips */}
          <path d="M 86 54 Q 96 56 94 65 Q 86 68 82 62 Z" fill="#3B1F0A" />
          {/* Flared Dark Nostril */}
          <ellipse cx="89" cy="59" rx="2.2" ry="3.2" fill="#1C0D03" transform="rotate(-15 89 59)" />
          {/* Mouth Lip Line */}
          <path d="M 84 64 Q 89 65 92 63" stroke="#1C0D03" strokeWidth="1.2" fill="none" />

          {/* Expressive Horse Eye */}
          <ellipse cx="68" cy="38" rx="4.5" ry="3.5" fill="#1C0D03" />
          <circle cx="68" cy="38" r="2.2" fill="#5C2E0B" />
          <circle cx="68.5" cy="37.5" r="1.4" fill="#0A0502" />
          <circle cx="69.2" cy="36.8" r="0.9" fill="#FFFFFF" />
          {/* Brow shadow */}
          <path d="M 64 34 Q 69 33 74 36" stroke="#451A03" strokeWidth="1.4" fill="none" />

          {/* Hooves with Dark Horn resting firmly on cart rim */}
          <path d="M 44 80 L 44 88 L 56 88 L 54 80 Z" fill="#9A4D17" />
          <rect x="43" y="85" width="14" height="4" rx="1.5" fill="#1F1F1F" />
          <path d="M 64 80 L 64 88 L 76 88 L 74 80 Z" fill="#9A4D17" />
          <rect x="63" y="85" width="14" height="4" rx="1.5" fill="#1F1F1F" />
        </svg>
      );

    case 'snake':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Base Lower Coils Resting on Cart Rim (y=88) */}
          <path
            d="M 22 86 Q 16 80 18 72 Q 24 64 38 64 Q 52 64 60 70 Q 74 66 86 68 Q 98 72 96 82 Q 94 88 84 88 L 26 88 Z"
            fill="#059669"
            stroke="#047857"
            strokeWidth="1.2"
          />

          {/* Pale Butter-Yellow Segmented Underbelly on Base Coil */}
          <path d="M 28 88 Q 36 78 50 78 Q 66 78 72 88 Z" fill="#FEF08A" />
          <line x1="34" y1="83" x2="38" y2="87" stroke="#CA8A04" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="42" y1="80" x2="44" y2="86" stroke="#CA8A04" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="50" y1="79" x2="51" y2="87" stroke="#CA8A04" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="58" y1="80" x2="57" y2="86" stroke="#CA8A04" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="65" y1="83" x2="63" y2="87" stroke="#CA8A04" strokeWidth="1.2" strokeLinecap="round" />

          {/* Upper Body Coil & Upright S-Curved Neck */}
          <path
            d="M 36 74 Q 40 58 54 52 Q 68 46 72 36 L 84 38 Q 82 56 68 64 Q 56 70 52 82 Z"
            fill="#10B981"
            stroke="#047857"
            strokeWidth="1.2"
          />
          {/* Underbelly along Raised Neck */}
          <path d="M 52 52 Q 62 46 68 36 L 74 38 Q 70 50 58 60 Z" fill="#FEF08A" />

          {/* Vibrant Diamond Saddle Patterns along Back */}
          <polygon points="40,64 45,58 50,64 45,70" fill="#FBBF24" stroke="#D97706" strokeWidth="0.8" />
          <polygon points="52,56 57,50 62,56 57,62" fill="#FBBF24" stroke="#D97706" strokeWidth="0.8" />
          <polygon points="76,74 82,70 88,74 82,78" fill="#FBBF24" stroke="#D97706" strokeWidth="0.8" />

          {/* Curled Tail Tip at Front */}
          <path d="M 86 86 Q 96 84 94 76 Q 90 72 86 76 Q 82 82 86 86 Z" fill="#10B981" />
          <circle cx="93" cy="76" r="2.5" fill="#F59E0B" />
          <circle cx="95" cy="74" r="1.8" fill="#FDE68A" />

          {/* Sculpted Raised Snake Head */}
          <path
            d="M 68 34 Q 74 22 88 24 Q 98 26 100 34 Q 100 42 92 44 Q 78 46 68 34 Z"
            fill="#10B981"
            stroke="#047857"
            strokeWidth="1.2"
          />
          {/* Pale Lower Chin */}
          <ellipse cx="86" cy="40" rx="10" ry="3.5" fill="#D1FAE5" />

          {/* Iconic Playful Flicking Forked Red Tongue */}
          <path
            d="M 98 38 L 108 38 M 108 38 L 114 34 M 108 38 L 114 42"
            stroke="#EF4444"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Nostril Pit */}
          <circle cx="96" cy="32" r="1.2" fill="#047857" />

          {/* Big Expressive Friendly Snake Eye */}
          <circle cx="84" cy="30" r="5" fill="#FBBF24" stroke="#047857" strokeWidth="1.2" />
          <circle cx="84" cy="30" r="3.2" fill="#0F172A" />
          <circle cx="85.5" cy="28.5" r="1.4" fill="#FFFFFF" />
          <circle cx="82.5" cy="31.5" r="0.8" fill="#FFFFFF" opacity="0.7" />

          {/* Friendly Smile Line */}
          <path d="M 82 40 Q 90 42 98 38" stroke="#047857" strokeWidth="1.5" fill="none" strokeLinecap="round" />

          {/* Scale Highlight Sheen */}
          <path d="M 74 26 Q 82 25 88 27" stroke="#A7F3D0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'dinosaur':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Muscular Tail & Theropod Body */}
          <path d="M 24 84 Q 10 74 12 58 Q 20 62 30 70 Z" fill="#2E5624" />
          <path d="M 26 88 Q 30 60 48 52 Q 68 48 74 66 Q 74 80 72 88 Z" fill="#3D7230" />

          {/* Pale Cream Underbelly Countershading */}
          <path d="M 44 88 Q 46 64 58 58 Q 66 60 68 76 Q 66 84 62 88 Z" fill="#E2DCB8" opacity="0.9" />

          {/* Reptilian Dorsal Scutes / Spines along Neck & Back */}
          <polygon points="46,36 38,28 50,32" fill="#78350F" />
          <polygon points="40,46 32,38 44,42" fill="#78350F" />
          <polygon points="34,56 26,48 38,52" fill="#78350F" />
          <polygon points="28,66 20,58 32,62" fill="#78350F" />

          {/* Powerful Muscular S-curved Neck */}
          <path d="M 46 76 Q 48 44 58 32 L 72 32 Q 70 52 70 76 Z" fill="#3D7230" />

          {/* Inside Dark Mouth Cavity with Pink Tongue */}
          <path d="M 72 44 Q 84 42 94 44 Q 90 56 74 54 Z" fill="#450A0A" />
          <ellipse cx="80" cy="50" rx="7" ry="3.5" fill="#E11D48" />

          {/* Upper Jaw & Robust Theropod Skull */}
          <path
            d="M 56 36 Q 68 24 86 26 Q 98 28 100 38 Q 100 45 88 46 L 70 45 Q 60 44 56 36 Z"
            fill="#4E8C3D"
            stroke="#2E5624"
            strokeWidth="1.2"
          />
          {/* Distinct Nasal Ridge & Hornlet */}
          <path d="M 88 28 Q 94 30 96 34" stroke="#2E5624" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Nostril */}
          <ellipse cx="94" cy="34" rx="2" ry="1.5" fill="#1A3314" />

          {/* Heavy Supraorbital Eye Brow Ridge */}
          <path d="M 68 28 Q 78 28 80 34" stroke="#2E5624" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Piercing Amber Reptilian Eye */}
          <circle cx="74" cy="34" r="4.2" fill="#FBBF24" stroke="#1A3314" strokeWidth="1" />
          <ellipse cx="74.2" cy="34" rx="1.4" ry="3.6" fill="#0A0502" />
          <circle cx="75" cy="32.8" r="0.9" fill="#FFFFFF" />

          {/* Ivory Sharp Conical Teeth (Upper Jaw) */}
          <polygon points="74,44 76,44 75,48" fill="#FFFBEB" />
          <polygon points="78,44 81,44 79.5,50" fill="#FFFBEB" />
          <polygon points="83,44 86,44 84.5,51" fill="#FFFBEB" />
          <polygon points="88,44 91,44 89.5,49" fill="#FFFBEB" />
          <polygon points="93,42 96,42 94.5,47" fill="#FFFBEB" />

          {/* Lower Jaw (Mandible) */}
          <path
            d="M 66 52 Q 82 52 94 48 Q 96 54 90 58 Q 80 62 66 58 Z"
            fill="#3D7230"
            stroke="#2E5624"
            strokeWidth="1.2"
          />
          {/* Lower Teeth */}
          <polygon points="76,52 78,52 77,48" fill="#FFFBEB" />
          <polygon points="82,52 84,52 83,47" fill="#FFFBEB" />
          <polygon points="87,51 89,51 88,46" fill="#FFFBEB" />

          {/* Iconic Tiny T-Rex Arms with Two Sharp Claws */}
          <path d="M 66 66 Q 74 68 76 72" stroke="#2E5624" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 76 72 L 80 71 M 76 72 L 79 75" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

          {/* Scaly Dinosaur Texture Details */}
          <circle cx="62" cy="38" r="1.5" fill="#2E5624" opacity="0.6" />
          <circle cx="60" cy="48" r="1.8" fill="#2E5624" opacity="0.6" />
          <circle cx="64" cy="56" r="1.5" fill="#2E5624" opacity="0.6" />

          {/* Muscular Theropod Feet with Sharp Talons on Cart Rim */}
          <path d="M 44 80 L 44 88 L 56 88 L 54 80 Z" fill="#3D7230" />
          <polygon points="42,88 45,84 46,88" fill="#FFFBEB" />
          <polygon points="48,88 51,83 52,88" fill="#FFFBEB" />
          <polygon points="54,88 57,84 58,88" fill="#FFFBEB" />

          <path d="M 66 80 L 66 88 L 78 88 L 76 80 Z" fill="#3D7230" />
          <polygon points="64,88 67,84 68,88" fill="#FFFBEB" />
          <polygon points="70,88 73,83 74,88" fill="#FFFBEB" />
          <polygon points="76,88 79,84 80,88" fill="#FFFBEB" />
        </svg>
      );

    case 'whale':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Water Spout Splashing from Blowhole */}
          <path d="M 64 30 Q 64 12 56 14 Q 64 22 64 30" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 65 30 Q 66 10 74 12 Q 66 22 65 30" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="56" cy="14" r="2" fill="#BAE6FD" />
          <circle cx="74" cy="12" r="2" fill="#BAE6FD" />
          {/* Tail Fluke */}
          <path d="M 22 68 Q 12 56 16 48 Q 24 58 26 64" fill="#1E40AF" />
          {/* Massive Curved Whale Body */}
          <path d="M 22 68 Q 44 40 76 38 Q 104 42 102 68 Q 100 84 68 84 Q 38 84 22 68 Z" fill="#2563EB" />
          {/* White Pleated Belly Grooves */}
          <path d="M 52 74 Q 74 84 96 70" stroke="#DBEAFE" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 58 78 Q 76 86 92 76" stroke="#93C5FD" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Flipper resting on rim */}
          <ellipse cx="64" cy="72" rx="14" ry="6" fill="#1D4ED8" transform="rotate(15 64 72)" />
          {/* Friendly Whale Eye & Smile */}
          <circle cx="88" cy="54" r="3.2" fill="#0F172A" />
          <circle cx="89" cy="53" r="1.2" fill="#FFFFFF" />
          <path d="M 86 64 Q 94 66 98 60" stroke="#1E3A8A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'rhinoceros':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Heavy Armored Body with Muscular Shoulder & Flank (y=88) */}
          <path
            d="M 24 88 Q 24 54 44 46 Q 58 44 64 52 Q 72 44 78 50 Q 74 74 72 88 Z"
            fill="#64748B"
            stroke="#334155"
            strokeWidth="1.2"
          />

          {/* Pronounced Neck Hump (Nuchal Hump) behind ears */}
          <path d="M 44 46 Q 52 40 60 46" stroke="#475569" strokeWidth="2.5" fill="none" />

          {/* Deep Armor Fold Skin Creases (Indian / White Rhino Shields) */}
          <path d="M 46 48 Q 48 68 44 88" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 64 52 Q 66 70 64 88" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Dermal Rivet Tubercles (Bumpy armor studs on shoulder and rump) */}
          <circle cx="32" cy="56" r="1.5" fill="#475569" />
          <circle cx="36" cy="62" r="1.5" fill="#475569" />
          <circle cx="32" cy="68" r="1.5" fill="#475569" />
          <circle cx="38" cy="74" r="1.5" fill="#475569" />
          <circle cx="54" cy="60" r="1.5" fill="#475569" />
          <circle cx="56" cy="68" r="1.5" fill="#475569" />

          {/* Short Tufted Tail */}
          <path d="M 25 70 Q 18 72 20 78" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="20" cy="79" r="2.5" fill="#1E293B" />

          {/* Heavy Sculpted Rhinoceros Head & Broad Snout */}
          <path
            d="M 58 46 Q 66 38 78 40 Q 86 44 94 56 Q 96 66 88 68 Q 78 70 68 62 Z"
            fill="#64748B"
            stroke="#334155"
            strokeWidth="1.2"
          />

          {/* Prehensile Hooked Upper Lip & Broad Chin */}
          <path d="M 88 68 Q 94 66 96 62" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Flared Dark Rhino Nostril */}
          <ellipse cx="91" cy="60" rx="3.5" ry="2.2" fill="#1E293B" transform="rotate(-15 91 60)" />

          {/* Iconic Giant Curved Front Nasal Horn (The Rhino Hallmark!) */}
          <path
            d="M 88 54 Q 96 20 106 18 Q 100 42 94 58 Z"
            fill="#FEF3C7"
            stroke="#78716C"
            strokeWidth="1.5"
          />
          {/* Horn Ring Growth Ridges */}
          <path d="M 91 48 Q 96 46 99 50" stroke="#D6D3D1" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M 94 38 Q 99 36 102 40" stroke="#D6D3D1" strokeWidth="1.2" fill="none" strokeLinecap="round" />

          {/* Distinct Secondary Horn behind front horn */}
          <path
            d="M 78 48 Q 84 30 90 32 Q 87 42 82 52 Z"
            fill="#E7E5E4"
            stroke="#78716C"
            strokeWidth="1.2"
          />

          {/* Tubular Funnel-Shaped Rhino Ears with Hair Fringe */}
          {/* Left Ear */}
          <path d="M 60 42 Q 56 26 62 26 Q 68 28 66 42 Z" fill="#475569" stroke="#334155" strokeWidth="1" />
          <path d="M 60 38 Q 59 30 63 30 Q 66 31 64 38 Z" fill="#FDA4AF" opacity="0.7" />
          <path d="M 61 25 L 62 22 M 63 25 L 65 23" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          {/* Right Ear */}
          <path d="M 70 42 Q 68 26 74 26 Q 80 28 76 42 Z" fill="#475569" stroke="#334155" strokeWidth="1" />
          <path d="M 71 38 Q 70 30 74 30 Q 77 31 74 38 Z" fill="#FDA4AF" opacity="0.7" />
          <path d="M 73 25 L 74 22 M 75 25 L 77 23" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />

          {/* Expressive Rhino Eye nestled under Brow Fold */}
          <path d="M 68 46 Q 74 44 78 48" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="73" cy="50" r="3.6" fill="#0F172A" />
          <circle cx="74" cy="49" r="1.3" fill="#FFFFFF" />

          {/* Heavy Pillar Columnar Legs with 3 Distinct Ivory Toenails (y=88) */}
          {/* Left Leg */}
          <rect x="36" y="78" width="16" height="10" rx="3" fill="#475569" />
          <circle cx="39" cy="87" r="2.2" fill="#FEF3C7" stroke="#78716C" strokeWidth="0.8" />
          <circle cx="44" cy="87" r="2.5" fill="#FEF3C7" stroke="#78716C" strokeWidth="0.8" />
          <circle cx="49" cy="87" r="2.2" fill="#FEF3C7" stroke="#78716C" strokeWidth="0.8" />

          {/* Right Leg */}
          <rect x="62" y="78" width="16" height="10" rx="3" fill="#475569" />
          <circle cx="65" cy="87" r="2.2" fill="#FEF3C7" stroke="#78716C" strokeWidth="0.8" />
          <circle cx="70" cy="87" r="2.5" fill="#FEF3C7" stroke="#78716C" strokeWidth="0.8" />
          <circle cx="75" cy="87" r="2.2" fill="#FEF3C7" stroke="#78716C" strokeWidth="0.8" />
        </svg>
      );

    case 'kangaroo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Body */}
          <rect x="26" y="54" width="54" height="38" rx="16" fill="#D97706" />
          {/* Tall Upright Kangaroo Ears */}
          <ellipse cx="58" cy="24" rx="5" ry="14" fill="#D97706" stroke="#92400E" strokeWidth="1" transform="rotate(-15 58 24)" />
          <ellipse cx="58" cy="24" rx="2.5" ry="9" fill="#FEF3C7" transform="rotate(-15 58 24)" />
          <ellipse cx="74" cy="24" rx="5" ry="14" fill="#D97706" stroke="#92400E" strokeWidth="1" transform="rotate(15 74 24)" />
          <ellipse cx="74" cy="24" rx="2.5" ry="9" fill="#FEF3C7" transform="rotate(15 74 24)" />
          {/* Head & Snout */}
          <circle cx="66" cy="42" r="16" fill="#D97706" />
          <ellipse cx="72" cy="46" rx="8" ry="5" fill="#FEF3C7" />
          <circle cx="76" cy="45" r="2" fill="#451A03" />
          {/* Eye */}
          <circle cx="64" cy="38" r="3.2" fill="#0F172A" />
          <circle cx="65" cy="37" r="1.2" fill="#FFFFFF" />
          {/* Pouch with Baby Joey peeking out */}
          <path d="M 44 68 Q 62 82 80 68" stroke="#92400E" strokeWidth="2.5" fill="#B45309" />
          {/* Baby Joey Head */}
          <circle cx="62" cy="66" r="8" fill="#F59E0B" />
          <ellipse cx="58" cy="58" rx="2" ry="4" fill="#F59E0B" />
          <ellipse cx="66" cy="58" rx="2" ry="4" fill="#F59E0B" />
          <circle cx="60" cy="65" r="1.2" fill="#0F172A" />
          <circle cx="64" cy="65" r="1.2" fill="#0F172A" />
          {/* Front Paws */}
          <ellipse cx="46" cy="88" rx="7" ry="4" fill="#92400E" />
          <ellipse cx="76" cy="88" rx="7" ry="4" fill="#92400E" />
        </svg>
      );

    case 'owl':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Owl Body */}
          <ellipse cx="60" cy="64" rx="26" ry="24" fill="#78350F" />
          {/* Spotted Chest Feathers */}
          <ellipse cx="60" cy="68" rx="16" ry="16" fill="#FEF3C7" />
          <path d="M 54 62 L 56 65 M 64 62 L 66 65 M 58 72 L 60 75" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          {/* Tufted Ear Horns */}
          <polygon points="40,32 32,16 48,24" fill="#78350F" />
          <polygon points="80,32 88,16 72,24" fill="#78350F" />
          {/* Giant Round Eyes */}
          <circle cx="48" cy="44" r="11" fill="#FDE047" stroke="#451A03" strokeWidth="1.5" />
          <circle cx="48" cy="44" r="6" fill="#0F172A" />
          <circle cx="50" cy="42" r="2.2" fill="#FFFFFF" />
          <circle cx="72" cy="44" r="11" fill="#FDE047" stroke="#451A03" strokeWidth="1.5" />
          <circle cx="72" cy="44" r="6" fill="#0F172A" />
          <circle cx="74" cy="42" r="2.2" fill="#FFFFFF" />
          {/* Small Hooked Beak */}
          <polygon points="57,48 63,48 60,56" fill="#F59E0B" />
          {/* Wings */}
          <ellipse cx="36" cy="66" rx="6" ry="14" fill="#451A03" />
          <ellipse cx="84" cy="66" rx="6" ry="14" fill="#451A03" />
          {/* Little Talons */}
          <ellipse cx="50" cy="88" rx="6" ry="4" fill="#F59E0B" />
          <ellipse cx="70" cy="88" rx="6" ry="4" fill="#F59E0B" />
        </svg>
      );

    case 'penguin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Tuxedo Black Body */}
          <ellipse cx="60" cy="62" rx="24" ry="26" fill="#09090B" />
          {/* White Belly */}
          <ellipse cx="60" cy="66" rx="16" ry="20" fill="#F8FAFC" />
          {/* Yellow-Orange Neck Accent Patches */}
          <ellipse cx="48" cy="46" rx="5" ry="8" fill="#FBBF24" opacity="0.9" />
          <ellipse cx="72" cy="46" rx="5" ry="8" fill="#FBBF24" opacity="0.9" />
          {/* Head */}
          <circle cx="60" cy="40" r="16" fill="#09090B" />
          {/* Cute Eyes */}
          <circle cx="54" cy="38" r="3" fill="#FFFFFF" />
          <circle cx="54" cy="38" r="1.6" fill="#09090B" />
          <circle cx="66" cy="38" r="3" fill="#FFFFFF" />
          <circle cx="66" cy="38" r="1.6" fill="#09090B" />
          {/* Orange Beak */}
          <polygon points="56,42 64,42 60,49" fill="#F97316" />
          {/* Flipper Wings */}
          <ellipse cx="36" cy="64" rx="5" ry="14" fill="#09090B" transform="rotate(-15 36 64)" />
          <ellipse cx="84" cy="64" rx="5" ry="14" fill="#09090B" transform="rotate(15 84 64)" />
          {/* Webbed Orange Feet */}
          <ellipse cx="50" cy="88" rx="7" ry="4" fill="#F97316" />
          <ellipse cx="70" cy="88" rx="7" ry="4" fill="#F97316" />
        </svg>
      );

    case 'flamingo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Body */}
          <ellipse cx="52" cy="66" rx="22" ry="16" fill="#F43F5E" />
          {/* Wing Feathers */}
          <path d="M 42 62 Q 62 66 56 76 Q 44 76 42 62 Z" fill="#E11D48" />
          {/* Long Graceful S-Curved Neck */}
          <path d="M 64 68 Q 78 50 72 36 Q 68 24 78 26" stroke="#F43F5E" strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* Head */}
          <circle cx="80" cy="28" r="10" fill="#F43F5E" />
          {/* Iconic Curved Beak with Black Tip */}
          <path d="M 84 28 Q 98 30 96 42 L 90 38 Q 88 32 84 32 Z" fill="#FDA4AF" />
          <path d="M 92 34 Q 98 34 96 42 L 90 38 Z" fill="#09090B" />
          {/* Eye */}
          <circle cx="78" cy="26" r="2.5" fill="#FDE047" />
          <circle cx="78" cy="26" r="1.2" fill="#09090B" />
          {/* Thin Pink Legs */}
          <line x1="48" y1="82" x2="48" y2="92" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
          <line x1="58" y1="82" x2="58" y2="92" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'octopus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Curvy Tentacles with Suction Cups */}
          <path d="M 38 68 Q 20 72 26 86 Q 32 90 38 82" stroke="#9333EA" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="78" r="2" fill="#E9D5FF" />
          <circle cx="30" cy="84" r="2" fill="#E9D5FF" />
          <path d="M 46 72 Q 38 88 44 92" stroke="#9333EA" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="84" r="2" fill="#E9D5FF" />
          <path d="M 74 72 Q 82 88 76 92" stroke="#9333EA" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="84" r="2" fill="#E9D5FF" />
          <path d="M 82 68 Q 100 72 94 86 Q 88 90 82 82" stroke="#9333EA" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="96" cy="78" r="2" fill="#E9D5FF" />
          <circle cx="90" cy="84" r="2" fill="#E9D5FF" />
          {/* Bulbous Mantle Head */}
          <ellipse cx="60" cy="50" rx="24" ry="22" fill="#A855F7" />
          {/* Big Curious Eyes */}
          <circle cx="51" cy="50" r="5" fill="#FFFFFF" stroke="#581C87" strokeWidth="1" />
          <circle cx="52" cy="50" r="2.8" fill="#0F172A" />
          <circle cx="53" cy="49" r="1.2" fill="#FFFFFF" />
          <circle cx="69" cy="50" r="5" fill="#FFFFFF" stroke="#581C87" strokeWidth="1" />
          <circle cx="70" cy="50" r="2.8" fill="#0F172A" />
          <circle cx="71" cy="49" r="1.2" fill="#FFFFFF" />
          {/* Sweet Smiling Mouth */}
          <path d="M 56 60 Q 60 64 64 60" stroke="#581C87" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}
