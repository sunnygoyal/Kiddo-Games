import React, { useEffect } from 'react';
import { GameMode } from '../types';
import { X, Check } from 'lucide-react';

interface GameModeModalProps {
  isOpen: boolean;
  currentMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  onClose: () => void;
}

interface ModeOption {
  id: GameMode;
  title: string;
  icon: string;
  description: string;
  borderActive: string;
}

const MODES: ModeOption[] = [
  {
    id: 'animals',
    title: 'Animals',
    icon: '🦁',
    description: 'Chug along with friendly animals in colorful wagons, with real animal sounds!',
    borderActive: 'border-amber-500 ring-2 ring-amber-400 bg-amber-50/80',
  },
  {
    id: 'alphabets',
    title: 'Alphabets',
    icon: '🔤',
    description: 'Learn the ABCs with giant, colorful 3D letters!',
    borderActive: 'border-blue-500 ring-2 ring-blue-400 bg-blue-50/80',
  },
  {
    id: 'vehicles',
    title: 'Vehicles',
    icon: '🚗',
    description: 'Drive awesome emergency, construction, delivery, and city vehicles rolling directly on the tracks!',
    borderActive: 'border-emerald-500 ring-2 ring-emerald-400 bg-emerald-50/80',
  },
];

const RoaringLionSvg: React.FC = () => (
  <svg
    viewBox="0 0 100 100"
    className="mode-anim-lion w-16 h-16 drop-shadow-md overflow-visible"
    aria-label="Roaring lion"
  >
    {/* Fluffy scalloped outer mane */}
    <g fill="#D97706" stroke="#92400E" strokeWidth="2.2" strokeLinejoin="round">
      <circle cx="50" cy="21" r="16" />
      <circle cx="69" cy="26" r="15" />
      <circle cx="80" cy="43" r="15" />
      <circle cx="77" cy="63" r="15" />
      <circle cx="63" cy="77" r="15" />
      <circle cx="37" cy="77" r="15" />
      <circle cx="23" cy="63" r="15" />
      <circle cx="20" cy="43" r="15" />
      <circle cx="31" cy="26" r="15" />
    </g>
    {/* Inner fluffy mane fill */}
    <circle cx="50" cy="50" r="33" fill="#EA580C" />

    {/* Ears */}
    <circle cx="29" cy="30" r="9.5" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
    <circle cx="29" cy="30" r="5" fill="#FDBA74" />
    <circle cx="71" cy="30" r="9.5" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
    <circle cx="71" cy="30" r="5" fill="#FDBA74" />

    {/* Main Lion Head */}
    <ellipse cx="50" cy="52" rx="28" ry="26" fill="#FCD34D" stroke="#92400E" strokeWidth="2" />

    {/* Animated lower chin / jaw (drops down when roaring) */}
    <ellipse
      cx="50"
      cy="69"
      rx="13.5"
      ry="9"
      fill="#FDE68A"
      stroke="#92400E"
      strokeWidth="1.8"
      className="mode-lion-jaw"
    />

    {/* Eyes */}
    <g>
      <circle cx="38" cy="45" r="4.2" fill="#1F2937" />
      <circle cx="36.8" cy="43.5" r="1.5" fill="#FFFFFF" />
      <circle cx="62" cy="45" r="4.2" fill="#1F2937" />
      <circle cx="60.8" cy="43.5" r="1.5" fill="#FFFFFF" />
    </g>

    {/* Expressive Roar Eyebrows */}
    <g
      stroke="#92400E"
      strokeWidth="2.8"
      strokeLinecap="round"
      fill="none"
      className="mode-lion-brows"
    >
      <path d="M 32 37 Q 38 34 44 37.5" />
      <path d="M 68 37 Q 62 34 56 37.5" />
    </g>

    {/* Cheek Blushes */}
    <ellipse cx="29" cy="54" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.4" />
    <ellipse cx="71" cy="54" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.4" />

    {/* Upper Muzzle Pads */}
    <ellipse cx="42.5" cy="55.5" rx="9" ry="6.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.6" />
    <ellipse cx="57.5" cy="55.5" rx="9" ry="6.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.6" />
    <ellipse cx="50" cy="54" rx="7" ry="4" fill="#FEF3C7" />

    {/* Open Roaring Mouth (hidden at rest, opens wide on hover — above muzzle pads so fangs show!) */}
    <g className="mode-lion-open-mouth">
      {/* Dark mouth cavity */}
      <ellipse cx="50" cy="66.5" rx="13" ry="11.5" fill="#7F1D1D" stroke="#450A0A" strokeWidth="1.6" />
      {/* Tongue */}
      <ellipse cx="50" cy="73" rx="8.5" ry="4.8" fill="#FB7185" />
      {/* Upper fangs / teeth */}
      <polygon points="41,58 45.5,58 43.2,64" fill="#FFFFFF" />
      <polygon points="54.5,58 59,58 56.8,64" fill="#FFFFFF" />
      <rect x="46" y="57.2" width="8" height="3" rx="1" fill="#FFFFFF" />
      {/* Lower fangs / teeth */}
      <polygon points="42.5,75.5 46,75.5 44.2,70.5" fill="#FFFFFF" />
      <polygon points="54,75.5 57.5,75.5 55.8,70.5" fill="#FFFFFF" />
    </g>

    {/* Cute Closed Smile (visible at rest, fades when roaring) */}
    <g
      stroke="#78350F"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
      className="mode-lion-smile"
    >
      <path d="M 50 56.5 L 50 60" />
      <path d="M 43 60 Q 46.5 64 50 60 Q 53.5 64 57 60" />
    </g>

    {/* Triangular Lion Nose */}
    <path
      d="M 44.5 50.5 Q 50 47.5 55.5 50.5 Q 56 54.5 50 57.5 Q 44 54.5 44.5 50.5 Z"
      fill="#78350F"
      stroke="#451A03"
      strokeWidth="1.2"
    />
    <ellipse cx="48.5" cy="51.2" rx="2.2" ry="1" fill="#A16207" opacity="0.65" />

    {/* Whiskers */}
    <g stroke="#92400E" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
      <line x1="25" y1="54" x2="36" y2="55.5" />
      <line x1="24" y1="59" x2="35.5" y2="58.5" />
      <line x1="75" y1="54" x2="64" y2="55.5" />
      <line x1="76" y1="59" x2="64.5" y2="58.5" />
    </g>
  </svg>
);

const AnimatedModeIcon: React.FC<{ id: GameMode; icon: string }> = ({ id, icon }) => {
  if (id === 'vehicles') {
    return (
      <div className="relative w-20 h-16 flex items-center justify-center mb-3 select-none">
        <span className="mode-anim-exhaust-1 opacity-0 pointer-events-none absolute bottom-3.5 right-1 w-3 h-3 rounded-full bg-slate-400/90 border border-slate-500/60" />
        <span className="mode-anim-exhaust-2 opacity-0 pointer-events-none absolute bottom-4 right-0.5 w-2.5 h-2.5 rounded-full bg-slate-500/80 border border-slate-600/50" />
        <span className="mode-anim-car inline-block text-5xl drop-shadow-md leading-none">
          {icon}
        </span>
      </div>
    );
  }

  if (id === 'alphabets') {
    return (
      <div
        className="relative w-24 h-16 flex items-center justify-center gap-1 mb-3 select-none font-['Fredoka']"
        aria-label="a b c"
      >
        <span className="mode-anim-letter-a inline-flex items-center justify-center w-8 h-9 rounded-lg bg-rose-500 border-b-4 border-rose-700 text-white font-black text-2xl leading-none shadow-md">
          a
        </span>
        <span className="mode-anim-letter-b inline-flex items-center justify-center w-8 h-9 rounded-lg bg-sky-500 border-b-4 border-sky-700 text-white font-black text-2xl leading-none shadow-md">
          b
        </span>
        <span className="mode-anim-letter-c inline-flex items-center justify-center w-8 h-9 rounded-lg bg-emerald-500 border-b-4 border-emerald-700 text-white font-black text-2xl leading-none shadow-md">
          c
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-20 h-16 flex items-center justify-center mb-3 select-none">
      <RoaringLionSvg />
    </div>
  );
};

export const GameModeModal: React.FC<GameModeModalProps> = ({
  isOpen,
  currentMode,
  onSelectMode,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-hud-overlay
      role="dialog"
      aria-modal="true"
      aria-label="Choose Train Game Mode"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in cursor-default"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 border-b border-amber-200">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">🚂</span>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-amber-950 font-['Fredoka'] tracking-wide">
                Choose Train Game Mode
              </h2>
              <p className="text-xs sm:text-sm text-amber-800 font-medium">
                Pick what rides behind the steam engine!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-amber-200/70 text-amber-900 transition-colors cursor-pointer"
            title="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Game Mode Options Cards */}
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 overflow-y-auto">
          {MODES.map((mode) => {
            const isSelected = currentMode === mode.id;

            return (
              <button
                key={mode.id}
                onClick={() => {
                  onSelectMode(mode.id);
                  onClose();
                }}
                className={`relative flex flex-col items-center text-center p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer active:scale-95 group focus-visible:ring-4 focus-visible:ring-amber-400 focus-visible:outline-none ${
                  isSelected
                    ? mode.borderActive
                    : 'border-slate-200 bg-white hover:border-amber-300 hover:shadow-md'
                }`}
              >
                {/* Active Checkmark Badge */}
                {isSelected && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-emerald-500 text-white text-[11px] font-bold rounded-full shadow-sm">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Active</span>
                  </div>
                )}

                {/* Animated Icon */}
                <AnimatedModeIcon id={mode.id} icon={mode.icon} />

                {/* Title */}
                <h3 className="text-xl font-black text-slate-900 font-['Fredoka'] mb-2">
                  {mode.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {mode.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-all shadow-sm cursor-pointer active:scale-95"
          >
            Play Now
          </button>
        </div>
      </div>
    </div>
  );
};
