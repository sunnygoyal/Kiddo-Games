/**
 * Game HUD Component
 * Pure standard JavaScript
 */

import { icons } from './icons.js';

export function getPromptText(gameStage, gameMode, activeCartsCount, targetCartCount, cycleProgress, isTourMode, isTourPaused, tourEnding) {
  if (isTourMode) {
    if (tourEnding) return 'Tour ending... bye-bye train!';
    if (isTourPaused) return '⏸️ Tour Paused — Press Space to resume!';
    if (gameMode === 'alphabets') return '🔤 ABC Tour Parade (Space to pause)';
    if (gameMode === 'vehicles') return '🚗 Vehicle Tour Parade (Space to pause)';
    return '🚂 Animal Tour Parade (Space to pause)';
  }

  if (cycleProgress && (cycleProgress.justCompletedCycle || cycleProgress.pickedCount === cycleProgress.totalCount)) {
    if (gameStage === 'CART_ENTERING' || gameStage === 'TRAIN_READY') {
      if (gameMode === 'alphabets') {
        return '🎉 All 26 letters (A-Z) have joined the train! Woohoo!';
      }
      if (gameMode === 'vehicles') {
        return `🎉 All ${cycleProgress.totalCount} vehicles have joined the train! Woohoo!`;
      }
      return '🎉 All 29 animals have joined the train! Woohoo!';
    }
  }

  const itemLabel =
    gameMode === 'alphabets' ? 'letter' : gameMode === 'vehicles' ? 'vehicle' : 'cart';

  switch (gameStage) {
    case 'WAITING_FOR_ENGINE':
      return 'Press any key or tap screen to start the train!';
    case 'ENGINE_ENTERING':
      return 'Choo choo! Here comes the engine!';
    case 'WAITING_FOR_CART':
      return `Press any key or tap to add ${itemLabel} #${activeCartsCount + 1} (${activeCartsCount}/${targetCartCount})!`;
    case 'CART_ENTERING':
      if (gameMode === 'alphabets') return 'A new alphabet letter is rolling in!';
      if (gameMode === 'vehicles') return 'A cool new vehicle is arriving!';
      return 'A new animal friend is arriving!';
    case 'TRAIN_READY':
      return `All ${targetCartCount} carts are loaded! Press any key to roll out!`;
    case 'TRAIN_DEPARTING':
      return 'Bye bye train! Choo choo!';
    default:
      return 'Press any key or tap!';
  }
}

export function renderGameHUD({
  gameStage,
  gameMode,
  activeCartsCount = 0,
  targetCartCount = 6,
  soundEnabled = true,
  isFullscreen = false,
  isTourMode = false,
  isTourPaused = false,
  tourEnding = false,
  cycleProgress = { pickedCount: 0, totalCount: 29 },
}) {
  const promptText = getPromptText(
    gameStage,
    gameMode,
    activeCartsCount,
    targetCartCount,
    cycleProgress,
    isTourMode,
    isTourPaused,
    tourEnding
  );

  const getWordmarkTitle = () => {
    switch (gameMode) {
      case 'alphabets':
        return '🔤 Alphabet Train';
      case 'vehicles':
        return '🚗 Vehicle Train';
      case 'animals':
      default:
        return '🚂 Animal Train';
    }
  };

  const getCollectionBadge = () => {
    switch (gameMode) {
      case 'alphabets':
        return { icon: '🔤', label: 'Letters' };
      case 'vehicles':
        return { icon: '🚗', label: 'Vehicles' };
      case 'animals':
      default:
        return { icon: '🐾', label: 'Animals' };
    }
  };

  const badge = getCollectionBadge();
  const isFullCycle = cycleProgress.pickedCount === cycleProgress.totalCount;

  return `
    <header class="relative z-30 flex items-center justify-between px-2 sm:px-6 py-2 sm:py-2.5 bg-white/90 backdrop-blur-md border-b border-amber-200 shadow-sm gap-2">
      <!-- Zone 1: Wordmark & Game Mode Switcher Menu -->
      <div class="flex items-center gap-1.5 sm:gap-3">
        <span class="text-base sm:text-xl font-black tracking-tight text-amber-950 font-['Fredoka'] whitespace-nowrap">
          ${getWordmarkTitle()}
        </span>

        <!-- Interactive Game Mode Switcher Menu Tabs -->
        <div class="flex items-center p-0.5 sm:p-1 bg-amber-100/90 rounded-xl border border-amber-300 shadow-inner">
          <button
            data-switch-mode="animals"
            title="Animals Mode: 29 animals with sound effects"
            class="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              gameMode === 'animals'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-200/70'
            }"
          >
            <span>🦁</span>
            <span class="hidden lg:inline">Animals</span>
          </button>

          <button
            data-switch-mode="alphabets"
            title="Alphabets Mode: 26 letters on low flatbed carts"
            class="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              gameMode === 'alphabets'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-200/70'
            }"
          >
            <span>🔤</span>
            <span class="hidden lg:inline">Alphabets</span>
          </button>

          <button
            data-switch-mode="vehicles"
            title="Vehicles Mode: 18 vehicles on train tracks"
            class="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              gameMode === 'vehicles'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-amber-900 hover:bg-amber-200/70'
            }"
          >
            <span>🚗</span>
            <span class="hidden lg:inline">Vehicles</span>
          </button>
        </div>

        <!-- Open Full Mode Menu Button -->
        <button
          id="btn-open-mode-menu"
          title="Open Game Mode Menu"
          class="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
        >
          ${icons.layoutGrid('w-3.5 h-3.5')}
          <span class="hidden xl:inline">Modes</span>
        </button>
      </div>

      <!-- Zone 2: Toddler Instruction & Progress -->
      <div class="flex items-center gap-1.5 sm:gap-2.5">
        <div class="px-2.5 sm:px-4 py-1 bg-amber-100/90 text-amber-900 rounded-full font-semibold text-xs sm:text-sm border border-amber-300 shadow-inner max-w-[200px] xs:max-w-none truncate">
          ${promptText}
        </div>
        ${
          !isTourMode
            ? `
              <div class="flex items-center gap-1.5 sm:gap-2">
                <div class="hidden md:block text-xs font-semibold text-amber-800 tracking-wide uppercase">
                  Train: <span class="text-sm font-bold text-amber-950 font-mono">${activeCartsCount}</span> / ${targetCartCount}
                </div>
                <div
                  class="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-bold border transition-all ${
                    isFullCycle
                      ? 'bg-amber-300 border-amber-500 text-amber-950 shadow-sm animate-pulse'
                      : 'bg-amber-50/90 border-amber-300 text-amber-900 shadow-inner'
                  }"
                  title="Every cart in this mode is picked without repeating until the entire collection has visited!"
                >
                  <span>${isFullCycle ? '🌟' : badge.icon}</span>
                  <span class="hidden xl:inline text-[11px]">${badge.label}:</span>
                  <span class="font-mono text-amber-950 font-bold text-xs sm:text-sm">
                    ${cycleProgress.pickedCount}
                  </span>
                  <span class="text-amber-600">/</span>
                  <span class="font-mono text-amber-950 font-bold text-xs sm:text-sm">
                    ${cycleProgress.totalCount}
                  </span>
                </div>
              </div>
            `
            : ''
        }
      </div>

      <!-- Zone 3: Kid-Friendly Controls + Top Right Buttons -->
      <div class="flex items-center gap-1.5 sm:gap-2">
        <!-- TOUR / END BUTTON -->
        ${
          !isTourMode
            ? `
              <button
                id="btn-start-tour"
                title="Start Infinite Parade Tour"
                class="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-emerald-400 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
              >
                ${icons.compass('w-3.5 h-3.5 animate-spin [animation-duration:8s]')}
                <span class="hidden xs:inline">Tour</span>
              </button>
            `
            : `
              <div class="flex items-center gap-1.5">
                <!-- Spacebar Pause / Resume Button -->
                <button
                  id="btn-toggle-tour-pause"
                  title="${isTourPaused ? 'Resume Train (Spacebar)' : 'Pause Train (Spacebar)'}"
                  class="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95 cursor-pointer ${
                    isTourPaused
                      ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 ring-2 ring-amber-400'
                      : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-300'
                  }"
                >
                  ${
                    isTourPaused
                      ? icons.play('w-3.5 h-3.5 fill-current text-white')
                      : icons.pause('w-3.5 h-3.5 fill-current')
                  }
                  <span class="hidden xs:inline">${isTourPaused ? 'Play' : 'Pause'}</span>
                </button>

                <button
                  id="btn-end-tour"
                  title="End Tour"
                  class="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-rose-400 bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-sm transition-all animate-pulse cursor-pointer"
                >
                  ${icons.square('w-3 h-3 fill-current')}
                  <span>End</span>
                </button>
              </div>
            `
        }

        <!-- Sound toggle -->
        <button
          id="btn-toggle-sound"
          title="${soundEnabled ? 'Mute Sounds' : 'Turn on Sounds'}"
          class="p-1.5 sm:p-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            soundEnabled
              ? 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'
              : 'bg-stone-200 border-stone-300 text-stone-500 hover:bg-stone-300'
          }"
        >
          ${soundEnabled ? icons.volume2('w-4 h-4') : icons.volumeX('w-4 h-4')}
        </button>

        <!-- Reset -->
        <button
          id="btn-user-reset"
          title="Restart train"
          class="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-200 transition-all cursor-pointer"
        >
          ${icons.rotateCcw('w-4 h-4')}
        </button>

        <!-- Settings -->
        <button
          id="btn-open-settings"
          title="Train speed & track length settings"
          class="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-200 transition-all hover:rotate-45 cursor-pointer"
        >
          ${icons.settings('w-4 h-4')}
        </button>

        <!-- Fullscreen -->
        <button
          id="btn-toggle-fullscreen"
          title="${isFullscreen ? 'Exit Fullscreen' : 'Enter Toddler Fullscreen'}"
          class="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-500 text-white hover:bg-amber-600 transition-all shadow-sm cursor-pointer"
        >
          ${isFullscreen ? icons.minimize('w-4 h-4') : icons.maximize('w-4 h-4')}
        </button>
      </div>
    </header>
  `;
}
