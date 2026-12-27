import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  AnimalData,
  AlphabetData,
  VehicleData,
  GameStage,
  GameMode,
  TrainItem,
} from '../types';
import {
  getRandomAnimal,
  ANIMAL_LIST,
  getAnimalCycleProgress,
  AnimalCycleProgress,
  resetAnimalCycle,
} from '../data/animals';
import {
  getRandomAlphabet,
  ALPHABET_LIST,
  getAlphabetCycleProgress,
  getAlphabetRunTargetCount,
  getOrderedAlphabet,
  resetAlphabetCycle,
} from '../data/alphabets';
import {
  getRandomVehicle,
  VEHICLE_LIST,
  getVehicleCycleProgress,
  resetVehicleCycle,
} from '../data/vehicles';
import { NatureBackground } from '../components/NatureBackground';
import { TrackLayer } from '../components/TrackLayer';
import { TrainEngine } from '../components/TrainEngine';
import { TrainCart } from '../components/TrainCart';
import { SmokeLayer, SmokeData } from '../components/SmokeParticle';
import { GameHUD } from '../components/GameHUD';
import { TunnelBack, TunnelFront } from '../components/TunnelPortal';
import { SettingsModal } from '../components/SettingsModal';
import { Pause } from 'lucide-react';
import {
  TRAIN_SPEED_PX_PER_SEC,
  getTrackYPx,
  getTrackAnglePx,
  getTrackSpanInfo,
} from '../utils/trackCurve';
import {
  playTrainWhistle,
  playCouplingSound,
  playSingleChug,
  playSynthesizedAnimalSound,
  playSynthesizedAlphabetNote,
  playSynthesizedVehicleSound,
  setSoundEnabled,
  getAudioContext,
  preloadAnimalSounds,
} from '../utils/audio';

const MAX_CARTS = 6;

/**
 * Calculates responsive train scaling factor.
 * On smaller screens, scales down smoothly so that at least 8 carts + engine
 * (total 9 units) fit completely and visibly on screen without overflowing.
 * When the track length is decreased/squeezed, scales down accordingly to fit
 * on the visible active section between the mountain tunnel portals.
 */
function getTrainScale(
  width: number,
  height: number,
  _trackLengthPercent = 100
): number {
  const margin = Math.max(16, width * 0.03);
  const availableWidth = width - margin * 2;
  // 8 carts (spacing 200) + 1 engine with half-widths spans 1820px at 1.0 scale
  const scaleByWidth = availableWidth / 1820;
  const scaleByHeight = (height * 0.36) / 160;
  return Math.min(1.0, Math.max(0.18, Math.min(scaleByWidth, scaleByHeight)));
}

/**
 * Calculates target stop X for the engine near the right tunnel portal/screen edge,
 * ensuring enough room behind it for at least 8 carts + couplers.
 */
function getEngineTargetX(
  width: number,
  scale: number,
  trackLengthPercent = 100
): number {
  const { rightEntranceX } = getTrackSpanInfo(width, trackLengthPercent);
  const rightMargin = Math.max(16, width * 0.02) + 16;
  const engineHalfWidth = 110 * scale;
  return rightEntranceX - rightMargin - engineHalfWidth;
}

interface CartState {
  id: string;
  item: TrainItem;
  animal?: AnimalData;
  x: number;
  targetX: number;
  isMoving: boolean;
  isBouncing: boolean;
}

function getInitialGameMode(): GameMode {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('toddler_train_game_mode');
      if (saved === 'animals' || saved === 'alphabets' || saved === 'vehicles') {
        return saved;
      }
    }
  } catch {
    // ignore
  }
  return 'animals';
}

function getInitialTrainSpeed(): number {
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

function getInitialTrackLength(): number {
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

function getModeProgress(mode: GameMode, alphabetRunIdx = 0, cartsCount = 0): AnimalCycleProgress {
  if (mode === 'alphabets') {
    return getAlphabetCycleProgress(alphabetRunIdx, cartsCount);
  }
  if (mode === 'vehicles') {
    return getVehicleCycleProgress();
  }
  return getAnimalCycleProgress();
}

export interface TrainGameProps {
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  isRaining?: boolean;
  onToggleRain?: () => void;
  onBackToHub?: () => void;
}

export default function TrainGame({
  soundEnabled: externalSoundOn,
  onToggleSound: externalToggleSound,
  isFullscreen: externalIsFullscreen,
  onToggleFullscreen: externalToggleFullscreen,
  isNightMode: externalIsNightMode,
  onToggleNightMode: externalToggleNightMode,
  isRaining: externalIsRaining,
  onToggleRain: externalToggleRain,
  onBackToHub,
}: TrainGameProps = {}) {
  const [gameMode, setGameMode] = useState<GameMode>(getInitialGameMode);
  const gameModeRef = useRef<GameMode>(gameMode);
  gameModeRef.current = gameMode;

  // Train Speed (px/s) & Track Length (percentage of screen width)
  const [trainSpeed, setTrainSpeed] = useState<number>(getInitialTrainSpeed);
  const trainSpeedRef = useRef<number>(trainSpeed);
  trainSpeedRef.current = trainSpeed;

  const [trackLengthPercent, setTrackLengthPercent] = useState<number>(getInitialTrackLength);
  const trackLengthPercentRef = useRef<number>(trackLengthPercent);
  trackLengthPercentRef.current = trackLengthPercent;

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHudModalOpen, setIsHudModalOpen] = useState(false);
  const isAnyModalOpen = isSettingsOpen || isHudModalOpen;

  // Alphabet mode run tracking: runs cycle through 5, 5, 5, 5, 6 carts
  const [alphabetRunIndex, setAlphabetRunIndex] = useState(0);
  const alphabetRunIndexRef = useRef(0);
  alphabetRunIndexRef.current = alphabetRunIndex;

  // Pending mode change while train departs off screen
  const pendingModeChangeRef = useRef<GameMode | null>(null);

  const [gameStage, setGameStage] = useState<GameStage>('WAITING_FOR_ENGINE');
  const [localSoundOn, setLocalSoundOn] = useState(true);
  const [localIsFullscreen, setLocalIsFullscreen] = useState(false);
  const [localIsNightMode, setLocalIsNightMode] = useState(false);
  const [localIsRaining, setLocalIsRaining] = useState(false);

  const soundOn = externalSoundOn !== undefined ? externalSoundOn : localSoundOn;
  const isFullscreen = externalIsFullscreen !== undefined ? externalIsFullscreen : localIsFullscreen;
  const isNightMode = externalIsNightMode !== undefined ? externalIsNightMode : localIsNightMode;
  const isRaining = externalIsRaining !== undefined ? externalIsRaining : localIsRaining;

  const [cycleProgress, setCycleProgress] = useState<AnimalCycleProgress>(() =>
    getModeProgress(gameMode, 0, 0)
  );

  // Tour Mode states
  const [isTourMode, setIsTourMode] = useState(false);
  const [isTourPaused, setIsTourPaused] = useState(false);
  const [tourEnding, setTourEnding] = useState(false);
  const isTourModeRef = useRef(false);
  const isTourPausedRef = useRef(false);
  const tourEndingRef = useRef(false);
  const tourPendingRef = useRef(false); // flag: existing train departing before tour starts
  const tourNextIdxRef = useRef(0);

  // Window dimensions
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  // Train units state
  const [engineActive, setEngineActive] = useState(false);
  const [engineMoving, setEngineMoving] = useState(false);
  const [carts, setCarts] = useState<CartState[]>([]);

  // DOM Refs for 60fps direct transform updates along the curve
  const engineDomRef = useRef<HTMLDivElement | null>(null);
  const cartDomRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Mutable animation state references
  const enginePosRef = useRef({
    active: false,
    x: -260,
    targetX: 0,
    isMoving: false,
  });

  const cartsPosRef = useRef<CartState[]>([]);
  const isDepartingRef = useRef(false);
  const isBusyRef = useRef(false);

  // Smoke system
  const [smokes, setSmokes] = useState<SmokeData[]>([]);
  const smokeIdRef = useRef(0);
  const lastSmokeTimeRef = useRef(0);
  const lastChugTimeRef = useRef(0);

  // Audio preload & Resize listener
  useEffect(() => {
    preloadAnimalSounds();
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Settings Handlers
  const handleChangeTrainSpeed = useCallback((speed: number) => {
    setTrainSpeed(speed);
    trainSpeedRef.current = speed;
    try {
      window.localStorage?.setItem('toddler_train_speed', speed.toString());
    } catch {}
  }, []);

  const handleChangeTrackLength = useCallback(
    (pct: number) => {
      setTrackLengthPercent(pct);
      trackLengthPercentRef.current = pct;
      try {
        window.localStorage?.setItem('toddler_train_track_length', pct.toString());
      } catch {}

      // Immediately adjust train scale and resting targets for new track length
      if (!isTourModeRef.current) {
        const scale = getTrainScale(windowSize.width, windowSize.height, pct);
        const target = getEngineTargetX(windowSize.width, scale, pct);
        const spacing = 200 * scale;
        enginePosRef.current.targetX = target;
        if (!enginePosRef.current.isMoving && enginePosRef.current.active) {
          enginePosRef.current.x = target;
        }
        for (let i = 0; i < cartsPosRef.current.length; i++) {
          const cartTarget = target - (i + 1) * spacing;
          cartsPosRef.current[i].targetX = cartTarget;
          if (!cartsPosRef.current[i].isMoving && !isDepartingRef.current) {
            cartsPosRef.current[i].x = cartTarget;
          }
        }
        setCarts([...cartsPosRef.current]);
      }
    },
    [windowSize.width, windowSize.height]
  );

  const handleResetSettingsDefaults = useCallback(() => {
    handleChangeTrainSpeed(300);
    handleChangeTrackLength(100);
  }, [handleChangeTrainSpeed, handleChangeTrackLength]);

  // Update engine & carts targetX on window resize when not in tour mode
  useEffect(() => {
    if (!isTourModeRef.current) {
      const scale = getTrainScale(
        windowSize.width,
        windowSize.height,
        trackLengthPercentRef.current
      );
      const target = getEngineTargetX(
        windowSize.width,
        scale,
        trackLengthPercentRef.current
      );
      const spacing = 200 * scale;
      enginePosRef.current.targetX = target;
      if (!enginePosRef.current.isMoving && enginePosRef.current.active) {
        enginePosRef.current.x = target;
      }
      for (let i = 0; i < cartsPosRef.current.length; i++) {
        const cartTarget = target - (i + 1) * spacing;
        cartsPosRef.current[i].targetX = cartTarget;
        if (!cartsPosRef.current[i].isMoving && !isDepartingRef.current) {
          cartsPosRef.current[i].x = cartTarget;
        }
      }
      setCarts([...cartsPosRef.current]);
    }
  }, [windowSize.width, windowSize.height]);

  // Precision smoke spawner using actual chimney tip DOM location
  const spawnSmokeAtStack = useCallback((xOffset = 0, yOffset = 0) => {
    if (!enginePosRef.current.active) return;
    const stackEl = document.getElementById('smokestack-tip');
    if (stackEl) {
      const rect = stackEl.getBoundingClientRect();
      const smokeX = rect.left + rect.width / 2 + xOffset;
      const smokeY = rect.top + rect.height / 2 + yOffset;

      const scale = getTrainScale(windowSize.width, windowSize.height);
      const newSmoke: SmokeData = {
        id: ++smokeIdRef.current,
        x: smokeX,
        y: smokeY,
        scale: 0.55 * scale,
        opacity: 0.85,
      };

      setSmokes((prev) => [...prev.slice(-24), newSmoke]);
    }
  }, [windowSize.width, windowSize.height]);

  // Smoke particles update loop
  useEffect(() => {
    const interval = setInterval(() => {
      setSmokes((prev) =>
        prev
          .map((s) => ({
            ...s,
            y: s.y - 3,
            x: s.x - (isDepartingRef.current || isTourModeRef.current ? 5 : 1),
            scale: s.scale + 0.045,
            opacity: s.opacity - 0.03,
          }))
          .filter((s) => s.opacity > 0)
      );
    }, 45);

    return () => clearInterval(interval);
  }, []);

  // Audio & Fullscreen toggles
  const handleToggleSound = () => {
    if (externalToggleSound) {
      externalToggleSound();
      return;
    }
    const next = !localSoundOn;
    setLocalSoundOn(next);
    setSoundEnabled(next);
  };

  const handleToggleFullscreen = () => {
    if (externalToggleFullscreen) {
      externalToggleFullscreen();
      return;
    }
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setLocalIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setLocalIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (externalToggleFullscreen) return;
    const onFsChange = () => setLocalIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [externalToggleFullscreen]);

  // RESET GAME
  const resetGame = useCallback(
    (targetMode?: GameMode, keepProgress = false) => {
      const activeMode = targetMode || gameModeRef.current;
      if (!keepProgress) {
        if (activeMode === 'alphabets') {
          alphabetRunIndexRef.current = 0;
          setAlphabetRunIndex(0);
          resetAlphabetCycle();
        } else if (activeMode === 'vehicles') {
          resetVehicleCycle();
        } else {
          resetAnimalCycle();
        }
      }

      isTourModeRef.current = false;
      isTourPausedRef.current = false;
      tourEndingRef.current = false;
      tourPendingRef.current = false;
      pendingModeChangeRef.current = null;
      setIsTourMode(false);
      setIsTourPaused(false);
      setTourEnding(false);

      const scale = getTrainScale(
        windowSize.width,
        windowSize.height,
        trackLengthPercentRef.current
      );
      const targetX = getEngineTargetX(
        windowSize.width,
        scale,
        trackLengthPercentRef.current
      );
      const { leftEntranceX } = getTrackSpanInfo(
        windowSize.width,
        trackLengthPercentRef.current
      );

      enginePosRef.current = {
        active: false,
        x: leftEntranceX - 260,
        targetX,
        isMoving: false,
      };
      cartsPosRef.current = [];
      isDepartingRef.current = false;
      isBusyRef.current = false;

      setEngineActive(false);
      setEngineMoving(false);
      setCarts([]);
      setGameStage('WAITING_FOR_ENGINE');
      setCycleProgress(getModeProgress(activeMode, alphabetRunIndexRef.current, 0));
    },
    [windowSize.width, windowSize.height]
  );

  // User Clicked the Reset Button on HUD
  const handleUserReset = useCallback(() => {
    // Reset the queue of seen carts for all modes so the game starts completely fresh
    resetAnimalCycle();
    resetVehicleCycle();
    resetAlphabetCycle();
    alphabetRunIndexRef.current = 0;
    setAlphabetRunIndex(0);

    resetGame(gameModeRef.current, false);
  }, [resetGame]);

  // Switch Game Mode Handler
  const handleModeChange = useCallback(
    (newMode: GameMode) => {
      if (newMode === gameModeRef.current && !pendingModeChangeRef.current) return;

      setGameMode(newMode);
      gameModeRef.current = newMode;
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem('toddler_train_game_mode', newMode);
        }
      } catch {
        // ignore
      }

      // 1. If Infinite Tour is running, seamlessly continue it!
      // New carts attached to the rear will automatically come from newMode!
      if (isTourModeRef.current) {
        setCycleProgress(getModeProgress(newMode));
        return;
      }

      // 2. In standard mode: if active train is on screen, move it off the track as usual!
      const hasActiveTrain =
        enginePosRef.current.active || cartsPosRef.current.length > 0;

      if (hasActiveTrain) {
        pendingModeChangeRef.current = newMode;
        isDepartingRef.current = true;
        isBusyRef.current = true;
        setGameStage('TRAIN_DEPARTING');

        enginePosRef.current.isMoving = true;
        setEngineMoving(true);

        for (const cart of cartsPosRef.current) {
          cart.isMoving = true;
        }
        setCarts([...cartsPosRef.current]);
        playTrainWhistle(true);
      } else {
        // Track is empty, reset immediately to new mode
        if (newMode === 'alphabets') {
          alphabetRunIndexRef.current = 0;
          setAlphabetRunIndex(0);
        }
        resetGame(newMode, true);
      }
    },
    [resetGame]
  );

  // Toggle Tour Mode Pause / Unpause
  const toggleTourPause = useCallback(() => {
    if (!isTourModeRef.current) return;
    const nextPaused = !isTourPausedRef.current;
    isTourPausedRef.current = nextPaused;
    setIsTourPaused(nextPaused);

    // Stop or resume moving animation flag on engine and carts
    setEngineMoving(!nextPaused);
    for (const cart of cartsPosRef.current) {
      cart.isMoving = !nextPaused;
    }
    setCarts([...cartsPosRef.current]);
  }, []);

  // LAUNCH INFINITE TOUR PARADE
  const launchInfiniteTourTrain = useCallback(() => {
    isTourModeRef.current = true;
    isTourPausedRef.current = false;
    tourEndingRef.current = false;
    tourPendingRef.current = false;
    tourNextIdxRef.current = 0;
    isDepartingRef.current = false;
    isBusyRef.current = false;

    setIsTourMode(true);
    setIsTourPaused(false);
    setTourEnding(false);

    const scale = getTrainScale(
      windowSize.width,
      windowSize.height,
      trackLengthPercentRef.current
    );
    const spacing = 200 * scale;
    const { leftEntranceX } = getTrackSpanInfo(
      windowSize.width,
      trackLengthPercentRef.current
    );

    // Spawn engine inside left tunnel, moving continuously forward
    enginePosRef.current = {
      active: true,
      x: leftEntranceX - 260,
      targetX: 9999999,
      isMoving: true,
    };
    setEngineActive(true);
    setEngineMoving(true);

    const initialCarts: CartState[] = [];
    const currentMode = gameModeRef.current;

    for (let i = 0; i < 4; i++) {
      let item: TrainItem;
      if (currentMode === 'alphabets') {
        const alphabet = ALPHABET_LIST[tourNextIdxRef.current % ALPHABET_LIST.length];
        item = { type: 'alphabet', data: alphabet };
      } else if (currentMode === 'vehicles') {
        const vehicle = VEHICLE_LIST[tourNextIdxRef.current % VEHICLE_LIST.length];
        item = { type: 'vehicle', data: vehicle };
      } else {
        const animal = ANIMAL_LIST[tourNextIdxRef.current % ANIMAL_LIST.length];
        item = { type: 'animal', data: animal };
      }
      tourNextIdxRef.current++;

      initialCarts.push({
        id: `tour-cart-${Date.now()}-${i}`,
        item,
        animal: item.type === 'animal' ? item.data : undefined,
        x: leftEntranceX - 260 - (i + 1) * spacing,
        targetX: 9999999,
        isMoving: true,
        isBouncing: false,
      });
    }

    cartsPosRef.current = initialCarts;
    setCarts(initialCarts);
    playTrainWhistle(false);
  }, [windowSize.width, windowSize.height]);

  // TOUR MODE HANDLERS
  const startTour = useCallback(() => {
    getAudioContext();

    // If an existing train is on the screen, make it go away as usual first
    if (enginePosRef.current.active || cartsPosRef.current.length > 0) {
      tourPendingRef.current = true;
      isDepartingRef.current = true;
      isBusyRef.current = true;
      setIsTourMode(true);
      setIsTourPaused(false);
      setTourEnding(false);
      setGameStage('TRAIN_DEPARTING');

      enginePosRef.current.isMoving = true;
      setEngineMoving(true);

      for (const cart of cartsPosRef.current) {
        cart.isMoving = true;
      }
      setCarts([...cartsPosRef.current]);

      playTrainWhistle(true);
      return;
    }

    // Otherwise if track is empty, launch the tour train immediately
    launchInfiniteTourTrain();
  }, [launchInfiniteTourTrain]);

  const endTour = useCallback(() => {
    if (tourPendingRef.current) {
      tourPendingRef.current = false;
      isTourModeRef.current = false;
      isTourPausedRef.current = false;
      setIsTourMode(false);
      setIsTourPaused(false);
      return;
    }
    tourEndingRef.current = true;
    setTourEnding(true);

    // If paused when ending tour, unpause so train rolls away off screen
    if (isTourPausedRef.current) {
      isTourPausedRef.current = false;
      setIsTourPaused(false);
      setEngineMoving(true);
      for (const cart of cartsPosRef.current) {
        cart.isMoving = true;
      }
      setCarts([...cartsPosRef.current]);
    }

    playTrainWhistle(true);
  }, []);

  // MAIN ANIMATION LOOP (requestAnimationFrame)
  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const frame = (timestamp: number) => {
      if (lastTime === null) {
        lastTime = timestamp;
      }
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;

      let anyUnitMoving = false;
      const bottomRailOffset = Math.round((18 / 900) * windowSize.height);
      const currentSpeed = trainSpeedRef.current;
      const currentTrackLength = trackLengthPercentRef.current;

      if (isTourModeRef.current) {
        // ============================================
        // TOUR MODE (INFINITE PARADE TRAIN)
        // ============================================
        if (isTourPausedRef.current) {
          anyUnitMoving = false;
        } else {
          anyUnitMoving = true;
          const trainScale = getTrainScale(windowSize.width, windowSize.height, currentTrackLength);
          const spacing = 200 * trainScale;

          // 1. Move engine forward
          if (enginePosRef.current.active) {
            enginePosRef.current.x += currentSpeed * dt;
            const y = getTrackYPx(enginePosRef.current.x, windowSize.width, windowSize.height, currentTrackLength) + bottomRailOffset;
            const angle = getTrackAnglePx(enginePosRef.current.x, windowSize.width, windowSize.height, currentTrackLength);
            if (engineDomRef.current) {
              engineDomRef.current.style.transform = `translate3d(${enginePosRef.current.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
            }
            if (enginePosRef.current.x > windowSize.width + 300) {
              enginePosRef.current.active = false;
              setEngineActive(false);
            }
          }

          // 2. Move all carts forward
          const cartsList = cartsPosRef.current;
          for (let i = 0; i < cartsList.length; i++) {
            const cart = cartsList[i];
            cart.x += currentSpeed * dt;
            const y = getTrackYPx(cart.x, windowSize.width, windowSize.height, currentTrackLength) + bottomRailOffset;
            const angle = getTrackAnglePx(cart.x, windowSize.width, windowSize.height, currentTrackLength);
            const el = cartDomRefs.current.get(cart.id);
            if (el) {
              el.style.transform = `translate3d(${cart.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
            }
          }

          // 3. Remove carts that have rolled completely through and off the right edge
          while (cartsList.length > 0 && cartsList[0].x > windowSize.width + 320) {
            cartDomRefs.current.delete(cartsList[0].id);
            cartsList.shift();
          }

          // 4. Continuously spawn new carts in order at the rear inside the left tunnel
          if (!tourEndingRef.current) {
            const rearmostX =
              cartsList.length > 0 ? cartsList[cartsList.length - 1].x : enginePosRef.current.x;
            const { leftEntranceX } = getTrackSpanInfo(windowSize.width, currentTrackLength);

            if (rearmostX > leftEntranceX - 260 - spacing) {
              let nextItem: TrainItem;
              const currentMode = gameModeRef.current;

              if (currentMode === 'alphabets') {
                const alphabet = ALPHABET_LIST[tourNextIdxRef.current % ALPHABET_LIST.length];
                nextItem = { type: 'alphabet', data: alphabet };
              } else if (currentMode === 'vehicles') {
                const vehicle = VEHICLE_LIST[tourNextIdxRef.current % VEHICLE_LIST.length];
                nextItem = { type: 'vehicle', data: vehicle };
              } else {
                const animal = ANIMAL_LIST[tourNextIdxRef.current % ANIMAL_LIST.length];
                nextItem = { type: 'animal', data: animal };
              }
              tourNextIdxRef.current++;

              const newCart: CartState = {
                id: `tour-cart-${Date.now()}-${Math.random()}`,
                item: nextItem,
                animal: nextItem.type === 'animal' ? nextItem.data : undefined,
                x: rearmostX - spacing,
                targetX: 9999999,
                isMoving: true,
                isBouncing: false,
              };
              cartsList.push(newCart);
              setCarts([...cartsList]);
            }
          } else {
            // If tour is ending, check if the last visible cart has rolled off the screen
            if (!enginePosRef.current.active && cartsList.length === 0) {
              resetGame();
            }
          }
        }
      } else {
        // ============================================
        // STANDARD GAME MODE
        // ============================================
        const trainScale = getTrainScale(windowSize.width, windowSize.height, currentTrackLength);

        // 1. UPDATE ENGINE POSITION ALONG CURVE
        if (enginePosRef.current.active) {
          const eng = enginePosRef.current;

          if (eng.isMoving) {
            anyUnitMoving = true;
            eng.x += currentSpeed * dt;

            if (!isDepartingRef.current && eng.x >= eng.targetX) {
              eng.x = eng.targetX;
              eng.isMoving = false;
              setEngineMoving(false);
              isBusyRef.current = false;
              setGameStage('WAITING_FOR_CART');
            }
          }

          if (engineDomRef.current) {
            const y = getTrackYPx(eng.x, windowSize.width, windowSize.height, currentTrackLength) + bottomRailOffset;
            const angle = getTrackAnglePx(eng.x, windowSize.width, windowSize.height, currentTrackLength);
            engineDomRef.current.style.transform = `translate3d(${eng.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
          }
        }

        // 2. UPDATE CARTS POSITIONS ALONG CURVE
        const cartsList = cartsPosRef.current;
        for (let i = 0; i < cartsList.length; i++) {
          const cart = cartsList[i];

          if (cart.isMoving) {
            anyUnitMoving = true;
            cart.x += currentSpeed * dt;

            if (!isDepartingRef.current && cart.x >= cart.targetX) {
              cart.x = cart.targetX;
              cart.isMoving = false;
              cart.isBouncing = true;

              playCouplingSound();

              // Play synthesized arrival sound matching active mode
              if (cart.item.type === 'alphabet') {
                playSynthesizedAlphabetNote(cart.item.data.soundType);
              } else if (cart.item.type === 'vehicle') {
                playSynthesizedVehicleSound(cart.item.data.soundType);
              } else {
                playSynthesizedAnimalSound(cart.item.data.soundType);
              }

              isBusyRef.current = false;

              setTimeout(() => {
                cart.isBouncing = false;
                setCarts([...cartsPosRef.current]);
              }, 450);

              const currentTargetCount =
                cart.item.type === 'alphabet'
                  ? getAlphabetRunTargetCount(alphabetRunIndexRef.current)
                  : MAX_CARTS;

              if (cartsList.length >= currentTargetCount) {
                setGameStage('TRAIN_READY');
              } else {
                setGameStage('WAITING_FOR_CART');
              }
              setCarts([...cartsPosRef.current]);
            }
          }

          const el = cartDomRefs.current.get(cart.id);
          if (el) {
            const y = getTrackYPx(cart.x, windowSize.width, windowSize.height, currentTrackLength) + bottomRailOffset;
            const angle = getTrackAnglePx(cart.x, windowSize.width, windowSize.height, currentTrackLength);
            el.style.transform = `translate3d(${cart.x}px, ${y}px, 0) translate(-50%, -95%) rotate(${angle}deg) scale(${trainScale})`;
          }
        }

        // 3. CHECK DEPARTURE COMPLETION
        if (isDepartingRef.current) {
          anyUnitMoving = true;
          const lastUnitX =
            cartsList.length > 0 ? cartsList[cartsList.length - 1].x : enginePosRef.current.x;

          const { rightEntranceX } = getTrackSpanInfo(windowSize.width, currentTrackLength);
          const departureThreshold = Math.min(windowSize.width + 260, rightEntranceX + 220);

          if (lastUnitX > departureThreshold) {
            if (tourPendingRef.current) {
              launchInfiniteTourTrain();
            } else if (pendingModeChangeRef.current) {
              const nextMode = pendingModeChangeRef.current;
              pendingModeChangeRef.current = null;
              if (nextMode === 'alphabets') {
                alphabetRunIndexRef.current = 0;
                setAlphabetRunIndex(0);
              }
              resetGame(nextMode, true);
            } else {
              // Normal completed run departure: advance alphabet run if in alphabet mode
              if (gameModeRef.current === 'alphabets') {
                const nextRun = (alphabetRunIndexRef.current + 1) % 5;
                alphabetRunIndexRef.current = nextRun;
                setAlphabetRunIndex(nextRun);
              }
              resetGame(gameModeRef.current, true);
            }
          }
        }
      }

      // CHUGGING SOUND & SMOKE EMISSION
      if (anyUnitMoving) {
        const chugInterval = Math.max(110, (300 / currentSpeed) * 250);
        if (timestamp - lastChugTimeRef.current > chugInterval) {
          playSingleChug();
          lastChugTimeRef.current = timestamp;
        }

        const smokeInterval = Math.max(70, (300 / currentSpeed) * 160);
        if (timestamp - lastSmokeTimeRef.current > smokeInterval) {
          spawnSmokeAtStack((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
          lastSmokeTimeRef.current = timestamp;
        }
      } else if (enginePosRef.current.active) {
        if (timestamp - lastSmokeTimeRef.current > 1800) {
          spawnSmokeAtStack((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
          lastSmokeTimeRef.current = timestamp;
        }
      }

      animId = requestAnimationFrame(frame);
    };

    animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [windowSize, resetGame, spawnSmokeAtStack]);

  // ADVANCE GAME (Keypress or Tap in standard mode)
  const advanceGame = useCallback(() => {
    getAudioContext();

    if (isTourModeRef.current || isBusyRef.current || isAnyModalOpen) return;

    if (gameStage === 'WAITING_FOR_ENGINE') {
      isBusyRef.current = true;
      setGameStage('ENGINE_ENTERING');

      const scale = getTrainScale(
        windowSize.width,
        windowSize.height,
        trackLengthPercentRef.current
      );
      const targetX = getEngineTargetX(
        windowSize.width,
        scale,
        trackLengthPercentRef.current
      );
      const { leftEntranceX } = getTrackSpanInfo(
        windowSize.width,
        trackLengthPercentRef.current
      );

      enginePosRef.current = {
        active: true,
        x: leftEntranceX - 260,
        targetX,
        isMoving: true,
      };

      setEngineActive(true);
      setEngineMoving(true);
      playTrainWhistle(false);
    } else if (gameStage === 'WAITING_FOR_CART') {
      const currentTargetCount =
        gameModeRef.current === 'alphabets'
          ? getAlphabetRunTargetCount(alphabetRunIndexRef.current)
          : MAX_CARTS;

      if (cartsPosRef.current.length < currentTargetCount) {
        isBusyRef.current = true;
        setGameStage('CART_ENTERING');

        let newItem: TrainItem;
        const currentMode = gameModeRef.current;

        if (currentMode === 'alphabets') {
          // Requirement 2 & 3: In alphabet mode, pick letters in order!
          const cartIndexInRun = cartsPosRef.current.length;
          const alphabet = getOrderedAlphabet(alphabetRunIndexRef.current, cartIndexInRun);
          newItem = { type: 'alphabet', data: alphabet };
        } else if (currentMode === 'vehicles') {
          const currentVehicles = cartsPosRef.current
            .filter((c) => c.item.type === 'vehicle')
            .map((c) => (c.item as { type: 'vehicle'; data: VehicleData }).data.id);
          const vehicle = getRandomVehicle(currentVehicles);
          newItem = { type: 'vehicle', data: vehicle };
        } else {
          const currentAnimalIds = cartsPosRef.current
            .filter((c) => c.item.type === 'animal')
            .map((c) => (c.item as { type: 'animal'; data: AnimalData }).data.id);
          const animal = getRandomAnimal(currentAnimalIds);
          newItem = { type: 'animal', data: animal };
        }

        setCycleProgress(
          getModeProgress(
            currentMode,
            alphabetRunIndexRef.current,
            cartsPosRef.current.length + 1
          )
        );

        const itemUniqueId =
          newItem.type === 'animal'
            ? newItem.data.id
            : newItem.type === 'alphabet'
            ? newItem.data.letter
            : newItem.data.id;
        const newCartId = `cart-${Date.now()}-${itemUniqueId}`;

        const scale = getTrainScale(
          windowSize.width,
          windowSize.height,
          trackLengthPercentRef.current
        );
        const cartSpacing = 200 * scale;
        const cartIndex = cartsPosRef.current.length;
        const targetX = enginePosRef.current.targetX - (cartIndex + 1) * cartSpacing;
        const { leftEntranceX } = getTrackSpanInfo(
          windowSize.width,
          trackLengthPercentRef.current
        );

        const newCart: CartState = {
          id: newCartId,
          item: newItem,
          animal: newItem.type === 'animal' ? newItem.data : undefined,
          x: leftEntranceX - 240,
          targetX,
          isMoving: true,
          isBouncing: false,
        };

        cartsPosRef.current.push(newCart);
        setCarts([...cartsPosRef.current]);
      }
    } else if (gameStage === 'TRAIN_READY') {
      isBusyRef.current = true;
      isDepartingRef.current = true;
      setGameStage('TRAIN_DEPARTING');

      enginePosRef.current.isMoving = true;
      setEngineMoving(true);

      for (const cart of cartsPosRef.current) {
        cart.isMoving = true;
      }
      setCarts([...cartsPosRef.current]);

      playTrainWhistle(true);
    }
  }, [gameStage, windowSize.width, windowSize.height, isAnyModalOpen]);

  // Keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
      if (isAnyModalOpen) return;

      // Spacebar in tour mode pauses / unpauses the train
      if (e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (isTourModeRef.current) {
          toggleTourPause();
          return;
        }
      }

      advanceGame();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceGame, toggleTourPause, isAnyModalOpen]);

  // Screen click / tap
  const handleScreenTap = (e: React.MouseEvent | React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('[data-hud-overlay]') ||
      target.closest('[role="dialog"]') ||
      isAnyModalOpen
    ) {
      return;
    }
    if (isTourModeRef.current) {
      if (isTourPausedRef.current) {
        toggleTourPause();
      }
      return;
    }
    advanceGame();
  };

  const targetCartCount =
    gameMode === 'alphabets'
      ? getAlphabetRunTargetCount(alphabetRunIndex)
      : MAX_CARTS;

  const currentTrainScale = getTrainScale(
    windowSize.width,
    windowSize.height,
    trackLengthPercent
  );

  const { tunnelWidthPx } = getTrackSpanInfo(windowSize.width, trackLengthPercent);
  const leftTunnelTrackY = getTrackYPx(
    tunnelWidthPx,
    windowSize.width,
    windowSize.height,
    trackLengthPercent
  );
  const rightTunnelTrackY = getTrackYPx(
    windowSize.width - tunnelWidthPx,
    windowSize.width,
    windowSize.height,
    trackLengthPercent
  );

  return (
    <div
      onClick={handleScreenTap}
      className={`relative w-screen h-screen overflow-hidden flex flex-col justify-between select-none cursor-pointer transition-colors duration-1000 ${
        isNightMode ? 'bg-[#070B19]' : 'bg-sky-200'
      }`}
      style={{ touchAction: 'manipulation' }}
    >
      {/* Top HUD with Game Mode Switcher Menu, Tour, Sound & Fullscreen Buttons */}
      <GameHUD
        gameStage={gameStage}
        gameMode={gameMode}
        activeCarts={carts.map((c, i) => ({
          id: c.id,
          item: c.item,
          animal: c.animal,
          positionIndex: i,
        }))}
        soundEnabled={soundOn}
        isFullscreen={isFullscreen}
        isTourMode={isTourMode}
        isTourPaused={isTourPaused}
        tourEnding={tourEnding}
        cycleProgress={cycleProgress}
        targetCartCount={targetCartCount}
        onChangeGameMode={handleModeChange}
        onToggleSound={handleToggleSound}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onReset={handleUserReset}
        onStartTour={startTour}
        onEndTour={endTour}
        onToggleTourPause={toggleTourPause}
        onBackToHub={onBackToHub}
        onModalOpenChange={setIsHudModalOpen}
      />

      {/* Tour Paused Floating Indicator */}
      {isTourMode && isTourPaused && (
        <div
          data-hud-overlay
          onClick={(e) => {
            e.stopPropagation();
            toggleTourPause();
          }}
          className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 z-40 bg-amber-950/85 backdrop-blur-md text-white px-5 sm:px-6 py-2.5 rounded-full shadow-2xl border-2 border-amber-400 flex items-center gap-2.5 sm:gap-3 cursor-pointer hover:bg-amber-900 transition-all active:scale-95 animate-pulse select-none"
        >
          <Pause className="w-4 sm:w-5 h-4 sm:h-5 text-amber-300 fill-current" />
          <span className="font-['Fredoka'] font-black text-sm sm:text-base tracking-wide">
            Tour Paused
          </span>
          <span className="text-[11px] sm:text-xs text-amber-200 bg-amber-900/80 px-2 py-0.5 rounded-full border border-amber-500/40">
            Press Spacebar to resume
          </span>
        </div>
      )}

      {/* 2D Cartoon Nature Background (Sky, Sun, Clouds, Mountains, Hills) */}
      <NatureBackground
        trackLengthPercent={trackLengthPercent}
        isNightMode={isNightMode}
        onToggleNightMode={externalToggleNightMode || (() => setLocalIsNightMode((prev) => !prev))}
        isRaining={isRaining}
        onToggleRain={externalToggleRain || (() => setLocalIsRaining((prev) => !prev))}
      />

      {/* Behind-Train Mountain Tunnel Cave Backings */}
      {tunnelWidthPx > 8 && (
        <>
          <TunnelBack
            side="left"
            widthPx={tunnelWidthPx}
            trackY={leftTunnelTrackY}
            screenHeight={windowSize.height}
            trainScale={currentTrainScale}
          />
          <TunnelBack
            side="right"
            widthPx={tunnelWidthPx}
            trackY={rightTunnelTrackY}
            screenHeight={windowSize.height}
            trainScale={currentTrainScale}
          />
        </>
      )}

      {/* 
        Continuous Track Layer (z-[10]):
        Rendered in front of NatureBackground and TunnelBack cave wall, but UNDER the train wheels!
      */}
      <TrackLayer
        trackLengthPercent={trackLengthPercent}
        className="absolute inset-0 w-full h-full z-[10] pointer-events-none select-none"
      />

      {/* Steam Smoke Layer */}
      <SmokeLayer smokes={smokes} />

      {/*
        PLAYFIELD: REAL-TIME CURVED RAILWAY LAYER (z-15)
        Every unit follows the track curve on the bottom rail at speed configured by user
      */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-15">
        {/* TRAIN ENGINE */}
        {engineActive && (
          <div
            ref={engineDomRef}
            className="absolute top-0 left-0 pointer-events-auto will-change-transform"
            style={{
              transformOrigin: '50% 95%',
            }}
          >
            <TrainEngine
              isMoving={engineMoving}
              isNightMode={isNightMode}
              onWhistleClick={() => playTrainWhistle(false)}
            />
          </div>
        )}

        {/* TRAIN CARTS (Animals, Low Flatbed Alphabets, or Vehicles) */}
        {carts.map((cart) => (
          <div
            key={cart.id}
            ref={(el) => {
              if (el) cartDomRefs.current.set(cart.id, el);
              else cartDomRefs.current.delete(cart.id);
            }}
            className="absolute top-0 left-0 pointer-events-auto will-change-transform"
            style={{
              transformOrigin: '50% 95%',
            }}
          >
            <TrainCart
              item={cart.item}
              animal={cart.animal}
              isMoving={cart.isMoving}
              isBouncing={cart.isBouncing}
            />
          </div>
        ))}
      </div>

      {/* In-Front-Of-Train Mountain Tunnel Portals & Hillside (z-[25]) */}
      {tunnelWidthPx > 8 && (
        <>
          <TunnelFront
            side="left"
            widthPx={tunnelWidthPx}
            trackY={leftTunnelTrackY}
            screenHeight={windowSize.height}
            trainScale={currentTrainScale}
          />
          <TunnelFront
            side="right"
            widthPx={tunnelWidthPx}
            trackY={rightTunnelTrackY}
            screenHeight={windowSize.height}
            trainScale={currentTrainScale}
          />
        </>
      )}

      {/* Settings Modal (Train Speed & Track Length Squeeze) */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        trainSpeed={trainSpeed}
        onChangeTrainSpeed={handleChangeTrainSpeed}
        trackLengthPercent={trackLengthPercent}
        onChangeTrackLengthPercent={handleChangeTrackLength}
        onResetDefaults={handleResetSettingsDefaults}
      />
    </div>
  );
}
