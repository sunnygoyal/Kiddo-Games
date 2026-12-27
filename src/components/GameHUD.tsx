import React, { useState, useEffect } from 'react';
import { GameStage, ActiveCart, GameMode } from '../types';
import { AnimalCycleProgress } from '../data/animals';
import { GameModeModal } from './GameModeModal';
import { FloatingGameHUD } from './FloatingGameHUD';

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
  onModalOpenChange?: (isOpen: boolean) => void;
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
  onModalOpenChange,
}) => {
  const [isSettingsMenuOpen, setIsSettingsMenuOpen] = useState(false);
  const [isModeModalOpen, setIsModeModalOpen] = useState(false);

  useEffect(() => {
    if (onModalOpenChange) {
      onModalOpenChange(isSettingsMenuOpen || isModeModalOpen);
    }
  }, [isSettingsMenuOpen, isModeModalOpen, onModalOpenChange]);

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
        return 'Press any key to start the train!';
      case 'ENGINE_ENTERING':
        return 'Choo choo! Here comes the engine!';
      case 'WAITING_FOR_CART':
        return `Press any key to add ${itemLabel} (${activeCarts.length} / ${targetCartCount})!`;
      case 'CART_ENTERING':
        if (gameMode === 'alphabets') return 'A new alphabet letter is rolling in!';
        if (gameMode === 'vehicles') return 'A cool new vehicle is arriving!';
        return 'A new animal friend is arriving!';
      case 'TRAIN_READY':
        return `All ${targetCartCount} carts are loaded! Press any key to roll out!`;
      case 'TRAIN_DEPARTING':
        return 'Bye bye train! Choo choo!';
      default:
        return 'Press any key!';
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
      <FloatingGameHUD
        theme="amber"
        gameTitle="Train Game"
        gameEmoji="🚂"
        statusText={getPromptText()}
        showCounter={!isTourMode}
        counterIcon={badge.icon}
        counterLabel={badge.label}
        pickedCount={cycleProgress.pickedCount}
        totalCount={cycleProgress.totalCount}
        counterTooltip="Every cart in this mode is picked without repeating until the entire collection has visited!"
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
        onReset={onReset}
        onBackToHub={onBackToHub}
        onMenuOpenChange={setIsSettingsMenuOpen}
        trainExtras={{
          isTourMode,
          isTourPaused,
          onOpenModes: () => setIsModeModalOpen(true),
          onOpenConfigure: onOpenSettings,
          onStartTour,
          onEndTour,
          onToggleTourPause,
        }}
      />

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
