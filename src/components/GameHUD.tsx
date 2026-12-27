import React, { useState } from 'react';
import { Volume2, VolumeX, Maximize, Minimize, RotateCcw, Compass, Square, LayoutGrid, Pause, Play, Settings, Home } from 'lucide-react';
import { GameStage, ActiveCart, GameMode } from '../types';
import { AnimalCycleProgress } from '../data/animals';
import { GameModeModal } from './GameModeModal';

interface GameHUDProps {
  gameStage: GameStage;
  gameMode: GameMode;
  activeCarts: ActiveCart[];
  soundEnabled: boolean;
  isFullscreen: boolean;
  isTourMode: boolean;
  isTourPaused?: boolean;
  tourEnding: boolean;
  cycleProgress: AnimalCycleProgress;
  targetCartCount?: number;
  onChangeGameMode: (mode: GameMode) => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onOpenSettings: () => void;
  onReset: () => void;
  onStartTour: () => void;
  onEndTour: () => void;
  onToggleTourPause?: () => void;
  onBackToHub?: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  gameStage,
  gameMode,
  activeCarts,
  soundEnabled,
  isFullscreen,
  isTourMode,
  isTourPaused = false,
  tourEnding,
  cycleProgress,
  targetCartCount = 6,
  onChangeGameMode,
  onToggleSound,
  onToggleFullscreen,
  onOpenSettings,
  onReset,
  onStartTour,
  onEndTour,
  onToggleTourPause,
  onBackToHub,
}) => {
  const [isModeModalOpen, setIsModeModalOpen] = useState(false);

  // Helpful toddler prompt text based on current stage and game mode
  const getPromptText = () => {
    if (isTourMode) {
      if (tourEnding) {
        return 'Tour ending... bye-bye train!';
      }
      if (isTourPaused) {
        return '⏸️ Tour Paused — Press Space to resume!';
      }
      if (gameMode === 'alphabets') {
        return '🔤 ABC Tour Parade (Space to pause)';
      }
      if (gameMode === 'vehicles') {
        return '🚗 Vehicle Tour Parade (Space to pause)';
      }
      return '🚂 Animal Tour Parade (Space to pause)';
    }

    if (cycleProgress.justCompletedCycle || cycleProgress.pickedCount === cycleProgress.totalCount) {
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
        return `Press any key or tap to add ${itemLabel} #${activeCarts.length + 1} (${activeCarts.length}/${targetCartCount})!`;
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
  };

  const getWordmarkTitle = () => {
    switch (gameMode) {
      case 'alphabets':
        return '🚂 Alphabet Train';
      case 'vehicles':
        return '🚂 Vehicle Train';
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

  return (
    <>
      <header className="relative z-40 flex items-center justify-between px-2 sm:px-6 py-2 sm:py-2.5 bg-white/90 backdrop-blur-md border-b border-amber-200 shadow-sm gap-2">
        {/* Zone 1: Home Button, Wordmark & Game Mode Switcher Menu */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {onBackToHub && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onBackToHub();
              }}
              title="Back to Games Hub"
              className="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-200 text-amber-900 transition-all active:scale-95 shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>
          )}
          <span className="text-base sm:text-xl font-black tracking-tight text-amber-950 font-['Fredoka'] whitespace-nowrap">
            {getWordmarkTitle()}
          </span>

          {/* Interactive Game Mode Switcher Menu Tabs */}
          <div className="flex items-center p-0.5 sm:p-1 bg-amber-100/90 rounded-xl border border-amber-300 shadow-inner">
            <button
              onClick={() => onChangeGameMode('animals')}
              title="Animals Mode: 29 animals with sound effects"
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                gameMode === 'animals'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-amber-900 hover:bg-amber-200/70'
              }`}
            >
              <span>🦁</span>
              <span className="hidden lg:inline">Animals</span>
            </button>

            <button
              onClick={() => onChangeGameMode('alphabets')}
              title="Alphabets Mode: 26 letters on low flatbed carts"
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                gameMode === 'alphabets'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-amber-900 hover:bg-amber-200/70'
              }`}
            >
              <span>🔤</span>
              <span className="hidden lg:inline">Alphabets</span>
            </button>

            <button
              onClick={() => onChangeGameMode('vehicles')}
              title="Vehicles Mode: 17 vehicles on train tracks"
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                gameMode === 'vehicles'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-amber-900 hover:bg-amber-200/70'
              }`}
            >
              <span>🚗</span>
              <span className="hidden lg:inline">Vehicles</span>
            </button>
          </div>

          {/* Open Full Mode Menu Button */}
          <button
            onClick={() => setIsModeModalOpen(true)}
            title="Open Game Mode Menu"
            className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Modes</span>
          </button>
        </div>

        {/* Zone 2: Toddler Instruction & Progress */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="px-2.5 sm:px-4 py-1 bg-amber-100/90 text-amber-900 rounded-full font-semibold text-xs sm:text-sm border border-amber-300 shadow-inner max-w-[200px] sm:max-w-none truncate">
            {getPromptText()}
          </div>
          {!isTourMode && (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden md:block text-xs font-semibold text-amber-800 tracking-wide uppercase">
                Train: <span className="text-sm font-bold text-amber-950 font-mono">{activeCarts.length}</span> / {targetCartCount}
              </div>
              <div
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-bold border transition-all ${
                  cycleProgress.pickedCount === cycleProgress.totalCount
                    ? 'bg-amber-300 border-amber-500 text-amber-950 shadow-sm animate-pulse'
                    : 'bg-amber-50/90 border-amber-300 text-amber-900 shadow-inner'
                }`}
                title="Every cart in this mode is picked without repeating until the entire collection has visited!"
              >
                <span>{cycleProgress.pickedCount === cycleProgress.totalCount ? '🌟' : badge.icon}</span>
                <span className="hidden xl:inline text-[11px]">{badge.label}:</span>
                <span className="font-mono text-amber-950 font-bold text-xs sm:text-sm">
                  {cycleProgress.pickedCount}
                </span>
                <span className="text-amber-600">/</span>
                <span className="font-mono text-amber-950 font-bold text-xs sm:text-sm">
                  {cycleProgress.totalCount}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Zone 3: Kid-Friendly Controls + Top Right Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* TOUR / END BUTTON */}
          {!isTourMode ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onStartTour();
              }}
              title="Start Infinite Parade Tour"
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-emerald-400 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <Compass className="w-3.5 h-3.5 animate-spin [animation-duration:8s]" />
              <span className="hidden xs:inline">Tour</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              {/* Spacebar Pause / Resume Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (onToggleTourPause) onToggleTourPause();
                }}
                title={isTourPaused ? 'Resume Train (Spacebar)' : 'Pause Train (Spacebar)'}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95 ${
                  isTourPaused
                    ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 ring-2 ring-amber-400'
                    : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-300'
                }`}
              >
                {isTourPaused ? (
                  <Play className="w-3.5 h-3.5 fill-current text-white" />
                ) : (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                )}
                <span className="hidden xs:inline">{isTourPaused ? 'Play' : 'Pause'}</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEndTour();
                }}
                title="End Tour"
                className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-rose-400 bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-sm transition-all animate-pulse"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>End</span>
              </button>
            </div>
          )}

          {/* Sound toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            title={soundEnabled ? 'Mute Sounds' : 'Turn on Sounds'}
            className={`p-1.5 sm:p-2 rounded-xl border text-sm font-medium transition-all ${
              soundEnabled
                ? 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'
                : 'bg-stone-200 border-stone-300 text-stone-500 hover:bg-stone-300'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Reset */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onReset();
            }}
            title="Restart train"
            className="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-200 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Settings */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenSettings();
            }}
            title="Train speed & track length settings"
            className="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-200 transition-all hover:rotate-45"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Fullscreen */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFullscreen();
            }}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Toddler Fullscreen'}
            className="p-1.5 sm:p-2 rounded-xl border border-amber-300 bg-amber-500 text-white hover:bg-amber-600 transition-all shadow-sm"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Game Mode Selection Modal Dialog */}
      <GameModeModal
        isOpen={isModeModalOpen}
        currentMode={gameMode}
        onSelectMode={(mode) => onChangeGameMode(mode)}
        onClose={() => setIsModeModalOpen(false)}
      />
    </>
  );
};
