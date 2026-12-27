import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Home, Volume2, VolumeX, Maximize, Minimize, RotateCcw } from 'lucide-react';
import { AnimalData, AnimalId } from '../types';
import { ALL_ANIMALS, ALL_ANIMAL_IDS, AnimalCycleProgress } from '../data/animals';
import { AnimalFigure } from '../components/AnimalFigure';
import { SkyEnvironment } from '../components/SkyEnvironment';
import {
  playAnimalSound,
  playRocketLaunchSound,
  playParachutePopSound,
  getAudioContext,
} from '../utils/audio';

const STORAGE_KEY_ROCKET = 'toddler_rocket_queue_v2';

function shuffleRocketIds(ids: AnimalId[]): AnimalId[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadRocketQueue(): AnimalId[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY_ROCKET);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((id): id is AnimalId => ALL_ANIMAL_IDS.includes(id));
          if (valid.length > 0 && new Set(valid).size === valid.length) {
            return valid;
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return shuffleRocketIds(ALL_ANIMAL_IDS);
}

function saveRocketQueue(ids: AnimalId[]) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY_ROCKET, JSON.stringify(ids));
    }
  } catch {
    // ignore storage errors
  }
}

const MAX_LANDED_ANIMALS = 3;
const LAUNCH_DURATION_MS = 2300;
const APEX_T = 0.55;
const PARACHUTE_DURATION_MS = 3400;
const LAND_SLOT_FRACTIONS = [0.20, 0.52, 0.84];

interface SmokePuff {
  id: number;
  x: number;
  y: number;
  scale: number;
  opacity: number;
}

interface Parachuter {
  uid: string;
  animal: AnimalData;
  startX: number;
  startY: number;
  landX: number;
  landY: number;
  x: number;
  y: number;
  startedAt: number;
  landed: boolean;
  isCelebrating: boolean;
  showBubble: boolean;
  bubbleKey: number;
}

export interface RocketGameProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isNightMode: boolean;
  onToggleNightMode: () => void;
  isRaining: boolean;
  onToggleRain: () => void;
  onBackToHub: () => void;
}

const CartoonRocket: React.FC<{
  animal: AnimalData | null;
  showFlame: boolean;
}> = ({ animal, showFlame }) => {
  return (
    <div className="relative w-[132px] h-[220px] select-none">
      {/* Animated Exhaust Flame (only visible while launching) */}
      {showFlame && (
        <div className="absolute left-1/2 -translate-x-1/2 top-[176px] w-14 h-20 animate-rocket-flame pointer-events-none">
          <svg viewBox="0 0 60 90" className="w-full h-full">
            <path d="M 10 0 Q 30 92 50 0 Z" fill="#F97316" />
            <path d="M 18 0 Q 30 68 42 0 Z" fill="#FACC15" />
            <path d="M 24 0 Q 30 42 36 0 Z" fill="#FEF9C3" />
          </svg>
        </div>
      )}

      {/* Main Rocket SVG Body */}
      <svg viewBox="0 0 132 192" className="w-full h-[192px] drop-shadow-2xl overflow-visible">
        {/* Left & Right Curved Fins */}
        <path
          d="M 34 118 Q 6 132 8 168 Q 22 154 38 154 Z"
          fill="#EF4444"
          stroke="#B91C1C"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M 98 118 Q 126 132 124 168 Q 110 154 94 154 Z"
          fill="#EF4444"
          stroke="#B91C1C"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Thruster Nozzle */}
        <polygon
          points="46,162 86,162 92,180 40,180"
          fill="#475569"
          stroke="#1E293B"
          strokeWidth="2.5"
        />
        <rect x="44" y="175" width="44" height="5" rx="2" fill="#334155" />

        {/* Rounded Cylindrical Rocket Body */}
        <path
          d="M 34 72 C 34 34 50 10 66 10 C 82 10 98 34 98 72 L 98 148 Q 98 164 66 164 Q 34 164 34 148 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="3"
        />

        {/* Red Pointed Nose Cone */}
        <path
          d="M 38 56 Q 66 66 94 56 C 90 28 78 10 66 10 C 54 10 42 28 38 56 Z"
          fill="#EF4444"
          stroke="#B91C1C"
          strokeWidth="2.5"
        />
        {/* Nose Highlight */}
        <path d="M 53 24 Q 48 36 47 48" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />

        {/* Body Racing Stripe */}
        <path d="M 35 138 Q 66 146 97 138 L 97 148 Q 66 156 35 148 Z" fill="#F59E0B" />
        <rect x="35" y="148" width="62" height="5" rx="2" fill="#EF4444" opacity="0.85" />

        {/* Subtle Cylindrical Shading */}
        <path
          d="M 82 58 Q 96 64 96 146 Q 90 158 80 158 Z"
          fill="#CBD5E1"
          opacity="0.32"
        />

        {/* Center Front Fin */}
        <path
          d="M 66 124 C 58 136 58 160 66 172 C 74 160 74 136 66 124 Z"
          fill="#DC2626"
          stroke="#991B1B"
          strokeWidth="2"
        />

        {/* Rivets */}
        <g fill="#94A3B8">
          <circle cx="42" cy="130" r="2" />
          <circle cx="90" cy="130" r="2" />
          <circle cx="42" cy="68" r="2" />
          <circle cx="90" cy="68" r="2" />
        </g>

        {/* Porthole Outer Metallic Frame */}
        <circle cx="66" cy="94" r="30" fill="#38BDF8" stroke="#475569" strokeWidth="5.5" />
        <circle cx="66" cy="94" r="26" fill="#0EA5E9" opacity="0.55" />
      </svg>

      {/* Round Glass Window with Animal Face Peeking Out */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[67px] w-[54px] h-[54px] rounded-full overflow-hidden flex items-center justify-center bg-sky-900/25 pointer-events-none"
      >
        {animal && (
          <div className="scale-[0.72] translate-y-[4px]">
            <AnimalFigure id={animal.id} className="!w-[72px] !h-[72px]" />
          </div>
        )}
        {/* Glossy Glass Reflection */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/45 via-transparent to-sky-950/15 pointer-events-none" />
        <div className="absolute top-1.5 left-2 w-3.5 h-2 rounded-full bg-white/70 -rotate-25 pointer-events-none" />
      </div>
    </div>
  );
};

const ParachuteCanopy: React.FC<{ colorIndex: number }> = ({ colorIndex }) => {
  const palettes = [
    ['#EF4444', '#FEF08A', '#38BDF8', '#22C55E'],
    ['#F97316', '#FDE047', '#A855F7', '#EC4899'],
    ['#3B82F6', '#FBBF24', '#10B981', '#F43F5E'],
  ];
  const colors = palettes[colorIndex % palettes.length];

  return (
    <svg viewBox="0 0 180 128" className="w-36 sm:w-44 h-auto overflow-visible drop-shadow-lg">
      {/* Harness Strings */}
      <g stroke="#475569" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <line x1="16" y1="68" x2="78" y2="124" />
        <line x1="58" y1="66" x2="84" y2="124" />
        <line x1="122" y1="66" x2="96" y2="124" />
        <line x1="164" y1="68" x2="102" y2="124" />
      </g>
      {/* Curved Striped Canopy Panels */}
      <path d="M 10 68 C 10 14 170 14 170 68 Q 145 58 122 68 Q 90 56 58 68 Q 35 58 10 68 Z" fill={colors[0]} stroke="#334155" strokeWidth="2.5" />
      <path d="M 58 68 C 58 24 88 18 90 18 C 90 18 90 58 90 62 Q 74 58 58 68 Z" fill={colors[1]} />
      <path d="M 90 62 C 90 58 90 18 90 18 C 92 18 122 24 122 68 Q 106 58 90 62 Z" fill={colors[2]} />
      <path d="M 122 68 C 122 24 166 26 170 68 Q 146 58 122 68 Z" fill={colors[3]} />
      {/* Scalloped Trim Outline */}
      <path
        d="M 10 68 C 10 14 170 14 170 68 Q 145 58 122 68 Q 90 56 58 68 Q 35 58 10 68 Z"
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Top Finial */}
      <circle cx="90" cy="18" r="4" fill="#FDE047" stroke="#1E293B" strokeWidth="1.5" />
    </svg>
  );
};

export default function RocketGame({
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
  isNightMode,
  onToggleNightMode,
  isRaining,
  onToggleRain,
  onBackToHub,
}: RocketGameProps) {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const queueRef = useRef<AnimalId[]>(loadRocketQueue());
  const justCompletedRef = useRef(false);

  const getRocketProgress = useCallback((): AnimalCycleProgress => {
    const total = ALL_ANIMAL_IDS.length;
    if (justCompletedRef.current) {
      return { pickedCount: total, totalCount: total, justCompletedCycle: true };
    }
    return {
      pickedCount: Math.max(0, total - queueRef.current.length),
      totalCount: total,
      justCompletedCycle: false,
    };
  }, []);

  const [currentAnimal, setCurrentAnimal] = useState<AnimalData>(
    () => ALL_ANIMALS[queueRef.current[0]]
  );
  const [progress, setProgress] = useState<AnimalCycleProgress>(() => getRocketProgress());
  const [phase, setPhase] = useState<'ready' | 'launching' | 'parachuting'>('ready');
  const [rocketHasAnimal, setRocketHasAnimal] = useState(true);
  const [rocketEnterKey, setRocketEnterKey] = useState(0);
  const [parachuters, setParachuters] = useState<Parachuter[]>([]);
  const [smokes, setSmokes] = useState<SmokePuff[]>([]);
  const [apexBurst, setApexBurst] = useState<{ key: number; x: number; y: number } | null>(null);

  const rocketDomRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<'ready' | 'launching' | 'parachuting'>('ready');
  phaseRef.current = phase;
  const currentAnimalRef = useRef<AnimalData>(currentAnimal);
  currentAnimalRef.current = currentAnimal;
  const parachutersRef = useRef<Parachuter[]>(parachuters);
  parachutersRef.current = parachuters;

  const smokeIdRef = useRef(0);
  const launchStartRef = useRef(0);
  const droppedRef = useRef(false);
  const rocketExitedRef = useRef(false);
  const lastSmokeRef = useRef(0);
  const landSlotRef = useRef(0);
  const uidCounterRef = useRef(0);
  const bubbleTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const celebrateTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      bubbleTimersRef.current.forEach((t) => clearTimeout(t));
      celebrateTimersRef.current.forEach((t) => clearTimeout(t));
      if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
    };
  }, []);

  // Compute cubic Bézier arc: pure vertical liftoff (0°) curving smoothly across the sky apex
  const getArcPoints = useCallback((w: number, h: number) => {
    const p0 = { x: Math.max(88, w * 0.14), y: h * 0.71 };
    const p1 = { x: p0.x, y: Math.max(24, h * 0.14) };
    const p2 = { x: w * 0.64, y: Math.max(12, h * 0.04) };
    const p3 = { x: w + 180, y: h * 0.56 };
    return { p0, p1, p2, p3 };
  }, []);

  const bringNextRocket = useCallback(() => {
    if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
    cooldownTimerRef.current = setTimeout(() => {
      const activeIds = new Set<AnimalId>(parachutersRef.current.map((p) => p.animal.id));
      if (queueRef.current.length === 0) {
        const nextQueue = shuffleRocketIds(ALL_ANIMAL_IDS);
        // Avoid immediately putting an already-landed animal on the very next rocket
        if (activeIds.has(nextQueue[0])) {
          const swapIdx = nextQueue.findIndex((id) => !activeIds.has(id));
          if (swapIdx > 0) {
            [nextQueue[0], nextQueue[swapIdx]] = [nextQueue[swapIdx], nextQueue[0]];
          }
        }
        queueRef.current = nextQueue;
        saveRocketQueue(nextQueue);
      }
      const nextAnimal = ALL_ANIMALS[queueRef.current[0]];
      setCurrentAnimal(nextAnimal);
      currentAnimalRef.current = nextAnimal;
      setRocketHasAnimal(true);
      setRocketEnterKey((k) => k + 1);
      droppedRef.current = false;
      rocketExitedRef.current = false;
      launchStartRef.current = 0;
      phaseRef.current = 'ready';
      setPhase('ready');
      cooldownTimerRef.current = null;
    }, 300);
  }, []);

  const scheduleBubbleHide = useCallback((uid: string) => {
    const prev = bubbleTimersRef.current.get(uid);
    if (prev) clearTimeout(prev);
    const t = setTimeout(() => {
      setParachuters((list) =>
        list.map((p) => (p.uid === uid ? { ...p, showBubble: false } : p))
      );
      bubbleTimersRef.current.delete(uid);
    }, 2600);
    bubbleTimersRef.current.set(uid, t);
  }, []);

  // Main animation loop for rocket parabola, smoke puffs & parachute drift
  useEffect(() => {
    let rafId: number;

    const tick = (now: number) => {
      const { width: w, height: h } = windowSize;

      // 0. Keep idle rocket parked vertically (0°) on the launch pad
      if (phaseRef.current === 'ready' && rocketDomRef.current) {
        const { p0 } = getArcPoints(w, h);
        rocketDomRef.current.style.transform = `translate3d(${p0.x}px, ${p0.y}px, 0) translate(-50%, -50%) rotate(0deg)`;
      }

      // 1. Rocket cubic Bézier launch (vertical liftoff → smooth parabolic arc)
      if (phaseRef.current === 'launching' && rocketDomRef.current) {
        if (launchStartRef.current === 0) launchStartRef.current = now;
        const elapsed = now - launchStartRef.current;
        const t = Math.min(1, elapsed / LAUNCH_DURATION_MS);

        const { p0, p1, p2, p3 } = getArcPoints(w, h);
        const mt = 1 - t;
        const mt2 = mt * mt;
        const t2 = t * t;
        const x =
          mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x;
        const y =
          mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y;

        // Tangent derivative points rocket nose cleanly along the arc (0° at liftoff!)
        const dx =
          3 * mt2 * (p1.x - p0.x) +
          6 * mt * t * (p2.x - p1.x) +
          3 * t2 * (p3.x - p2.x);
        const dy =
          3 * mt2 * (p1.y - p0.y) +
          6 * mt * t * (p2.y - p1.y) +
          3 * t2 * (p3.y - p2.y);
        const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

        rocketDomRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angleDeg}deg)`;

        // Drop animal with parachute at the apex!
        if (t >= APEX_T && !droppedRef.current) {
          droppedRef.current = true;
          const animal = currentAnimalRef.current;
          setRocketHasAnimal(false);
          playParachutePopSound();
          playAnimalSound(animal.soundType, animal.soundUrl, animal.id);

          setApexBurst({ key: Date.now(), x, y });
          setTimeout(() => setApexBurst(null), 700);

          const landMinX = Math.max(w * 0.34, 240);
          const landMaxX = Math.min(w * 0.84, w - 120);
          // Monotonic FIFO slot index so animals ALWAYS cycle across distinct meadow spots
          const slotIdx = landSlotRef.current % LAND_SLOT_FRACTIONS.length;
          landSlotRef.current += 1;
          const landX = landMinX + (landMaxX - landMinX) * LAND_SLOT_FRACTIONS[slotIdx];
          const landY = h * 0.81;

          const uid = `para-${Date.now()}-${++uidCounterRef.current}`;
          const newPara: Parachuter = {
            uid,
            animal,
            startX: x,
            startY: y,
            landX,
            landY,
            x,
            y,
            startedAt: now,
            landed: false,
            isCelebrating: false,
            showBubble: true,
            bubbleKey: 1,
          };

          setParachuters((prev) => {
            const next = [...prev, newPara];
            const trimmed =
              next.length > MAX_LANDED_ANIMALS
                ? next.slice(next.length - MAX_LANDED_ANIMALS)
                : next;
            parachutersRef.current = trimmed;
            return trimmed;
          });
          scheduleBubbleHide(uid);
        }

        // Trailing launch smoke puffs
        if (now - lastSmokeRef.current > 48) {
          lastSmokeRef.current = now;
          const rad = ((angleDeg - 90) * Math.PI) / 180;
          const tailX = x - Math.cos(rad) * 95;
          const tailY = y - Math.sin(rad) * 95;
          setSmokes((prev) => [
            ...prev.slice(-26),
            {
              id: ++smokeIdRef.current,
              x: tailX + (Math.random() - 0.5) * 14,
              y: tailY + (Math.random() - 0.5) * 14,
              scale: 0.7 + Math.random() * 0.35,
              opacity: 0.85,
            },
          ]);
        }

        // Rocket cleared the right side → wait for the parachuting animal to land before next rocket!
        if (t >= 1) {
          rocketExitedRef.current = true;
          const allLanded =
            droppedRef.current && parachutersRef.current.every((p) => p.landed);
          if (allLanded) {
            phaseRef.current = 'parachuting';
            setPhase('parachuting');
            bringNextRocket();
          } else {
            phaseRef.current = 'parachuting';
            setPhase('parachuting');
          }
        }
      }

      // 2. Fade & expand smoke puffs
      setSmokes((prev) =>
        prev.length === 0
          ? prev
          : prev
              .map((s) => ({
                ...s,
                scale: s.scale + 0.04,
                opacity: s.opacity - 0.028,
              }))
              .filter((s) => s.opacity > 0)
      );

      // 3. Smoothly drift active parachuting animals downward to the meadow
      const hasFalling = parachutersRef.current.some((p) => !p.landed);
      if (hasFalling) {
        let justFinishedAll = false;
        const nextList = parachutersRef.current.map((p) => {
          if (p.landed) return p;
          const pt = Math.min(1, (now - p.startedAt) / PARACHUTE_DURATION_MS);
          const ease = 1 - Math.pow(1 - pt, 2.2);
          const curX =
            p.startX + (p.landX - p.startX) * ease + Math.sin(pt * Math.PI * 3) * 18 * (1 - pt);
          const curY = p.startY + (p.landY - p.startY) * pt;
          if (pt >= 1) {
            return { ...p, x: p.landX, y: p.landY, landed: true };
          }
          return { ...p, x: curX, y: curY };
        });
        justFinishedAll =
          nextList.every((p) => p.landed) &&
          phaseRef.current === 'parachuting' &&
          rocketExitedRef.current &&
          !cooldownTimerRef.current;

        parachutersRef.current = nextList;
        setParachuters(nextList);

        // Animal just touched down! Now bring in the next rocket.
        if (justFinishedAll) {
          bringNextRocket();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [windowSize, getArcPoints, scheduleBubbleHide, bringNextRocket]);

  const handleLaunch = useCallback(() => {
    if (phaseRef.current !== 'ready') return;
    if (parachutersRef.current.some((p) => !p.landed)) return;
    getAudioContext();

    // Immediately consume the launched animal & increment counter on every launch click!
    justCompletedRef.current = false;
    if (queueRef.current.length === 0) {
      queueRef.current = shuffleRocketIds(ALL_ANIMAL_IDS);
    }
    const launchedId = queueRef.current[0];
    queueRef.current = queueRef.current.slice(1);
    saveRocketQueue(queueRef.current);
    if (queueRef.current.length === 0) {
      justCompletedRef.current = true;
    }
    setCurrentAnimal(ALL_ANIMALS[launchedId]);
    currentAnimalRef.current = ALL_ANIMALS[launchedId];
    setProgress(getRocketProgress());

    launchStartRef.current = 0;
    droppedRef.current = false;
    rocketExitedRef.current = false;
    lastSmokeRef.current = 0;
    phaseRef.current = 'launching';
    setPhase('launching');
    playRocketLaunchSound();
  }, [getRocketProgress]);

  const handleParachuterClick = useCallback(
    (e: React.MouseEvent, para: Parachuter) => {
      e.stopPropagation();
      getAudioContext();
      playAnimalSound(para.animal.soundType, para.animal.soundUrl, para.animal.id);

      setParachuters((prev) =>
        prev.map((p) =>
          p.uid === para.uid
            ? { ...p, isCelebrating: true, showBubble: true, bubbleKey: p.bubbleKey + 1 }
            : p
        )
      );

      const prevT = celebrateTimersRef.current.get(para.uid);
      if (prevT) clearTimeout(prevT);
      const t = setTimeout(() => {
        setParachuters((prev) =>
          prev.map((p) => (p.uid === para.uid ? { ...p, isCelebrating: false } : p))
        );
        celebrateTimersRef.current.delete(para.uid);
      }, 900);
      celebrateTimersRef.current.set(para.uid, t);

      scheduleBubbleHide(para.uid);
    },
    [scheduleBubbleHide]
  );

  const handleReset = useCallback(() => {
    if (cooldownTimerRef.current) {
      clearTimeout(cooldownTimerRef.current);
      cooldownTimerRef.current = null;
    }
    bubbleTimersRef.current.forEach((t) => clearTimeout(t));
    bubbleTimersRef.current.clear();
    celebrateTimersRef.current.forEach((t) => clearTimeout(t));
    celebrateTimersRef.current.clear();

    const freshQueue = shuffleRocketIds(ALL_ANIMAL_IDS);
    queueRef.current = freshQueue;
    justCompletedRef.current = false;
    saveRocketQueue(freshQueue);
    const first = ALL_ANIMALS[freshQueue[0]];
    setCurrentAnimal(first);
    currentAnimalRef.current = first;
    setProgress(getRocketProgress());
    setParachuters([]);
    parachutersRef.current = [];
    setSmokes([]);
    setApexBurst(null);
    setRocketHasAnimal(true);
    setRocketEnterKey((k) => k + 1);
    droppedRef.current = false;
    rocketExitedRef.current = false;
    landSlotRef.current = 0;
    launchStartRef.current = 0;
    phaseRef.current = 'ready';
    setPhase('ready');
  }, [getRocketProgress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
      }
      handleLaunch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleLaunch]);

  const handleScreenTap = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('header') ||
      target.closest('button') ||
      target.closest('[data-env-control]')
    ) {
      return;
    }
    handleLaunch();
  };

  // Sync rocket initial transform right on mount / resize / return to ready (vertical 0°)
  useEffect(() => {
    if (phase === 'ready' && rocketDomRef.current) {
      const { p0: start } = getArcPoints(windowSize.width, windowSize.height);
      rocketDomRef.current.style.transform = `translate3d(${start.x}px, ${start.y}px, 0) translate(-50%, -50%) rotate(0deg)`;
    }
  }, [phase, rocketEnterKey, windowSize.width, windowSize.height, getArcPoints]);

  const { p0 } = getArcPoints(windowSize.width, windowSize.height);

  const getPromptText = () => {
    if (phase === 'launching') {
      return droppedRef.current
        ? `Wheee! Here comes ${currentAnimal.name}!`
        : `3... 2... 1... Blast off, ${currentAnimal.name}!`;
    }
    if (phase === 'parachuting') {
      return `Float down safely, ${currentAnimal.name}!`;
    }
    if (progress.justCompletedCycle || progress.pickedCount === progress.totalCount) {
      return 'All 29 animals launched! Tap to launch again!';
    }
    return `Tap rocket or press a key to launch ${currentAnimal.name}!`;
  };

  return (
    <div
      onClick={handleScreenTap}
      className={`relative w-screen h-screen overflow-hidden flex flex-col justify-between select-none cursor-pointer transition-colors duration-1000 ${
        isNightMode ? 'bg-[#070B19]' : 'bg-sky-200'
      }`}
      style={{ touchAction: 'manipulation' }}
    >
      {/* Top HUD */}
      <header className="relative z-40 flex items-center justify-between px-2 sm:px-6 py-2 sm:py-2.5 bg-white/90 backdrop-blur-md border-b border-rose-200 shadow-sm gap-2">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBackToHub();
            }}
            title="Back to Games Hub"
            className="p-1.5 sm:p-2 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-200 text-rose-950 transition-all active:scale-95 shrink-0"
          >
            <Home className="w-4 h-4" />
          </button>
          <span className="text-base sm:text-xl font-black tracking-tight text-rose-950 font-['Fredoka'] whitespace-nowrap">
            🚀 Rocket Launch
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="px-2.5 sm:px-4 py-1 bg-rose-100/90 text-rose-900 rounded-full font-semibold text-xs sm:text-sm border border-rose-300 shadow-inner max-w-[200px] sm:max-w-none truncate">
            {getPromptText()}
          </div>
          <div
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-bold border transition-all ${
              progress.pickedCount === progress.totalCount
                ? 'bg-amber-300 border-amber-500 text-amber-950 shadow-sm animate-pulse'
                : 'bg-rose-50/90 border-rose-300 text-rose-900 shadow-inner'
            }`}
            title="Every animal rides the rocket once before repeating!"
          >
            <span>{progress.pickedCount === progress.totalCount ? '🌟' : '🐾'}</span>
            <span className="hidden xl:inline text-[11px]">Launched:</span>
            <span className="font-mono text-rose-950 font-bold text-xs sm:text-sm">
              {progress.pickedCount}
            </span>
            <span className="text-rose-500">/</span>
            <span className="font-mono text-rose-950 font-bold text-xs sm:text-sm">
              {progress.totalCount}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            title={soundEnabled ? 'Mute Sounds' : 'Turn on Sounds'}
            className={`p-1.5 sm:p-2 rounded-xl border text-sm font-medium transition-all ${
              soundEnabled
                ? 'bg-rose-100 border-rose-300 text-rose-900 hover:bg-rose-200'
                : 'bg-stone-200 border-stone-300 text-stone-500 hover:bg-stone-300'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            title="Restart rocket launch"
            className="p-1.5 sm:p-2 rounded-xl border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-200 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFullscreen();
            }}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Toddler Fullscreen'}
            className="p-1.5 sm:p-2 rounded-xl border border-rose-300 bg-rose-500 text-white hover:bg-rose-600 transition-all shadow-sm"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Shared Living Sky Environment + Hills + Launch Pad */}
      <SkyEnvironment
        isNightMode={isNightMode}
        onToggleNightMode={onToggleNightMode}
        isRaining={isRaining}
        onToggleRain={onToggleRain}
      >
        {/* Distant soft hills */}
        <svg
          className="absolute bottom-[16%] w-full h-44 sm:h-56 z-0 pointer-events-none transition-colors duration-1000"
          preserveAspectRatio="none"
          viewBox="0 0 1440 220"
        >
          <path
            d="M 0 220 L 0 120 Q 240 40 520 110 Q 820 175 1120 85 Q 1320 35 1440 90 L 1440 220 Z"
            fill={isNightMode ? '#064E3B' : '#86EFAC'}
            opacity={isNightMode ? 0.85 : 0.9}
          />
        </svg>

        {/* Foreground grassy landing meadow */}
        <svg
          className="absolute bottom-0 w-full h-[26%] z-[2] pointer-events-none transition-colors duration-1000"
          preserveAspectRatio="none"
          viewBox="0 0 1440 220"
        >
          <path
            d="M 0 65 Q 360 110 720 65 Q 1080 25 1440 70 L 1440 220 L 0 220 Z"
            fill={isNightMode ? '#064E3B' : '#4ADE80'}
          />
          <path
            d="M 0 115 Q 400 85 780 125 Q 1120 155 1440 110 L 1440 220 L 0 220 Z"
            fill={isNightMode ? '#04382A' : '#22C55E'}
          />
          {/* Meadow wildflowers */}
          <g fill={isNightMode ? '#FDE047' : '#FFFFFF'} opacity="0.9">
            <circle cx="480" cy="165" r="4" />
            <circle cx="710" cy="180" r="3.5" />
            <circle cx="940" cy="168" r="4" />
            <circle cx="1180" cy="176" r="3.5" />
          </g>
          <g fill="#FB7185" opacity="0.85">
            <circle cx="560" cy="178" r="3.5" />
            <circle cx="830" cy="164" r="3.5" />
            <circle cx="1060" cy="184" r="3.5" />
          </g>
        </svg>

        {/* Launch Pad & Tiny Tower */}
        <div
          className="absolute z-[6] pointer-events-none"
          style={{ left: `${p0.x}px`, top: `${p0.y + 42}px`, transform: 'translateX(-50%)' }}
        >
          <svg viewBox="0 0 220 72" className="w-44 sm:w-52 h-auto drop-shadow-lg overflow-visible">
            {/* Small Launch Gantry Tower on the left */}
            <g stroke={isNightMode ? '#94A3B8' : '#475569'} strokeWidth="3.5" fill="none">
              <line x1="28" y1="42" x2="28" y2="-95" />
              <line x1="50" y1="42" x2="50" y2="-95" />
              <line x1="28" y1="15" x2="50" y2="0" />
              <line x1="50" y1="15" x2="28" y2="0" />
              <line x1="28" y1="-20" x2="50" y2="-35" />
              <line x1="50" y1="-20" x2="28" y2="-35" />
              <line x1="28" y1="-55" x2="50" y2="-70" />
              <line x1="50" y1="-55" x2="28" y2="-70" />
              {/* Retracted arm */}
              <line x1="50" y1="-60" x2="82" y2="-60" strokeWidth="4" />
            </g>
            {/* Flashing beacon on tower top */}
            <circle cx="39" cy="-98" r="5" fill="#EF4444" className="animate-pulse" />

            {/* Concrete Pad Base */}
            <rect x="16" y="42" width="188" height="22" rx="8" fill={isNightMode ? '#334155' : '#64748B'} stroke="#1E293B" strokeWidth="2.5" />
            <rect x="36" y="28" width="148" height="18" rx="6" fill={isNightMode ? '#475569' : '#94A3B8'} stroke="#1E293B" strokeWidth="2" />
            {/* Hazard Stripes */}
            {[48, 72, 96, 120, 144].map((sx) => (
              <rect key={sx} x={sx} y="32" width="12" height="10" rx="2" fill="#FACC15" />
            ))}
          </svg>
        </div>

        {/* Trailing Exhaust Smoke Puffs */}
        <div className="absolute inset-0 pointer-events-none z-[12] overflow-hidden">
          {smokes.map((s) => (
            <div
              key={s.id}
              className="absolute rounded-full bg-white shadow-sm"
              style={{
                left: `${s.x}px`,
                top: `${s.y}px`,
                width: '34px',
                height: '34px',
                opacity: s.opacity,
                transform: `translate(-50%, -50%) scale(${s.scale})`,
              }}
            />
          ))}
        </div>

        {/* Sparkle Pop Burst at Apex when Parachute Opens */}
        {apexBurst && (
          <div
            key={apexBurst.key}
            className="absolute z-[28] pointer-events-none -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${apexBurst.x}px`, top: `${apexBurst.y}px` }}
          >
            <svg viewBox="0 0 120 120" className="w-28 h-28 animate-ping">
              <circle cx="60" cy="60" r="36" fill="none" stroke="#FDE047" strokeWidth="5" />
              <circle cx="24" cy="30" r="6" fill="#FFFFFF" />
              <circle cx="96" cy="28" r="7" fill="#FEF08A" />
              <circle cx="22" cy="86" r="5" fill="#7DD3FC" />
              <circle cx="98" cy="88" r="6" fill="#FDA4AF" />
            </svg>
          </div>
        )}

        {/* Parachuting & Landed Full-Body Animals */}
        {parachuters.map((para, idx) => (
          <div
            key={para.uid}
            className="absolute z-[24] -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
            style={{ left: `${para.x}px`, top: `${para.y}px` }}
          >
            {/* Name Bubble */}
            {para.showBubble && (
              <div
                key={`bubble-${para.uid}-${para.bubbleKey}`}
                className={`absolute left-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 border-2 border-rose-400 shadow-lg text-rose-950 font-['Fredoka'] font-bold text-sm sm:text-base animate-pop-bubble z-30 ${
                  para.landed ? '-top-10' : '-top-[146px] sm:-top-[164px]'
                }`}
              >
                {para.animal.name}
              </div>
            )}

            <div className={!para.landed ? 'animate-parachute-sway flex flex-col items-center' : 'flex flex-col items-center'}>
              {/* Colorful Parachute Canopy (disappears softly on landing) */}
              {!para.landed && (
                <div className="-mt-[118px] sm:-mt-[132px] -mb-6 pointer-events-none">
                  <ParachuteCanopy colorIndex={idx} />
                </div>
              )}

              {/* Full-Body Animal SVG (clickable to replay sound!) */}
              <div
                onClick={(e) => handleParachuterClick(e, para)}
                onDoubleClick={(e) => e.stopPropagation()}
                title={`Tap ${para.animal.name}!`}
                className="pointer-events-auto cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              >
                <AnimalFigure
                  id={para.animal.id}
                  variant="full"
                  isCelebrating={para.isCelebrating}
                  className="!w-32 !h-32 sm:!w-40 sm:!h-40 md:!w-44 md:!h-44"
                />
              </div>
            </div>
          </div>
        ))}

        {/* Rocket on Pad (Idle, Vertical) or Flying Along Parabolic Arc */}
        {phase !== 'parachuting' && (
          <div
            ref={rocketDomRef}
            className="absolute top-0 left-0 z-[18] pointer-events-auto will-change-transform"
          >
            <div
              key={`inner-${rocketEnterKey}`}
              onClick={(e) => {
                e.stopPropagation();
                handleLaunch();
              }}
              onDoubleClick={(e) => e.stopPropagation()}
              title={`Tap to launch ${currentAnimal.name}!`}
              className={
                phase === 'ready'
                  ? 'animate-rocket-slide-in cursor-pointer hover:scale-105 active:scale-95 transition-transform'
                  : 'pointer-events-none'
              }
            >
              <div className={phase === 'ready' ? 'animate-rocket-idle' : ''}>
                <CartoonRocket
                  animal={rocketHasAnimal ? currentAnimal : null}
                  showFlame={phase === 'launching'}
                />
              </div>
            </div>
          </div>
        )}
      </SkyEnvironment>
    </div>
  );
}
