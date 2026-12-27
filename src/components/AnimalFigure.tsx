import React from 'react';
import { AnimalId } from '../types';
import { renderFullBodyAnimalSvg, renderDinosaurSvg, renderHorseSvg, renderRhinocerosSvg, renderZebraSvg } from './FullBodyAnimals';

interface AnimalFigureProps {
  id: AnimalId;
  isCelebrating?: boolean;
  className?: string;
  variant?: 'cart' | 'full';
}

export const AnimalFigure: React.FC<AnimalFigureProps> = ({
  id,
  isCelebrating = false,
  className = '',
  variant = 'cart',
}) => {
  const fullBody = variant === 'full' ? renderFullBodyAnimalSvg(id) : null;

  return (
    <div
      className={`relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 transition-transform duration-300 filter drop-shadow-lg ${
        isCelebrating ? 'animate-bounce' : 'animate-animal-idle'
      } ${className}`}
    >
      {fullBody ?? renderAnimalSvg(id)}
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
      return renderZebraSvg(false);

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
      return renderHorseSvg(false);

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
      return renderDinosaurSvg(false);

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
      return renderRhinocerosSvg(false);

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
