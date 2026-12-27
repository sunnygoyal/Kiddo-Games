import React, { useEffect, useState } from 'react';
import {
  Settings,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  RotateCcw,
  Home,
  X,
  LayoutGrid,
  SlidersHorizontal,
  Compass,
  Square,
  Pause,
  Play,
} from 'lucide-react';

export type HudTheme = 'amber' | 'emerald' | 'rose';

interface ThemeStyles {
  bannerBg: string;
  bannerBorder: string;
  bannerText: string;
  counterBg: string;
  counterBorder: string;
  counterText: string;
  counterNum: string;
  counterDivider: string;
  settingsBtn: string;
  fullscreenBtn: string;
  modalBorder: string;
  modalHeaderBg: string;
  modalHeaderBorder: string;
  modalTitle: string;
  modalCloseHover: string;
  actionNeutral: string;
  actionPrimary: string;
  soundOn: string;
  soundOff: string;
  focusRing: string;
}

const THEME_STYLES: Record<HudTheme, ThemeStyles> = {
  amber: {
    bannerBg: 'bg-white/90',
    bannerBorder: 'border-amber-300',
    bannerText: 'text-amber-950',
    counterBg: 'bg-amber-50/92',
    counterBorder: 'border-amber-300',
    counterText: 'text-amber-900',
    counterNum: 'text-amber-950',
    counterDivider: 'text-amber-500',
    settingsBtn:
      'bg-white/92 hover:bg-amber-50 border-amber-300 text-amber-950 shadow-lg',
    fullscreenBtn:
      'bg-amber-500 hover:bg-amber-600 border-amber-600 text-white shadow-lg',
    modalBorder: 'border-amber-300',
    modalHeaderBg: 'from-amber-100 via-amber-50 to-orange-100',
    modalHeaderBorder: 'border-amber-200',
    modalTitle: 'text-amber-950',
    modalCloseHover: 'hover:bg-amber-200/70 text-amber-900',
    actionNeutral:
      'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-950',
    actionPrimary:
      'bg-amber-500 hover:bg-amber-600 border-amber-600 text-white',
    soundOn: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-900',
    soundOff: 'bg-stone-100 hover:bg-stone-200 border-stone-300 text-stone-600',
    focusRing: 'focus-visible:ring-4 focus-visible:ring-amber-400/70 focus-visible:outline-none',
  },
  emerald: {
    bannerBg: 'bg-white/90',
    bannerBorder: 'border-emerald-300',
    bannerText: 'text-emerald-950',
    counterBg: 'bg-emerald-50/92',
    counterBorder: 'border-emerald-300',
    counterText: 'text-emerald-900',
    counterNum: 'text-emerald-950',
    counterDivider: 'text-emerald-500',
    settingsBtn:
      'bg-white/92 hover:bg-emerald-50 border-emerald-300 text-emerald-950 shadow-lg',
    fullscreenBtn:
      'bg-emerald-500 hover:bg-emerald-600 border-emerald-600 text-white shadow-lg',
    modalBorder: 'border-emerald-300',
    modalHeaderBg: 'from-emerald-100 via-emerald-50 to-teal-100',
    modalHeaderBorder: 'border-emerald-200',
    modalTitle: 'text-emerald-950',
    modalCloseHover: 'hover:bg-emerald-200/70 text-emerald-900',
    actionNeutral:
      'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950',
    actionPrimary:
      'bg-emerald-500 hover:bg-emerald-600 border-emerald-600 text-white',
    soundOn: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-900',
    soundOff: 'bg-stone-100 hover:bg-stone-200 border-stone-300 text-stone-600',
    focusRing: 'focus-visible:ring-4 focus-visible:ring-emerald-400/70 focus-visible:outline-none',
  },
  rose: {
    bannerBg: 'bg-white/90',
    bannerBorder: 'border-rose-300',
    bannerText: 'text-rose-950',
    counterBg: 'bg-rose-50/92',
    counterBorder: 'border-rose-300',
    counterText: 'text-rose-900',
    counterNum: 'text-rose-950',
    counterDivider: 'text-rose-500',
    settingsBtn:
      'bg-white/92 hover:bg-rose-50 border-rose-300 text-rose-950 shadow-lg',
    fullscreenBtn:
      'bg-rose-500 hover:bg-rose-600 border-rose-600 text-white shadow-lg',
    modalBorder: 'border-rose-300',
    modalHeaderBg: 'from-rose-100 via-rose-50 to-orange-100',
    modalHeaderBorder: 'border-rose-200',
    modalTitle: 'text-rose-950',
    modalCloseHover: 'hover:bg-rose-200/70 text-rose-900',
    actionNeutral:
      'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950',
    actionPrimary:
      'bg-rose-500 hover:bg-rose-600 border-rose-600 text-white',
    soundOn: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-900',
    soundOff: 'bg-stone-100 hover:bg-stone-200 border-stone-300 text-stone-600',
    focusRing: 'focus-visible:ring-4 focus-visible:ring-rose-400/70 focus-visible:outline-none',
  },
};

export interface TrainSettingsExtras {
  isTourMode: boolean;
  isTourPaused: boolean;
  onOpenModes: () => void;
  onOpenConfigure: () => void;
  onStartTour: () => void;
  onEndTour: () => void;
  onToggleTourPause?: () => void;
}

export interface FloatingGameHUDProps {
  theme: HudTheme;
  gameTitle: string;
  gameEmoji: string;
  statusText: string;
  showCounter?: boolean;
  counterIcon: string;
  counterLabel: string;
  pickedCount: number;
  totalCount: number;
  counterTooltip?: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onReset: () => void;
  onBackToHub?: () => void;
  trainExtras?: TrainSettingsExtras;
  onMenuOpenChange?: (isOpen: boolean) => void;
}

export const FloatingGameHUD: React.FC<FloatingGameHUDProps> = ({
  theme,
  gameTitle,
  gameEmoji,
  statusText,
  showCounter = true,
  counterIcon,
  counterLabel,
  pickedCount,
  totalCount,
  counterTooltip,
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
  onReset,
  onBackToHub,
  trainExtras,
  onMenuOpenChange,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const styles = THEME_STYLES[theme];

  const updateMenuOpen = (open: boolean) => {
    setIsMenuOpen(open);
    if (onMenuOpenChange) onMenuOpenChange(open);
  };

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        updateMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isMenuOpen]);

  const isCycleComplete = totalCount > 0 && pickedCount === totalCount;

  return (
    <>
      {/* Top-center: Two floating rounded-rect banners (Status Text + Counter) */}
      <div
        data-hud-overlay
        className="pointer-events-none absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-[calc(100vw-200px)] sm:max-w-[calc(100vw-340px)] px-1"
      >
        {/* Banner 1: Status Text */}
        <div
          className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-2xl border-2 backdrop-blur-md shadow-lg font-semibold text-xs sm:text-sm md:text-base text-center leading-tight max-w-full ${styles.bannerBg} ${styles.bannerBorder} ${styles.bannerText}`}
        >
          <span className="line-clamp-1">{statusText}</span>
        </div>

        {/* Banner 2: Collection Counter */}
        {showCounter && (
          <div
            title={counterTooltip}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl border-2 backdrop-blur-md shadow-lg font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
              isCycleComplete
                ? 'bg-amber-300/95 border-amber-500 text-amber-950 animate-pulse'
                : `${styles.counterBg} ${styles.counterBorder} ${styles.counterText}`
            }`}
          >
            <span className="text-sm sm:text-base leading-none">
              {isCycleComplete ? '🌟' : counterIcon}
            </span>
            <span>{counterLabel}</span>
            <span className={`font-mono font-black text-sm sm:text-base ${styles.counterNum}`}>
              {pickedCount}
            </span>
            <span className={isCycleComplete ? 'text-amber-700' : styles.counterDivider}>/</span>
            <span className={`font-mono font-black text-sm sm:text-base ${styles.counterNum}`}>
              {totalCount}
            </span>
          </div>
        )}
      </div>

      {/* Top-right: Only two floating buttons — Settings and Full screen */}
      <div
        data-hud-overlay
        className="absolute top-3 sm:top-4 right-3 sm:right-6 z-40 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            updateMenuOpen(true);
          }}
          title="Settings"
          aria-label="Settings"
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl border-2 backdrop-blur-md font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer ${styles.settingsBtn} ${styles.focusRing}`}
        >
          <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">Settings</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFullscreen();
          }}
          title={isFullscreen ? 'Exit Full screen' : 'Full screen'}
          aria-label={isFullscreen ? 'Exit Full screen' : 'Full screen'}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl border-2 font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer ${styles.fullscreenBtn} ${styles.focusRing}`}
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <Maximize className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
          <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Full screen'}</span>
        </button>
      </div>

      {/* Settings Popup Modal */}
      {isMenuOpen && (
        <div
          data-hud-overlay
          role="dialog"
          aria-modal="true"
          aria-label={`${gameTitle} Settings`}
          onClick={(e) => {
            e.stopPropagation();
            updateMenuOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm animate-fade-in cursor-default"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md bg-white rounded-3xl shadow-2xl border-4 ${styles.modalBorder} overflow-hidden`}
          >
            {/* Header */}
            <div
              className={`flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r ${styles.modalHeaderBg} border-b ${styles.modalHeaderBorder}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl leading-none">{gameEmoji}</span>
                <div>
                  <h2
                    className={`text-lg sm:text-xl font-black font-['Fredoka'] tracking-wide ${styles.modalTitle}`}
                  >
                    {gameTitle} Settings
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => updateMenuOpen(false)}
                title="Close"
                aria-label="Close settings"
                className={`p-2 rounded-full transition-colors cursor-pointer ${styles.modalCloseHover} ${styles.focusRing}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body: Controller-friendly large buttons */}
            <div className="p-5 sm:p-6 space-y-3">
              {/* Train-only extra options: Modes, Configure, Tour */}
              {trainExtras && (
                <div className="grid grid-cols-1 gap-3 pb-3 border-b border-slate-200">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        updateMenuOpen(false);
                        trainExtras.onOpenModes();
                      }}
                      className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.actionNeutral} ${styles.focusRing}`}
                    >
                      <LayoutGrid className="w-5 h-5" />
                      <span>Modes</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        updateMenuOpen(false);
                        trainExtras.onOpenConfigure();
                      }}
                      className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.actionNeutral} ${styles.focusRing}`}
                    >
                      <SlidersHorizontal className="w-5 h-5" />
                      <span>Configure</span>
                    </button>
                  </div>

                  {!trainExtras.isTourMode ? (
                    <button
                      type="button"
                      onClick={() => {
                        updateMenuOpen(false);
                        trainExtras.onStartTour();
                      }}
                      className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 border-emerald-600 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.focusRing}`}
                    >
                      <Compass className="w-5 h-5" />
                      <span>Tour</span>
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (trainExtras.onToggleTourPause) {
                            trainExtras.onToggleTourPause();
                          }
                          updateMenuOpen(false);
                        }}
                        className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.actionNeutral} ${styles.focusRing}`}
                      >
                        {trainExtras.isTourPaused ? (
                          <Play className="w-5 h-5 fill-current" />
                        ) : (
                          <Pause className="w-5 h-5 fill-current" />
                        )}
                        <span>{trainExtras.isTourPaused ? 'Resume' : 'Pause'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          updateMenuOpen(false);
                          trainExtras.onEndTour();
                        }}
                        className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 border-rose-600 bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.focusRing}`}
                      >
                        <Square className="w-4 h-4 fill-current" />
                        <span>End Tour</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Shared Options for ALL games: Sound, Reset, Home, Close */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onToggleSound()}
                  className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${
                    soundEnabled ? styles.soundOn : styles.soundOff
                  } ${styles.focusRing}`}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-5 h-5" />
                  ) : (
                    <VolumeX className="w-5 h-5" />
                  )}
                  <span>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    updateMenuOpen(false);
                    onReset();
                  }}
                  className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.actionNeutral} ${styles.focusRing}`}
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Reset</span>
                </button>

                {onBackToHub && (
                  <button
                    type="button"
                    onClick={() => {
                      updateMenuOpen(false);
                      onBackToHub();
                    }}
                    className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${styles.actionNeutral} ${styles.focusRing}`}
                  >
                    <Home className="w-5 h-5" />
                    <span>Home</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => updateMenuOpen(false)}
                  className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 cursor-pointer shadow-sm ${
                    onBackToHub ? '' : 'col-span-2'
                  } ${styles.actionPrimary} ${styles.focusRing}`}
                >
                  <X className="w-5 h-5" />
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
