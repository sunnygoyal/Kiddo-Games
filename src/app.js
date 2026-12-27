/**
 * Toddler Train Game - Main Application Controller
 * Pure standard JavaScript (Zero React, Zero TypeScript)
 */

import { MAX_CARTS, GAME_MODES, GAME_STAGES } from './types.js';
import {
  TRAIN_SPEED_PX_PER_SEC,
  getTrackYPx,
  getTrackAnglePx,
  getTrackSpanInfo,
} from './utils/trackCurve.js';
import {
  getAudioContext,
  setSoundEnabled,
  isSoundEnabled,
  playTrainWhistle,
  playCouplingSound,
  playSingleChug,
  playAnimalSound,
  playSynthesizedAnimalSound,
  playSynthesizedAlphabetNote,
  playSynthesizedVehicleSound,
  speakAlphabet,
  speakVehicle,
  playDayNightChime,
  startRainSound,
  stopRainSound,
  playAirplaneSound,
  playHelicopterSound,
  playBirdsSound,
  preloadAnimalSounds,
} from './utils/audio.js';
import {
  getRandomAnimal,
  ANIMAL_LIST,
  getAnimalCycleProgress,
  resetAnimalCycle,
} from './data/animals.js';
import {
  ALPHABET_LIST,
  getAlphabetCycleProgress,
  getAlphabetRunTargetCount,
  getOrderedAlphabet,
  resetAlphabetCycle,
} from './data/alphabets.js';
import {
  getRandomVehicle,
  VEHICLE_LIST,
  getVehicleCycleProgress,
  resetVehicleCycle,
} from './data/vehicles.js';

import { renderNatureBackground } from './components/NatureBackground.js';
import { renderTrackLayer } from './components/TrackLayer.js';
import { renderTunnelBack, renderTunnelFront } from './components/TunnelPortal.js';
import { renderTrainEngine } from './components/TrainEngine.js';
import { renderTrainCart } from './components/TrainCart.js';
import { renderSmokeLayer } from './components/SmokeParticle.js';
import { renderGameHUD } from './components/GameHUD.js';
import { renderSettingsModal } from './components/SettingsModal.js';
import { renderGameModeModal } from './components/GameModeModal.js';
import { icons } from './components/icons.js';

function getInitialGameMode() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('toddler_train_game_mode');
      if (saved === 'animals' || saved === 'alphabets' || saved === 'vehicles') {
        return saved;
      }
    }
  } catch {}
  return 'animals';
}

function getInitialTrainSpeed() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('toddler_train_speed');
      if (saved) {
        const val = parseInt(saved, 10);
        if (!isNaN(val) && val >= 100 && val <= 800) return val;
      }
    }
  } catch {}
  return 300;
}

function getInitialTrackLength() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('toddler_train_track_length');
      if (saved) {
        const val = parseInt(saved, 10);
        if (!isNaN(val) && val >= 40 && val <= 100) return val;
      }
    }
  } catch {}
  return 100;
}

export function getTrainScale(width, height, _trackLengthPercent = 100) {
  const margin = Math.max(16, width * 0.03);
  const availableWidth = width - margin * 2;
  const scaleByWidth = availableWidth / 1820;
  const scaleByHeight = (height * 0.36) / 160;
  return Math.min(1.0, Math.max(0.18, Math.min(scaleByWidth, scaleByHeight)));
}

export function getEngineTargetX(width, scale, trackLengthPercent = 100) {
  const { rightEntranceX } = getTrackSpanInfo(width, trackLengthPercent);
  const rightMargin = Math.max(16, width * 0.02) + 16;
  const engineHalfWidth = 110 * scale;
  return rightEntranceX - rightMargin - engineHalfWidth;
}

export class ToddlerTrainApp {
  constructor(rootElement) {
    this.root = rootElement;

    // Game state
    this.gameMode = getInitialGameMode();
    this.gameStage = GAME_STAGES.WAITING_FOR_ENGINE;
    this.trainSpeed = getInitialTrainSpeed();
    this.trackLengthPercent = getInitialTrackLength();

    this.soundEnabled = true;
    this.isFullscreen = false;
    this.isNightMode = false;
    this.isRaining = false;

    this.isSettingsOpen = false;
    this.isModeModalOpen = false;

    this.alphabetRunIndex = 0;
    this.pendingModeChange = null;

    // Tour mode state
    this.isTourMode = false;
    this.isTourPaused = false;
    this.tourEnding = false;
    this.tourPending = false;
    this.tourNextIdx = 0;

    // Animation physics state
    this.engine = {
      active: false,
      x: -260,
      targetX: 0,
      isMoving: false,
    };
    this.carts = [];
    this.isDeparting = false;
    this.isBusy = false;

    // Particles & Flyers
    this.smokes = [];
    this.smokeIdCounter = 0;
    this.lastSmokeTime = 0;
    this.lastChugTime = 0;

    this.flyers = [];
    this.flyerTimeouts = new Map();

    // DOM references cache
    this.engineEl = null;
    this.cartElements = new Map();

    // Window size
    this.windowWidth = window.innerWidth || 1200;
    this.windowHeight = window.innerHeight || 800;

    // Animation frame handle
    this.animFrameId = null;
    this.lastFrameTime = null;
    this.smokeIntervalId = null;

    this.init();
  }

  init() {
    preloadAnimalSounds();

    // Render base skeleton
    this.render();

    // Attach listeners
    this.bindEvents();

    // Start requestAnimationFrame physics loop
    this.startLoop();

    // Start smoke floating update interval
    this.smokeIntervalId = setInterval(() => {
      this.updateSmokeParticles();
    }, 45);
  }

  getModeProgress() {
    if (this.gameMode === 'alphabets') {
      return getAlphabetCycleProgress(this.alphabetRunIndex, this.carts.length);
    }
    if (this.gameMode === 'vehicles') {
      return getVehicleCycleProgress();
    }
    return getAnimalCycleProgress();
  }

  getTargetCartCount() {
    return this.gameMode === 'alphabets'
      ? getAlphabetRunTargetCount(this.alphabetRunIndex)
      : MAX_CARTS;
  }

  render() {
    const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
    const { tunnelWidthPx } = getTrackSpanInfo(this.windowWidth, this.trackLengthPercent);
    const leftTunnelTrackY = getTrackYPx(
      tunnelWidthPx,
      this.windowWidth,
      this.windowHeight,
      this.trackLengthPercent
    );
    const rightTunnelTrackY = getTrackYPx(
      this.windowWidth - tunnelWidthPx,
      this.windowWidth,
      this.windowHeight,
      this.trackLengthPercent
    );

    const cycleProgress = this.getModeProgress();
    const targetCartCount = this.getTargetCartCount();

    // Build complete HTML layout
    this.root.innerHTML = `
      <div
        id="game-viewport"
        class="relative w-screen h-screen overflow-hidden flex flex-col justify-between select-none cursor-pointer transition-colors duration-1000 ${
          this.isNightMode ? 'bg-[#070B19]' : 'bg-sky-200'
        }"
        style="touch-action: manipulation;"
      >
        <!-- Top HUD -->
        <div id="hud-container">
          ${renderGameHUD({
            gameStage: this.gameStage,
            gameMode: this.gameMode,
            activeCartsCount: this.carts.length,
            targetCartCount,
            soundEnabled: this.soundEnabled,
            isFullscreen: this.isFullscreen,
            isTourMode: this.isTourMode,
            isTourPaused: this.isTourPaused,
            tourEnding: this.tourEnding,
            cycleProgress,
          })}
        </div>

        <!-- Tour Paused Floating Indicator -->
        <div
          id="tour-paused-pill"
          class="${this.isTourMode && this.isTourPaused ? 'flex' : 'hidden'} absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 z-40 bg-amber-950/85 backdrop-blur-md text-white px-5 sm:px-6 py-2.5 rounded-full shadow-2xl border-2 border-amber-400 items-center gap-2.5 sm:gap-3 cursor-pointer hover:bg-amber-900 transition-all active:scale-95 animate-pulse select-none"
        >
          ${icons.pause('w-4 sm:w-5 h-4 sm:h-5 text-amber-300 fill-current')}
          <span class="font-['Fredoka'] font-black text-sm sm:text-base tracking-wide">
            Tour Paused
          </span>
          <span class="text-[11px] sm:text-xs text-amber-200 bg-amber-900/80 px-2 py-0.5 rounded-full border border-amber-500/40">
            Press Spacebar to resume
          </span>
        </div>

        <!-- Nature Background -->
        <div id="nature-background-container">
          ${renderNatureBackground({
            isNight: this.isNightMode,
            isRaining: this.isRaining,
            flyers: this.flyers,
          })}
        </div>

        <!-- Behind-Train Tunnel Backings -->
        <div id="tunnel-back-layer" class="pointer-events-none">
          ${
            tunnelWidthPx > 8
              ? `
                ${renderTunnelBack({
                  side: 'left',
                  widthPx: tunnelWidthPx,
                  trackY: leftTunnelTrackY,
                  screenHeight: this.windowHeight,
                  trainScale: scale,
                })}
                ${renderTunnelBack({
                  side: 'right',
                  widthPx: tunnelWidthPx,
                  trackY: rightTunnelTrackY,
                  screenHeight: this.windowHeight,
                  trainScale: scale,
                })}
              `
              : ''
          }
        </div>

        <!-- Track Layer (Rails, ties, ballast) -->
        <div id="track-layer-container">
          ${renderTrackLayer(this.trackLengthPercent, 'absolute inset-0 w-full h-full z-[10] pointer-events-none select-none')}
        </div>

        <!-- Smoke Layer -->
        <div id="smoke-layer-container">
          ${renderSmokeLayer(this.smokes)}
        </div>

        <!-- Train Playfield (Engine & Carts) -->
        <div id="train-playfield" class="absolute inset-0 pointer-events-none overflow-hidden z-15">
          <!-- Engine Container -->
          <div
            id="engine-unit"
            class="absolute top-0 left-0 pointer-events-auto will-change-transform ${
              this.engine.active ? 'block' : 'hidden'
            }"
            style="transform-origin: 50% 95%;"
          >
            ${renderTrainEngine(this.engine.isMoving, this.isNightMode)}
          </div>

          <!-- Carts Container -->
          <div id="carts-container" class="absolute inset-0 pointer-events-none">
            ${this.renderCartsMarkup()}
          </div>
        </div>

        <!-- In-Front Tunnel Front Portals -->
        <div id="tunnel-front-layer" class="pointer-events-none">
          ${
            tunnelWidthPx > 8
              ? `
                ${renderTunnelFront({
                  side: 'left',
                  widthPx: tunnelWidthPx,
                  trackY: leftTunnelTrackY,
                  screenHeight: this.windowHeight,
                  trainScale: scale,
                })}
                ${renderTunnelFront({
                  side: 'right',
                  widthPx: tunnelWidthPx,
                  trackY: rightTunnelTrackY,
                  screenHeight: this.windowHeight,
                  trainScale: scale,
                })}
              `
              : ''
          }
        </div>

        <!-- Settings Modal -->
        <div id="settings-modal-wrapper">
          ${renderSettingsModal(this.isSettingsOpen, this.trainSpeed, this.trackLengthPercent)}
        </div>

        <!-- Mode Modal -->
        <div id="mode-modal-wrapper">
          ${renderGameModeModal(this.isModeModalOpen, this.gameMode)}
        </div>
      </div>
    `;

    // Cache elements
    this.engineEl = document.getElementById('engine-unit');
    this.updateCartElementsCache();
  }

  renderCartsMarkup() {
    return this.carts
      .map((cart) => {
        return `
          <div
            id="${cart.id}"
            class="train-cart-unit absolute top-0 left-0 pointer-events-auto will-change-transform"
            style="transform-origin: 50% 95%;"
          >
            ${renderTrainCart(cart, cart.isMoving, cart.isBouncing, cart.celebrating)}
          </div>
        `;
      })
      .join('');
  }

  updateCartElementsCache() {
    this.cartElements.clear();
    for (const cart of this.carts) {
      const el = document.getElementById(cart.id);
      if (el) {
        this.cartElements.set(cart.id, el);
      }
    }
  }

  updateHUD() {
    const hudContainer = document.getElementById('hud-container');
    if (hudContainer) {
      hudContainer.innerHTML = renderGameHUD({
        gameStage: this.gameStage,
        gameMode: this.gameMode,
        activeCartsCount: this.carts.length,
        targetCartCount: this.getTargetCartCount(),
        soundEnabled: this.soundEnabled,
        isFullscreen: this.isFullscreen,
        isTourMode: this.isTourMode,
        isTourPaused: this.isTourPaused,
        tourEnding: this.tourEnding,
        cycleProgress: this.getModeProgress(),
      });
    }

    const pill = document.getElementById('tour-paused-pill');
    if (pill) {
      if (this.isTourMode && this.isTourPaused) {
        pill.classList.remove('hidden');
        pill.classList.add('flex');
      } else {
        pill.classList.add('hidden');
        pill.classList.remove('flex');
      }
    }
  }

  updateModals() {
    const settingsWrapper = document.getElementById('settings-modal-wrapper');
    if (settingsWrapper) {
      settingsWrapper.innerHTML = renderSettingsModal(
        this.isSettingsOpen,
        this.trainSpeed,
        this.trackLengthPercent
      );
    }

    const modeWrapper = document.getElementById('mode-modal-wrapper');
    if (modeWrapper) {
      modeWrapper.innerHTML = renderGameModeModal(this.isModeModalOpen, this.gameMode);
    }
  }

  updateCartsDom() {
    const container = document.getElementById('carts-container');
    if (container) {
      container.innerHTML = this.renderCartsMarkup();
      this.updateCartElementsCache();
    }
  }

  updateSmokeParticles() {
    if (this.smokes.length === 0) return;
    const isFast = this.isDeparting || this.isTourMode;
    const xDelta = isFast ? 5 : 1;

    this.smokes = this.smokes
      .map((s) => ({
        ...s,
        y: s.y - 3,
        x: s.x - xDelta,
        scale: s.scale + 0.045,
        opacity: s.opacity - 0.03,
      }))
      .filter((s) => s.opacity > 0);

    const smokeLayer = document.getElementById('smoke-layer-container');
    if (smokeLayer) {
      smokeLayer.innerHTML = renderSmokeLayer(this.smokes);
    }
  }

  spawnSmokeAtStack(xOffset = 0, yOffset = 0) {
    if (!this.engine.active) return;
    const stackEl = document.getElementById('smokestack-tip');
    if (stackEl) {
      const rect = stackEl.getBoundingClientRect();
      const smokeX = rect.left + rect.width / 2 + xOffset;
      const smokeY = rect.top + rect.height / 2 + yOffset;

      const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
      const newSmoke = {
        id: ++this.smokeIdCounter,
        x: smokeX,
        y: smokeY,
        scale: 0.55 * scale,
        opacity: 0.85,
      };

      this.smokes = [...this.smokes.slice(-24), newSmoke];
      const smokeLayer = document.getElementById('smoke-layer-container');
      if (smokeLayer) {
        smokeLayer.innerHTML = renderSmokeLayer(this.smokes);
      }
    }
  }

  bindEvents() {
    // Window Resize
    window.addEventListener('resize', () => {
      this.windowWidth = window.innerWidth;
      this.windowHeight = window.innerHeight;

      if (!this.isTourMode) {
        const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
        const target = getEngineTargetX(this.windowWidth, scale, this.trackLengthPercent);
        const spacing = 200 * scale;

        this.engine.targetX = target;
        if (!this.engine.isMoving && this.engine.active) {
          this.engine.x = target;
        }

        for (let i = 0; i < this.carts.length; i++) {
          const cartTarget = target - (i + 1) * spacing;
          this.carts[i].targetX = cartTarget;
          if (!this.carts[i].isMoving && !this.isDeparting) {
            this.carts[i].x = cartTarget;
          }
        }
      }

      this.render();
    });

    // Fullscreen change
    document.addEventListener('fullscreenchange', () => {
      this.isFullscreen = Boolean(document.fullscreenElement);
      this.updateHUD();
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
      if (this.isSettingsOpen || this.isModeModalOpen) return;

      if (e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (this.isTourMode) {
          this.toggleTourPause();
          return;
        }
      }

      this.advanceGame();
    });

    // Delegated click on the viewport
    this.root.addEventListener('click', (e) => {
      this.handleClick(e);
    });

    // Double click sky for flyers
    this.root.addEventListener('dblclick', (e) => {
      const target = e.target;
      if (target.closest('header') || target.closest('button') || target.closest('[role="dialog"]') || target.closest('#settings-modal-container') || target.closest('#mode-modal-container')) {
        return;
      }
      this.spawnRandomSkyFlyer();
    });

    // Input slider events (input and change)
    this.root.addEventListener('input', (e) => {
      if (e.target.id === 'speed-range-slider') {
        this.setSpeed(parseInt(e.target.value, 10));
      } else if (e.target.id === 'track-length-slider') {
        this.setTrackLength(parseInt(e.target.value, 10));
      }
    });
  }

  handleClick(e) {
    const target = e.target;

    // 1. Settings Modal Controls
    if (target.closest('#btn-open-settings')) {
      e.stopPropagation();
      this.isSettingsOpen = true;
      this.updateModals();
      return;
    }
    if (target.closest('#btn-close-settings-modal') || target.closest('#btn-save-settings') || target.id === 'settings-modal-backdrop') {
      e.stopPropagation();
      this.isSettingsOpen = false;
      this.updateModals();
      return;
    }
    if (target.closest('#btn-reset-settings-defaults')) {
      e.stopPropagation();
      this.setSpeed(300);
      this.setTrackLength(100);
      this.updateModals();
      return;
    }
    const speedBtn = target.closest('[data-speed-preset]');
    if (speedBtn) {
      e.stopPropagation();
      this.setSpeed(parseInt(speedBtn.dataset.speedPreset, 10));
      this.updateModals();
      return;
    }
    const trackBtn = target.closest('[data-track-preset]');
    if (trackBtn) {
      e.stopPropagation();
      this.setTrackLength(parseInt(trackBtn.dataset.trackPreset, 10));
      this.updateModals();
      return;
    }

    // 2. Mode Modal Controls
    if (target.closest('#btn-open-mode-menu')) {
      e.stopPropagation();
      this.isModeModalOpen = true;
      this.updateModals();
      return;
    }
    if (target.closest('#btn-close-mode-modal') || target.id === 'mode-modal-backdrop') {
      e.stopPropagation();
      this.isModeModalOpen = false;
      this.updateModals();
      return;
    }
    const modeSelectCard = target.closest('[data-select-mode]');
    if (modeSelectCard) {
      e.stopPropagation();
      const mode = modeSelectCard.dataset.selectMode;
      this.isModeModalOpen = false;
      this.updateModals();
      this.changeGameMode(mode);
      return;
    }

    // 3. Tab mode buttons on header
    const switchModeBtn = target.closest('[data-switch-mode]');
    if (switchModeBtn) {
      e.stopPropagation();
      const mode = switchModeBtn.dataset.switchMode;
      this.changeGameMode(mode);
      return;
    }

    // 4. Tour Buttons
    if (target.closest('#btn-start-tour')) {
      e.stopPropagation();
      this.startTour();
      return;
    }
    if (target.closest('#btn-end-tour')) {
      e.stopPropagation();
      this.endTour();
      return;
    }
    if (target.closest('#btn-toggle-tour-pause') || target.closest('#tour-paused-pill')) {
      e.stopPropagation();
      this.toggleTourPause();
      return;
    }

    // 5. Sound toggle
    if (target.closest('#btn-toggle-sound')) {
      e.stopPropagation();
      this.toggleSound();
      return;
    }

    // 6. User Reset
    if (target.closest('#btn-user-reset')) {
      e.stopPropagation();
      this.userReset();
      return;
    }

    // 7. Fullscreen toggle
    if (target.closest('#btn-toggle-fullscreen')) {
      e.stopPropagation();
      this.toggleFullscreen();
      return;
    }

    // 8. Sun / Moon Day-Night Toggle
    if (target.closest('#celestial-toggle-btn') || target.closest('[title*="switch to Day"]') || target.closest('[title*="switch to Night"]')) {
      e.stopPropagation();
      this.toggleNightMode();
      return;
    }

    // 9. Rain Cloud Toggle
    if (target.closest('#rain-toggle-btn') || target.closest('[title*="Rain"]')) {
      e.stopPropagation();
      this.toggleRain();
      return;
    }

    // 10. Engine Whistle
    if (target.closest('#train-engine-element') || target.closest('#engine-unit')) {
      e.stopPropagation();
      playTrainWhistle(false);
      return;
    }

    // 11. Individual Cart Clicks
    const cartUnit = target.closest('.train-cart-unit');
    if (cartUnit) {
      e.stopPropagation();
      const cartId = cartUnit.id;
      const cart = this.carts.find((c) => c.id === cartId);
      if (cart) {
        this.triggerCartInteraction(cart);
      }
      return;
    }

    // 12. Ignore clicks on headers, dialogs, sliders
    if (target.closest('header') || target.closest('button') || target.closest('[role="dialog"]') || this.isSettingsOpen || this.isModeModalOpen) {
      return;
    }

    // 13. Screen Tap advances the train
    if (this.isTourMode) {
      if (this.isTourPaused) {
        this.toggleTourPause();
      }
      return;
    }

    this.advanceGame();
  }

  triggerCartInteraction(cart) {
    cart.celebrating = true;
    this.updateCartsDom();

    if (cart.item.type === 'alphabet') {
      playSynthesizedAlphabetNote(cart.item.data.soundType);
      speakAlphabet(cart.item.data.letter, cart.item.data.word);
    } else if (cart.item.type === 'vehicle') {
      playSynthesizedVehicleSound(cart.item.data.soundType);
      speakVehicle(cart.item.data.name);
    } else {
      playAnimalSound(cart.item.data.soundType, cart.item.data.soundUrl, cart.item.data.id);
    }

    setTimeout(() => {
      cart.celebrating = false;
      this.updateCartsDom();
    }, 900);
  }

  toggleNightMode() {
    this.isNightMode = !this.isNightMode;
    playDayNightChime(this.isNightMode);
    const viewport = document.getElementById('game-viewport');
    if (viewport) {
      if (this.isNightMode) {
        viewport.classList.remove('bg-sky-200');
        viewport.classList.add('bg-[#070B19]');
      } else {
        viewport.classList.remove('bg-[#070B19]');
        viewport.classList.add('bg-sky-200');
      }
    }

    // Update nature background & engine headlight
    const bgContainer = document.getElementById('nature-background-container');
    if (bgContainer) {
      bgContainer.innerHTML = renderNatureBackground({
        isNight: this.isNightMode,
        isRaining: this.isRaining,
        flyers: this.flyers,
      });
    }

    if (this.engineEl) {
      this.engineEl.innerHTML = renderTrainEngine(this.engine.isMoving, this.isNightMode);
    }
  }

  toggleRain() {
    this.isRaining = !this.isRaining;
    if (this.isRaining) {
      startRainSound();
    } else {
      stopRainSound();
    }

    const bgContainer = document.getElementById('nature-background-container');
    if (bgContainer) {
      bgContainer.innerHTML = renderNatureBackground({
        isNight: this.isNightMode,
        isRaining: this.isRaining,
        flyers: this.flyers,
      });
    }
  }

  spawnRandomSkyFlyer() {
    const flyerTypes = ['airplane', 'helicopter', 'birds'];
    const randomType = flyerTypes[Math.floor(Math.random() * flyerTypes.length)];
    const id = Date.now();
    const topPercent = 12 + Math.random() * 12;

    const newFlyer = { id, type: randomType, topPercent };
    this.flyers.push(newFlyer);

    if (randomType === 'airplane') {
      playAirplaneSound();
    } else if (randomType === 'helicopter') {
      playHelicopterSound();
    } else {
      playBirdsSound();
    }

    // Re-render nature background with flyer
    const bgContainer = document.getElementById('nature-background-container');
    if (bgContainer) {
      bgContainer.innerHTML = renderNatureBackground({
        isNight: this.isNightMode,
        isRaining: this.isRaining,
        flyers: this.flyers,
      });
    }

    const timeout = setTimeout(() => {
      this.flyers = this.flyers.filter((f) => f.id !== id);
      this.flyerTimeouts.delete(id);
      if (bgContainer) {
        bgContainer.innerHTML = renderNatureBackground({
          isNight: this.isNightMode,
          isRaining: this.isRaining,
          flyers: this.flyers,
        });
      }
    }, 4600);

    this.flyerTimeouts.set(id, timeout);
  }

  setSpeed(speed) {
    this.trainSpeed = speed;
    try {
      window.localStorage?.setItem('toddler_train_speed', speed.toString());
    } catch {}
  }

  setTrackLength(percent) {
    this.trackLengthPercent = percent;
    try {
      window.localStorage?.setItem('toddler_train_track_length', percent.toString());
    } catch {}

    if (!this.isTourMode) {
      const scale = getTrainScale(this.windowWidth, this.windowHeight, percent);
      const target = getEngineTargetX(this.windowWidth, scale, percent);
      const spacing = 200 * scale;

      this.engine.targetX = target;
      if (!this.engine.isMoving && this.engine.active) {
        this.engine.x = target;
      }

      for (let i = 0; i < this.carts.length; i++) {
        const cartTarget = target - (i + 1) * spacing;
        this.carts[i].targetX = cartTarget;
        if (!this.carts[i].isMoving && !this.isDeparting) {
          this.carts[i].x = cartTarget;
        }
      }
    }

    this.render();
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    setSoundEnabled(this.soundEnabled);
    this.updateHUD();
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      this.isFullscreen = true;
    } else {
      document.exitFullscreen().catch(() => {});
      this.isFullscreen = false;
    }
    this.updateHUD();
  }

  userReset() {
    resetAnimalCycle();
    resetVehicleCycle();
    resetAlphabetCycle();
    this.alphabetRunIndex = 0;
    this.resetGame(this.gameMode, false);
  }

  resetGame(targetMode, keepProgress = false) {
    const activeMode = targetMode || this.gameMode;
    if (!keepProgress) {
      if (activeMode === 'alphabets') {
        this.alphabetRunIndex = 0;
        resetAlphabetCycle();
      } else if (activeMode === 'vehicles') {
        resetVehicleCycle();
      } else {
        resetAnimalCycle();
      }
    }

    this.isTourMode = false;
    this.isTourPaused = false;
    this.tourEnding = false;
    this.tourPending = false;
    this.pendingModeChange = null;

    const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
    const targetX = getEngineTargetX(this.windowWidth, scale, this.trackLengthPercent);
    const { leftEntranceX } = getTrackSpanInfo(this.windowWidth, this.trackLengthPercent);

    this.engine = {
      active: false,
      x: leftEntranceX - 260,
      targetX,
      isMoving: false,
    };
    this.carts = [];
    this.isDeparting = false;
    this.isBusy = false;

    this.gameStage = GAME_STAGES.WAITING_FOR_ENGINE;

    if (this.engineEl) {
      this.engineEl.classList.add('hidden');
      this.engineEl.innerHTML = renderTrainEngine(false, this.isNightMode);
    }

    this.updateCartsDom();
    this.updateHUD();
  }

  changeGameMode(newMode) {
    if (newMode === this.gameMode && !this.pendingModeChange) return;

    this.gameMode = newMode;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('toddler_train_game_mode', newMode);
      }
    } catch {}

    if (this.isTourMode) {
      this.updateHUD();
      return;
    }

    const hasActiveTrain = this.engine.active || this.carts.length > 0;
    if (hasActiveTrain) {
      this.pendingModeChange = newMode;
      this.isDeparting = true;
      this.isBusy = true;
      this.gameStage = GAME_STAGES.TRAIN_DEPARTING;

      this.engine.isMoving = true;
      for (const cart of this.carts) {
        cart.isMoving = true;
      }

      if (this.engineEl) {
        this.engineEl.innerHTML = renderTrainEngine(true, this.isNightMode);
      }
      this.updateCartsDom();
      this.updateHUD();

      playTrainWhistle(true);
    } else {
      if (newMode === 'alphabets') {
        this.alphabetRunIndex = 0;
      }
      this.resetGame(newMode, true);
    }
  }

  toggleTourPause() {
    if (!this.isTourMode) return;
    this.isTourPaused = !this.isTourPaused;

    this.engine.isMoving = !this.isTourPaused;
    for (const cart of this.carts) {
      cart.isMoving = !this.isTourPaused;
    }

    if (this.engineEl) {
      this.engineEl.innerHTML = renderTrainEngine(this.engine.isMoving, this.isNightMode);
    }
    this.updateCartsDom();
    this.updateHUD();
  }

  startTour() {
    getAudioContext();

    if (this.engine.active || this.carts.length > 0) {
      this.tourPending = true;
      this.isDeparting = true;
      this.isBusy = true;
      this.isTourMode = true;
      this.isTourPaused = false;
      this.tourEnding = false;
      this.gameStage = GAME_STAGES.TRAIN_DEPARTING;

      this.engine.isMoving = true;
      for (const cart of this.carts) {
        cart.isMoving = true;
      }

      if (this.engineEl) {
        this.engineEl.innerHTML = renderTrainEngine(true, this.isNightMode);
      }
      this.updateCartsDom();
      this.updateHUD();

      playTrainWhistle(true);
      return;
    }

    this.launchInfiniteTourTrain();
  }

  endTour() {
    if (this.tourPending) {
      this.tourPending = false;
      this.isTourMode = false;
      this.isTourPaused = false;
      this.updateHUD();
      return;
    }

    this.tourEnding = true;
    if (this.isTourPaused) {
      this.isTourPaused = false;
      this.engine.isMoving = true;
      for (const cart of this.carts) {
        cart.isMoving = true;
      }
      if (this.engineEl) {
        this.engineEl.innerHTML = renderTrainEngine(true, this.isNightMode);
      }
      this.updateCartsDom();
    }

    this.updateHUD();
    playTrainWhistle(true);
  }

  launchInfiniteTourTrain() {
    this.isTourMode = true;
    this.isTourPaused = false;
    this.tourEnding = false;
    this.tourPending = false;
    this.tourNextIdx = 0;
    this.isDeparting = false;
    this.isBusy = false;

    const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
    const spacing = 200 * scale;
    const { leftEntranceX } = getTrackSpanInfo(this.windowWidth, this.trackLengthPercent);

    this.engine = {
      active: true,
      x: leftEntranceX - 260,
      targetX: 9999999,
      isMoving: true,
    };

    if (this.engineEl) {
      this.engineEl.classList.remove('hidden');
      this.engineEl.innerHTML = renderTrainEngine(true, this.isNightMode);
    }

    const initialCarts = [];
    for (let i = 0; i < 4; i++) {
      let item;
      if (this.gameMode === 'alphabets') {
        const alphabet = ALPHABET_LIST[this.tourNextIdx % ALPHABET_LIST.length];
        item = { type: 'alphabet', data: alphabet };
      } else if (this.gameMode === 'vehicles') {
        const vehicle = VEHICLE_LIST[this.tourNextIdx % VEHICLE_LIST.length];
        item = { type: 'vehicle', data: vehicle };
      } else {
        const animal = ANIMAL_LIST[this.tourNextIdx % ANIMAL_LIST.length];
        item = { type: 'animal', data: animal };
      }
      this.tourNextIdx++;

      initialCarts.push({
        id: `tour-cart-${Date.now()}-${i}`,
        item,
        animal: item.type === 'animal' ? item.data : undefined,
        x: leftEntranceX - 260 - (i + 1) * spacing,
        targetX: 9999999,
        isMoving: true,
        isBouncing: false,
        celebrating: false,
      });
    }

    this.carts = initialCarts;
    this.updateCartsDom();
    this.updateHUD();

    playTrainWhistle(false);
  }

  advanceGame() {
    getAudioContext();

    if (this.isTourMode || this.isBusy || this.isSettingsOpen || this.isModeModalOpen) return;

    if (this.gameStage === GAME_STAGES.WAITING_FOR_ENGINE) {
      this.isBusy = true;
      this.gameStage = GAME_STAGES.ENGINE_ENTERING;

      const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
      const targetX = getEngineTargetX(this.windowWidth, scale, this.trackLengthPercent);
      const { leftEntranceX } = getTrackSpanInfo(this.windowWidth, this.trackLengthPercent);

      this.engine = {
        active: true,
        x: leftEntranceX - 260,
        targetX,
        isMoving: true,
      };

      if (this.engineEl) {
        this.engineEl.classList.remove('hidden');
        this.engineEl.innerHTML = renderTrainEngine(true, this.isNightMode);
      }
      this.updateHUD();
      playTrainWhistle(false);
    } else if (this.gameStage === GAME_STAGES.WAITING_FOR_CART) {
      const targetCount = this.getTargetCartCount();

      if (this.carts.length < targetCount) {
        this.isBusy = true;
        this.gameStage = GAME_STAGES.CART_ENTERING;

        let newItem;
        if (this.gameMode === 'alphabets') {
          const cartIndexInRun = this.carts.length;
          const alphabet = getOrderedAlphabet(this.alphabetRunIndex, cartIndexInRun);
          newItem = { type: 'alphabet', data: alphabet };
        } else if (this.gameMode === 'vehicles') {
          const currentVehicles = this.carts
            .filter((c) => c.item.type === 'vehicle')
            .map((c) => c.item.data.id);
          const vehicle = getRandomVehicle(currentVehicles);
          newItem = { type: 'vehicle', data: vehicle };
        } else {
          const currentAnimals = this.carts
            .filter((c) => c.item.type === 'animal')
            .map((c) => c.item.data.id);
          const animal = getRandomAnimal(currentAnimals);
          newItem = { type: 'animal', data: animal };
        }

        const scale = getTrainScale(this.windowWidth, this.windowHeight, this.trackLengthPercent);
        const cartSpacing = 200 * scale;
        const cartIndex = this.carts.length;
        const targetX = this.engine.targetX - (cartIndex + 1) * cartSpacing;
        const { leftEntranceX } = getTrackSpanInfo(this.windowWidth, this.trackLengthPercent);

        const newCartId = `cart-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        const newCart = {
          id: newCartId,
          item: newItem,
          animal: newItem.type === 'animal' ? newItem.data : undefined,
          x: leftEntranceX - 240,
          targetX,
          isMoving: true,
          isBouncing: false,
          celebrating: false,
        };

        this.carts.push(newCart);
        this.updateCartsDom();
        this.updateHUD();
      }
    } else if (this.gameStage === GAME_STAGES.TRAIN_READY) {
      this.isBusy = true;
      this.isDeparting = true;
      this.gameStage = GAME_STAGES.TRAIN_DEPARTING;

      this.engine.isMoving = true;
      for (const cart of this.carts) {
        cart.isMoving = true;
      }

      if (this.engineEl) {
        this.engineEl.innerHTML = renderTrainEngine(true, this.isNightMode);
      }
      this.updateCartsDom();
      this.updateHUD();

      playTrainWhistle(true);
    }
  }

  startLoop() {
    const frame = (timestamp) => {
      if (this.lastFrameTime === null) {
        this.lastFrameTime = timestamp;
      }
      const dt = Math.min((timestamp - this.lastFrameTime) / 1000, 0.05);
      this.lastFrameTime = timestamp;

      this.updatePhysics(dt, timestamp);

      this.animFrameId = requestAnimationFrame(frame);
    };

    this.animFrameId = requestAnimationFrame(frame);
  }

  updatePhysics(dt, timestamp) {
    let anyUnitMoving = false;
    const bottomRailOffset = Math.round((18 / 900) * this.windowHeight);
    const speed = this.trainSpeed;
    const trackLen = this.trackLengthPercent;
    const trainScale = getTrainScale(this.windowWidth, this.windowHeight, trackLen);

    if (this.isTourMode) {
      // Tour parade mode
      if (!this.isTourPaused) {
        anyUnitMoving = true;
        const spacing = 200 * trainScale;

        // Move engine forward
        if (this.engine.active) {
          this.engine.x += speed * dt;
          const y = getTrackYPx(this.engine.x, this.windowWidth, this.windowHeight, trackLen) + bottomRailOffset;
          const angle = getTrackAnglePx(this.engine.x, this.windowWidth, this.windowHeight, trackLen);

          if (this.engineEl) {
            this.engineEl.style.transform = `translate3d(${this.engine.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
          }

          if (this.engine.x > this.windowWidth + 300) {
            this.engine.active = false;
            if (this.engineEl) this.engineEl.classList.add('hidden');
          }
        }

        // Move all carts forward
        for (let i = 0; i < this.carts.length; i++) {
          const cart = this.carts[i];
          cart.x += speed * dt;
          const y = getTrackYPx(cart.x, this.windowWidth, this.windowHeight, trackLen) + bottomRailOffset;
          const angle = getTrackAnglePx(cart.x, this.windowWidth, this.windowHeight, trackLen);

          const el = this.cartElements.get(cart.id);
          if (el) {
            el.style.transform = `translate3d(${cart.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
          }
        }

        // Remove carts that rolled off right edge
        while (this.carts.length > 0 && this.carts[0].x > this.windowWidth + 320) {
          const removed = this.carts.shift();
          this.cartElements.delete(removed.id);
          const el = document.getElementById(removed.id);
          if (el) el.remove();
        }

        // Continuously spawn new carts inside left tunnel
        if (!this.tourEnding) {
          const rearmostX =
            this.carts.length > 0 ? this.carts[this.carts.length - 1].x : this.engine.x;
          const { leftEntranceX } = getTrackSpanInfo(this.windowWidth, trackLen);

          if (rearmostX > leftEntranceX - 260 - spacing) {
            let nextItem;
            if (this.gameMode === 'alphabets') {
              const alphabet = ALPHABET_LIST[this.tourNextIdx % ALPHABET_LIST.length];
              nextItem = { type: 'alphabet', data: alphabet };
            } else if (this.gameMode === 'vehicles') {
              const vehicle = VEHICLE_LIST[this.tourNextIdx % VEHICLE_LIST.length];
              nextItem = { type: 'vehicle', data: vehicle };
            } else {
              const animal = ANIMAL_LIST[this.tourNextIdx % ANIMAL_LIST.length];
              nextItem = { type: 'animal', data: animal };
            }
            this.tourNextIdx++;

            const newCart = {
              id: `tour-cart-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
              item: nextItem,
              animal: nextItem.type === 'animal' ? nextItem.data : undefined,
              x: rearmostX - spacing,
              targetX: 9999999,
              isMoving: true,
              isBouncing: false,
              celebrating: false,
            };
            this.carts.push(newCart);
            this.updateCartsDom();
          }
        } else {
          if (!this.engine.active && this.carts.length === 0) {
            this.resetGame();
          }
        }
      }
    } else {
      // Standard game mode
      // 1. Move Engine
      if (this.engine.active) {
        if (this.engine.isMoving) {
          anyUnitMoving = true;
          this.engine.x += speed * dt;

          if (!this.isDeparting && this.engine.x >= this.engine.targetX) {
            this.engine.x = this.engine.targetX;
            this.engine.isMoving = false;
            this.isBusy = false;
            this.gameStage = GAME_STAGES.WAITING_FOR_CART;

            if (this.engineEl) {
              this.engineEl.innerHTML = renderTrainEngine(false, this.isNightMode);
            }
            this.updateHUD();
          }
        }

        if (this.engineEl) {
          const y = getTrackYPx(this.engine.x, this.windowWidth, this.windowHeight, trackLen) + bottomRailOffset;
          const angle = getTrackAnglePx(this.engine.x, this.windowWidth, this.windowHeight, trackLen);
          this.engineEl.style.transform = `translate3d(${this.engine.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
        }
      }

      // 2. Move Carts
      for (let i = 0; i < this.carts.length; i++) {
        const cart = this.carts[i];

        if (cart.isMoving) {
          anyUnitMoving = true;
          cart.x += speed * dt;

          if (!this.isDeparting && cart.x >= cart.targetX) {
            cart.x = cart.targetX;
            cart.isMoving = false;
            cart.isBouncing = true;

            playCouplingSound();

            if (cart.item.type === 'alphabet') {
              playSynthesizedAlphabetNote(cart.item.data.soundType);
            } else if (cart.item.type === 'vehicle') {
              playSynthesizedVehicleSound(cart.item.data.soundType);
            } else {
              playSynthesizedAnimalSound(cart.item.data.soundType);
            }

            this.isBusy = false;

            setTimeout(() => {
              cart.isBouncing = false;
              this.updateCartsDom();
            }, 450);

            const targetCount = this.getTargetCartCount();
            if (this.carts.length >= targetCount) {
              this.gameStage = GAME_STAGES.TRAIN_READY;
            } else {
              this.gameStage = GAME_STAGES.WAITING_FOR_CART;
            }

            this.updateCartsDom();
            this.updateHUD();
          }
        }

        const el = this.cartElements.get(cart.id);
        if (el) {
          const y = getTrackYPx(cart.x, this.windowWidth, this.windowHeight, trackLen) + bottomRailOffset;
          const angle = getTrackAnglePx(cart.x, this.windowWidth, this.windowHeight, trackLen);
          el.style.transform = `translate3d(${cart.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
        }
      }

      // 3. Departure Threshold
      if (this.isDeparting) {
        anyUnitMoving = true;
        const lastUnitX =
          this.carts.length > 0 ? this.carts[this.carts.length - 1].x : this.engine.x;

        const { rightEntranceX } = getTrackSpanInfo(this.windowWidth, trackLen);
        const departureThreshold = Math.min(this.windowWidth + 260, rightEntranceX + 220);

        if (lastUnitX > departureThreshold) {
          if (this.tourPending) {
            this.launchInfiniteTourTrain();
          } else if (this.pendingModeChange) {
            const nextMode = this.pendingModeChange;
            this.pendingModeChange = null;
            if (nextMode === 'alphabets') {
              this.alphabetRunIndex = 0;
            }
            this.resetGame(nextMode, true);
          } else {
            if (this.gameMode === 'alphabets') {
              this.alphabetRunIndex = (this.alphabetRunIndex + 1) % 5;
            }
            this.resetGame(this.gameMode, true);
          }
        }
      }
    }

    // Audio chug and smoke emission
    if (anyUnitMoving) {
      const chugInterval = Math.max(110, (300 / speed) * 250);
      if (timestamp - this.lastChugTime > chugInterval) {
        playSingleChug();
        this.lastChugTime = timestamp;
      }

      const smokeInterval = Math.max(70, (300 / speed) * 160);
      if (timestamp - this.lastSmokeTime > smokeInterval) {
        this.spawnSmokeAtStack((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
        this.lastSmokeTime = timestamp;
      }
    } else if (this.engine.active) {
      if (timestamp - this.lastSmokeTime > 1800) {
        this.spawnSmokeAtStack((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
        this.lastSmokeTime = timestamp;
      }
    }
  }

  destroy() {
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    if (this.smokeIntervalId) clearInterval(this.smokeIntervalId);
    stopRainSound();
    for (const t of this.flyerTimeouts.values()) {
      clearTimeout(t);
    }
  }
}
