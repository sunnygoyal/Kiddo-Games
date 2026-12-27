import React, { useEffect } from 'react';
import { X, RotateCcw, Check, Gauge, Mountain } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  trainSpeed: number;
  onChangeTrainSpeed: (speed: number) => void;
  trackLengthPercent: number;
  onChangeTrackLengthPercent: (percent: number) => void;
  onResetDefaults: () => void;
}

const SPEED_PRESETS = [
  { label: 'Slow', emoji: '🐢', val: 160 },
  { label: 'Normal', emoji: '🚂', val: 300 },
  { label: 'Fast', emoji: '⚡', val: 440 },
  { label: 'Turbo', emoji: '🚀', val: 580 },
];

const TRACK_PRESETS = [
  { label: 'Short', emoji: '🏔️', val: 55 },
  { label: 'Medium', emoji: '⛰️', val: 75 },
  { label: 'Full', emoji: '🏞️', val: 100 },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  trainSpeed,
  onChangeTrainSpeed,
  trackLengthPercent,
  onChangeTrackLengthPercent,
  onResetDefaults,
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
      aria-label="Train Settings"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm animate-fade-in cursor-default"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 border-b border-amber-200">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl leading-none">⚙️</span>
            <h2 className="text-xl font-black text-amber-950 font-['Fredoka'] tracking-wide">
              Train Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-2 rounded-full hover:bg-amber-200/70 text-amber-900 transition-colors cursor-pointer focus-visible:ring-4 focus-visible:ring-amber-400/70 focus-visible:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Train Speed */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-amber-500 text-white rounded-xl shadow-sm">
                  <Gauge className="w-4 h-4" />
                </span>
                <h3 className="font-black text-amber-950 text-base sm:text-lg font-['Fredoka']">
                  Train Speed
                </h3>
              </div>
              <span className="px-3 py-1 bg-amber-100 rounded-full border border-amber-300 text-xs font-bold font-mono text-amber-950">
                {(trainSpeed / 300).toFixed(1)}x
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {SPEED_PRESETS.map((p) => {
                const active = trainSpeed === p.val;
                return (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => onChangeTrainSpeed(p.val)}
                    className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl border-2 font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer focus-visible:ring-4 focus-visible:ring-amber-400/70 focus-visible:outline-none ${
                      active
                        ? 'bg-amber-500 text-white border-amber-600 shadow-md scale-[1.03]'
                        : 'bg-amber-50 text-amber-950 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    <span className="text-lg leading-none">{p.emoji}</span>
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>

            <input
              type="range"
              aria-label="Train Speed"
              min="120"
              max="600"
              step="20"
              value={trainSpeed}
              onChange={(e) => onChangeTrainSpeed(parseInt(e.target.value, 10))}
              className="w-full h-3 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600 focus-visible:ring-4 focus-visible:ring-amber-400/70 focus-visible:outline-none"
            />
          </div>

          {/* Track Length */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-emerald-600 text-white rounded-xl shadow-sm">
                  <Mountain className="w-4 h-4" />
                </span>
                <h3 className="font-black text-slate-900 text-base sm:text-lg font-['Fredoka']">
                  Track Length
                </h3>
              </div>
              <span className="px-3 py-1 bg-emerald-50 rounded-full border border-emerald-300 text-xs font-bold font-mono text-emerald-950">
                {trackLengthPercent}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {TRACK_PRESETS.map((p) => {
                const active = trackLengthPercent === p.val;
                return (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => onChangeTrackLengthPercent(p.val)}
                    className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl border-2 font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer focus-visible:ring-4 focus-visible:ring-emerald-400/70 focus-visible:outline-none ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-md scale-[1.03]'
                        : 'bg-emerald-50 text-emerald-950 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <span className="text-lg leading-none">{p.emoji}</span>
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>

            <input
              type="range"
              aria-label="Track Length"
              min="50"
              max="100"
              step="5"
              value={trackLengthPercent}
              onChange={(e) => onChangeTrackLengthPercent(parseInt(e.target.value, 10))}
              className="w-full h-3 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus-visible:ring-4 focus-visible:ring-emerald-400/70 focus-visible:outline-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="grid grid-cols-2 gap-3 px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            onClick={onResetDefaults}
            className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-stone-300 bg-white hover:bg-stone-100 text-stone-700 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer focus-visible:ring-4 focus-visible:ring-amber-400/70 focus-visible:outline-none"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-amber-600 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm sm:text-base shadow-sm transition-all active:scale-95 cursor-pointer focus-visible:ring-4 focus-visible:ring-amber-400/70 focus-visible:outline-none"
          >
            <Check className="w-4 h-4" />
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  );
};
