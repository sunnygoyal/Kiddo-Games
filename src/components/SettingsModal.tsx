import React, { useEffect } from 'react';
import { X, Sliders, RotateCcw, Check, Gauge, Mountain } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  trainSpeed: number;
  onChangeTrainSpeed: (speed: number) => void;
  trackLengthPercent: number;
  onChangeTrackLengthPercent: (percent: number) => void;
  onResetDefaults: () => void;
}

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

  // Helpers for speed label
  const getSpeedLabel = (spd: number) => {
    if (spd <= 180) return '🐢 Gentle & Slow';
    if (spd <= 260) return '🚂 Relaxed Cruise';
    if (spd <= 350) return '🚂 Classic Train Speed';
    if (spd <= 480) return '⚡ Fast Express!';
    return '🚀 Turbo Rocket!';
  };

  // Helpers for track length label
  const getTrackLengthLabel = (len: number) => {
    if (len >= 98) return '🏞️ Full Track (No Tunnels)';
    if (len >= 80) return '🧱 Short Stone Tunnels (80% Open Track)';
    if (len >= 65) return '🧱 Medium Stone Tunnels (65% Open Track)';
    return '🧱 Long Stone Tunnels (50% Open Track)';
  };

  return (
    <div
      data-hud-overlay
      role="dialog"
      aria-modal="true"
      aria-label="Train and Track Settings"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in cursor-default"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 border-b border-amber-200">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">⚙️</span>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-amber-950 font-['Fredoka'] tracking-wide">
                Train & Track Settings
              </h2>
              <p className="text-xs sm:text-sm text-amber-800 font-medium">
                Adjust speed and add stone tunnels extending to page ends!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-amber-200/70 text-amber-900 transition-colors"
            title="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">
          {/* OPTION 1: TRAIN SPEED */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-500 text-white rounded-xl shadow-sm">
                  <Gauge className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-amber-950 text-sm sm:text-base font-['Fredoka']">
                    1. Train Speed
                  </h3>
                  <p className="text-xs text-amber-800">
                    Controls how quickly the engine and carts roll along the rails
                  </p>
                </div>
              </div>

              {/* Current Speed Badge */}
              <div className="px-3 py-1 bg-white rounded-full border border-amber-300 shadow-sm text-xs font-bold font-mono text-amber-950 whitespace-nowrap">
                {trainSpeed} px/s
              </div>
            </div>

            {/* Status Pill */}
            <div className="px-3 py-1 bg-amber-200/70 rounded-lg text-xs font-bold text-amber-900 text-center">
              {getSpeedLabel(trainSpeed)} ({(trainSpeed / 300).toFixed(1)}x)
            </div>

            {/* Slider */}
            <div className="space-y-1.5 pt-1">
              <input
                type="range"
                min="120"
                max="600"
                step="20"
                value={trainSpeed}
                onChange={(e) => onChangeTrainSpeed(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600 focus:outline-none"
              />
              <div className="flex justify-between text-[11px] font-bold text-amber-800">
                <span>🐢 Slow (120)</span>
                <span>🚂 Normal (300)</span>
                <span>🚀 Fast (600)</span>
              </div>
            </div>

            {/* Preset Buttons */}
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[
                { label: '🐢 Slow', val: 160 },
                { label: '🚂 Normal', val: 300 },
                { label: '⚡ Fast', val: 440 },
                { label: '🚀 Turbo', val: 580 },
              ].map((p) => (
                <button
                  key={p.val}
                  onClick={() => onChangeTrainSpeed(p.val)}
                  className={`py-1.5 px-1 rounded-xl text-xs font-bold transition-all border ${
                    trainSpeed === p.val
                      ? 'bg-amber-600 text-white border-amber-700 shadow-sm scale-[1.02]'
                      : 'bg-white text-amber-900 border-amber-200 hover:bg-amber-100/70'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* OPTION 2: TRACK LENGTH & STONE TUNNELS */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-stone-50 border-2 border-slate-300 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-slate-700 text-white rounded-xl shadow-sm">
                  <Mountain className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-sm sm:text-base font-['Fredoka']">
                    2. Track Length & Stone Tunnels
                  </h3>
                  <p className="text-xs text-slate-700">
                    Add stone tunnels on both ends that extend to the ends of the page!
                  </p>
                </div>
              </div>

              {/* Current Track Badge */}
              <div className="px-3 py-1 bg-white rounded-full border border-slate-300 shadow-sm text-xs font-bold font-mono text-slate-900 whitespace-nowrap">
                {trackLengthPercent}%
              </div>
            </div>

            {/* Status Pill */}
            <div className="px-3 py-1 bg-slate-200/80 rounded-lg text-xs font-bold text-slate-900 text-center">
              {getTrackLengthLabel(trackLengthPercent)}
            </div>

            {/* Visual Mini Preview Bar of Stone Tunnels extending to page ends */}
            <div className="relative h-12 bg-sky-200 rounded-xl border-2 border-slate-400 overflow-hidden flex items-center justify-between px-0">
              {/* Left Stone Tunnel extending from page edge */}
              <div
                className="h-full bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 border-r-2 border-amber-400 flex items-center justify-center transition-all duration-200"
                style={{ width: `${Math.max(4, (100 - trackLengthPercent) / 2)}%` }}
              >
                {trackLengthPercent < 95 && (
                  <span className="text-[10px] text-white font-black truncate px-0.5">🧱</span>
                )}
              </div>

              {/* Center Open Track */}
              <div className="flex-1 flex flex-col items-center justify-center px-2">
                <div className="w-full h-1 bg-stone-700 rounded-full flex items-center justify-between">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[9px] font-bold text-stone-700">🚂 Open Track</span>
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                </div>
              </div>

              {/* Right Stone Tunnel extending to page edge */}
              <div
                className="h-full bg-gradient-to-l from-slate-800 via-slate-700 to-slate-600 border-l-2 border-amber-400 flex items-center justify-center transition-all duration-200"
                style={{ width: `${Math.max(4, (100 - trackLengthPercent) / 2)}%` }}
              >
                {trackLengthPercent < 95 && (
                  <span className="text-[10px] text-white font-black truncate px-0.5">🧱</span>
                )}
              </div>
            </div>

            {/* Track Length Slider */}
            <div className="space-y-1.5 pt-1">
              <input
                type="range"
                min="50"
                max="100"
                step="5"
                value={trackLengthPercent}
                onChange={(e) => onChangeTrackLengthPercent(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
              />
              <div className="flex justify-between text-[11px] font-bold text-emerald-800">
                <span>🏔️ Squeezed (50%)</span>
                <span>⛰️ Scenic (75%)</span>
                <span>🏞️ Full Open (100%)</span>
              </div>
            </div>

            {/* Track Length Preset Buttons */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {[
                { label: '🏔️ Deep (55%)', val: 55 },
                { label: '⛰️ Scenic (75%)', val: 75 },
                { label: '🏞️ Full (100%)', val: 100 },
              ].map((p) => (
                <button
                  key={p.val}
                  onClick={() => onChangeTrackLengthPercent(p.val)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all border ${
                    trackLengthPercent === p.val
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm scale-[1.02]'
                      : 'bg-white text-emerald-950 border-emerald-200 hover:bg-emerald-100/70'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-amber-50/80 border-t border-amber-200">
          <button
            onClick={onResetDefaults}
            title="Reset train speed to 300 px/s and track to 100%"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 font-bold text-xs transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all active:scale-95"
          >
            <Check className="w-4 h-4" />
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  );
};
