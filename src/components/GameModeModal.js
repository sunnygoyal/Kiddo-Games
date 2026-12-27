/**
 * Game Mode Picker Modal
 * Pure standard JavaScript
 */

import { icons } from './icons.js';

export const MODES = [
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

export function renderGameModeModal(isOpen, currentMode) {
  if (!isOpen) return '';

  const cardsMarkup = MODES.map((mode) => {
    const isSelected = currentMode === mode.id;

    return `
      <div
        data-select-mode="${mode.id}"
        class="relative flex flex-col p-4 sm:p-5 rounded-2xl border-2 transition-all duration-300 text-left cursor-pointer group bg-gradient-to-br ${mode.gradient} ${
          isSelected
            ? mode.borderActive + ' shadow-lg scale-[1.02]'
            : 'border-slate-200 hover:border-amber-300 hover:shadow-md bg-white'
        }"
      >
        <!-- Top Row: Icon + Badge + Checkmark -->
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="text-3xl sm:text-4xl filter drop-shadow-sm group-hover:scale-110 transition-transform">
              ${mode.icon}
            </span>
            <div>
              <h3 class="font-black text-slate-800 text-base sm:text-lg font-['Fredoka']">
                ${mode.title}
              </h3>
              <span class="inline-block px-2 py-0.5 text-[10px] sm:text-xs font-bold rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                ${mode.badge}
              </span>
            </div>
          </div>

          ${
            isSelected
              ? `<div class="p-1.5 rounded-full bg-amber-500 text-white shadow-sm">${icons.check('w-4 h-4')}</div>`
              : `<div class="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-amber-400"></div>`
          }
        </div>

        <!-- Description -->
        <p class="text-xs sm:text-sm text-slate-600 font-medium mb-3">
          ${mode.description}
        </p>

        <!-- Highlights Checklist -->
        <div class="mt-auto space-y-1.5 pt-2 border-t border-slate-200/60">
          ${mode.highlights
            .map(
              (h) => `
                <div class="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-600">
                  <span class="text-amber-500 font-bold">✓</span>
                  <span>${h}</span>
                </div>
              `
            )
            .join('')}
        </div>

        <!-- Selected Pill Indicator -->
        ${
          isSelected
            ? `
              <div class="mt-3 py-1.5 px-3 rounded-xl bg-amber-500 text-white font-black text-center text-xs tracking-wide font-['Fredoka'] shadow-sm">
                Active Game Mode
              </div>
            `
            : `
              <div class="mt-3 py-1.5 px-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-center text-xs group-hover:bg-amber-100 group-hover:text-amber-900 transition-colors">
                Select Mode
              </div>
            `
        }
      </div>
    `;
  }).join('');

  return `
    <div
      id="mode-modal-backdrop"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
    >
      <div
        id="mode-modal-container"
        class="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[90vh]"
      >
        <!-- Modal Header -->
        <div class="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 border-b border-amber-200">
          <div class="flex items-center gap-2.5">
            <span class="text-2xl sm:text-3xl">🚂</span>
            <div>
              <h2 class="text-lg sm:text-xl font-black text-amber-950 font-['Fredoka'] tracking-wide">
                Choose Train Game Mode
              </h2>
              <p class="text-xs sm:text-sm text-amber-800 font-medium">
                Pick what rides behind the steam engine!
              </p>
            </div>
          </div>
          <button
            id="btn-close-mode-modal"
            class="p-2 rounded-full hover:bg-amber-200/70 text-amber-900 transition-colors cursor-pointer"
            title="Close menu"
          >
            ${icons.x('w-5 h-5')}
          </button>
        </div>

        <!-- 3 Game Mode Options Cards -->
        <div class="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 overflow-y-auto">
          ${cardsMarkup}
        </div>

        <!-- Footer -->
        <div class="px-5 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Switch modes anytime without losing progress</span>
          <span class="font-bold text-amber-800">All modes support keyboard & touch</span>
        </div>
      </div>
    </div>
  `;
}
