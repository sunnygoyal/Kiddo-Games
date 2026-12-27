import React from 'react';
import { GameMode } from '../types';
import { X, Sparkles, Check } from 'lucide-react';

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
  badge: string;
  description: string;
  highlights: string[];
  gradient: string;
  borderActive: string;
}

const MODES: ModeOption[] = [
  {
    id: 'animals',
    title: 'Animals',
    icon: '🦁',
    badge: '29 Animal Friends',
    description: 'Chug along with friendly animals in colorful wagons, with real animal sounds & toddler animations!',
    highlights: ['Lion, Elephant, Cow, Sheep', 'Dinosaur, Penguin, Kangaroo', 'Real animal sounds & cheerful cries'],
    gradient: 'from-amber-500/15 via-orange-500/10 to-transparent hover:from-amber-500/25',
    borderActive: 'border-amber-500 ring-2 ring-amber-400 bg-amber-50/80',
  },
  {
    id: 'alphabets',
    title: 'Alphabets',
    icon: '🔤',
    badge: 'A to Z Phonics',
    description: 'Learn the ABCs with giant, colorful 3D letters sitting atop ultra-low flatbed rail carts!',
    highlights: ['All 26 letters (A to Z) without repeats', 'Low flatbed cart design for maximum visibility', 'Spoken letter & word phonics + marimba notes'],
    gradient: 'from-blue-500/15 via-indigo-500/10 to-transparent hover:from-blue-500/25',
    borderActive: 'border-blue-500 ring-2 ring-blue-400 bg-blue-50/80',
  },
  {
    id: 'vehicles',
    title: 'Vehicles',
    icon: '🚗',
    badge: '18 Cool Vehicles',
    description: 'Drive awesome emergency, construction, delivery, and city vehicles rolling directly on the tracks!',
    highlights: ['Fire Truck, School Bus, Police Car', 'Amazon Truck, FedEx Truck, Garbage Truck', 'Dump Truck, Bulldozer, Digger & Mixer'],
    gradient: 'from-emerald-500/15 via-teal-500/10 to-transparent hover:from-emerald-500/25',
    borderActive: 'border-emerald-500 ring-2 ring-emerald-400 bg-emerald-50/80',
  },
];

export const GameModeModal: React.FC<GameModeModalProps> = ({
  isOpen,
  currentMode,
  onSelectMode,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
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
            className="p-2 rounded-full hover:bg-amber-200/70 text-amber-900 transition-colors"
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
                className={`relative flex flex-col text-left p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer active:scale-95 group ${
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

                {/* Big Icon */}
                <div className="w-14 h-14 rounded-2xl bg-amber-100/80 flex items-center justify-center text-3xl shadow-inner mb-3 group-hover:scale-110 transition-transform">
                  {mode.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-black text-slate-900 font-['Fredoka'] mb-1">
                  {mode.title}
                </h3>

                {/* Badge */}
                <div className="inline-flex self-start text-[11px] font-bold text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded-full mb-2">
                  {mode.badge}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-3 flex-1">
                  {mode.description}
                </p>

                {/* Bullet highlights */}
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                  {mode.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 truncate">
                      <Sparkles className="w-2.5 h-2.5 text-amber-500 shrink-0" />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span>Non-repeating collection: Every cart visits once!</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-all shadow-sm"
          >
            Play Now
          </button>
        </div>
      </div>
    </div>
  );
};
