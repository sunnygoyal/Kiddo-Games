/**
 * Train and Track Settings Modal
 * Pure standard JavaScript
 */

import { icons } from './icons.js';

export function getSpeedLabel(spd) {
  if (spd <= 180) return '🐢 Gentle & Slow';
  if (spd <= 260) return '🚂 Relaxed Cruise';
  if (spd <= 350) return '🚂 Classic Train Speed';
  if (spd <= 480) return '⚡ Fast Express!';
  return '🚀 Turbo Rocket!';
}

export function getTrackLengthLabel(len) {
  if (len >= 98) return '🏞️ Full Track (No Tunnels)';
  if (len >= 80) return '🧱 Short Stone Tunnels (80% Open Track)';
  if (len >= 65) return '🧱 Medium Stone Tunnels (65% Open Track)';
  return '🧱 Long Stone Tunnels (50% Open Track)';
}

export function renderSettingsModal(isOpen, trainSpeed = 300, trackLengthPercent = 100) {
  if (!isOpen) return '';

  return `
    <div
      id="settings-modal-backdrop"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
    >
      <div
        id="settings-modal-container"
        class="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[92vh]"
      >
        <!-- Modal Header -->
        <div class="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 border-b border-amber-200">
          <div class="flex items-center gap-2.5">
            <span class="text-2xl sm:text-3xl">⚙️</span>
            <div>
              <h2 class="text-lg sm:text-xl font-black text-amber-950 font-['Fredoka'] tracking-wide">
                Train & Track Settings
              </h2>
              <p class="text-xs sm:text-sm text-amber-800 font-medium">
                Adjust speed and add stone tunnels extending to page ends!
              </p>
            </div>
          </div>
          <button
            id="btn-close-settings-modal"
            class="p-2 rounded-full hover:bg-amber-200/70 text-amber-900 transition-colors cursor-pointer"
            title="Close settings"
          >
            ${icons.x('w-5 h-5')}
          </button>
        </div>

        <!-- Modal Body -->
        <div class="p-5 sm:p-6 space-y-6 overflow-y-auto">
          <!-- OPTION 1: TRAIN SPEED -->
          <div class="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="p-2 bg-amber-500 text-white rounded-xl shadow-sm">
                  ${icons.gauge('w-4 h-4')}
                </div>
                <div>
                  <h3 class="font-black text-amber-950 text-sm sm:text-base font-['Fredoka']">
                    1. Train Speed
                  </h3>
                  <p class="text-xs text-amber-800">
                    Controls how quickly the engine and carts roll along the rails
                  </p>
                </div>
              </div>

              <!-- Current Speed Badge -->
              <div class="px-3 py-1 bg-white rounded-full border border-amber-300 shadow-sm text-xs font-bold font-mono text-amber-950 whitespace-nowrap">
                ${trainSpeed} px/s
              </div>
            </div>

            <!-- Status Pill -->
            <div class="px-3 py-1 bg-amber-200/70 rounded-lg text-xs font-bold text-amber-900 text-center">
              ${getSpeedLabel(trainSpeed)} (${(trainSpeed / 300).toFixed(1)}x)
            </div>

            <!-- Speed Slider -->
            <div class="space-y-1">
              <input
                id="speed-range-slider"
                type="range"
                min="100"
                max="800"
                step="25"
                value="${trainSpeed}"
                class="w-full h-3 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              <div class="flex justify-between text-[11px] font-bold text-amber-800">
                <span>100 px/s (Slow)</span>
                <span>300 (Standard)</span>
                <span>800 (Turbo)</span>
              </div>
            </div>

            <!-- Quick Speed Presets -->
            <div class="grid grid-cols-5 gap-1.5 pt-1">
              ${[
                { label: 'Slow', speed: 180 },
                { label: 'Cruise', speed: 260 },
                { label: 'Classic', speed: 300 },
                { label: 'Fast', speed: 450 },
                { label: 'Turbo', speed: 650 },
              ]
                .map((preset) => {
                  const isActive = trainSpeed === preset.speed;
                  return `
                    <button
                      data-speed-preset="${preset.speed}"
                      class="py-1 px-1 rounded-lg text-xs font-bold transition-all border ${
                        isActive
                          ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                          : 'bg-white hover:bg-amber-100 text-amber-900 border-amber-200'
                      }"
                    >
                      ${preset.label}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <!-- OPTION 2: TRACK LENGTH SQUEEZE (STONE TUNNELS) -->
          <div class="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-stone-50 border-2 border-slate-300 space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="p-2 bg-slate-700 text-white rounded-xl shadow-sm">
                  ${icons.mountain('w-4 h-4')}
                </div>
                <div>
                  <h3 class="font-black text-slate-900 text-sm sm:text-base font-['Fredoka']">
                    2. Track Length &amp; Stone Tunnels
                  </h3>
                  <p class="text-xs text-slate-600">
                    Squeeze track length inward to add stone tunnels extending to both screen edges!
                  </p>
                </div>
              </div>

              <!-- Current Length Badge -->
              <div class="px-3 py-1 bg-white rounded-full border border-slate-300 shadow-sm text-xs font-bold font-mono text-slate-800 whitespace-nowrap">
                ${trackLengthPercent}% Track
              </div>
            </div>

            <!-- Status Pill -->
            <div class="px-3 py-1 bg-slate-200 rounded-lg text-xs font-bold text-slate-800 text-center">
              ${getTrackLengthLabel(trackLengthPercent)}
            </div>

            <!-- Track Length Slider -->
            <div class="space-y-1">
              <input
                id="track-length-slider"
                type="range"
                min="40"
                max="100"
                step="5"
                value="${trackLengthPercent}"
                class="w-full h-3 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-slate-700"
              />
              <div class="flex justify-between text-[11px] font-bold text-slate-600">
                <span>40% (Long Tunnels)</span>
                <span>70% (Medium)</span>
                <span>100% (No Tunnels)</span>
              </div>
            </div>

            <!-- Quick Track Length Presets -->
            <div class="grid grid-cols-4 gap-1.5 pt-1">
              ${[
                { label: 'Long Tunnels', percent: 50 },
                { label: 'Medium', percent: 65 },
                { label: 'Short', percent: 80 },
                { label: 'No Tunnels', percent: 100 },
              ]
                .map((preset) => {
                  const isActive = trackLengthPercent === preset.percent;
                  return `
                    <button
                      data-track-preset="${preset.percent}"
                      class="py-1 px-1 rounded-lg text-xs font-bold transition-all border ${
                        isActive
                          ? 'bg-slate-700 text-white border-slate-800 shadow-sm'
                          : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                      }"
                    >
                      ${preset.label}
                    </button>
                  `;
                })
                .join('')}
            </div>

            <!-- Helpful diagram tip -->
            <div class="text-[11px] text-slate-600 leading-tight bg-white/70 p-2.5 rounded-xl border border-slate-200">
              💡 <span class="font-bold">Toddler Tip:</span> Decreasing track length adds beautiful stone cave arches extending all the way into both margins, while train cars automatically scale down to comfortably fit the visible open rail.
            </div>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            id="btn-reset-settings-defaults"
            class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
          >
            ${icons.rotateCcw('w-3.5 h-3.5')}
            <span>Reset to Defaults</span>
          </button>

          <button
            id="btn-save-settings"
            class="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black bg-amber-500 hover:bg-amber-600 active:scale-95 text-white shadow-md transition-all font-['Fredoka'] tracking-wide cursor-pointer"
          >
            ${icons.check('w-4 h-4')}
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  `;
}
