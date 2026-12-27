import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Home, Volume2, VolumeX, Maximize, Minimize, RotateCcw } from 'lucide-react';
import { AnimalData, AnimalId } from '../types';
import { ALL_ANIMALS, ALL_ANIMAL_IDS, AnimalCycleProgress } from '../data/animals';
import { AnimalFigure } from '../components/AnimalFigure';
import { JungleBackground } from '../components/JungleBackground';
import { playAnimalSound, getAudioContext } from '../utils/audio';

const MAX_PEEKING = 4;
const EXIT_ANIM_MS = 410;
const MIN_SPAWN_DELAY_MS = 1000;
// Enforce strictly > 4 turns between water animals (so after a water animal hides on turn t+4,
// there is at least 1 turn with an empty lake before the next water animal appears on turn t+5).
const MIN_WATER_DISTANCE = 5;
const STORAGE_KEY_JUNGLE = 'toddler_jungle_queue_v2';

// 6 pure lake/water animals + 23 land/shore animals = 29 total.
// With 6 water animals and 29 slots, EVERY consecutive pair of water animals fits with gap >= 5
// AND all 29 unique animals are guaranteed to appear exactly once per cycle (no repeats!).
const WATER_ANIMAL_IDS = new Set<AnimalId>([
  'turtle',
  'duck',
  'sea_lion',
  'crab',
  'whale',
  'octopus',
]);

const WATER_LIST: AnimalId[] = ALL_ANIMAL_IDS.filter((id) => WATER_ANIMAL_IDS.has(id));
const LAND_ANIMAL_IDS: AnimalId[] = ALL_ANIMAL_IDS.filter((id) => !WATER_ANIMAL_IDS.has(id));

function isWaterAnimal(id: AnimalId): boolean {
  return WATER_ANIMAL_IDS.has(id);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a complete 29-animal non-repeating cycle where:
 * - Every single one of the 29 animals appears EXACTLY once (never repeats).
 * - Every consecutive pair of water animals has distance >= MIN_WATER_DISTANCE (5),
 *   including across the boundary from the previous cycle.
 * - The first `excludeIds` are avoided in the opening slots so visible animals don't duplicate on rollover.
 */
function buildJungleCycleQueue(
  excludeIds: AnimalId[] = [],
  minFirstWaterPos = 0
): AnimalId[] {
  const waterCount = WATER_LIST.length; // 6
  const total = ALL_ANIMAL_IDS.length; // 29

  // Choose random valid water positions in [minFirstWaterPos .. total - 1] with gap >= 5
  const minPos = Math.min(minFirstWaterPos, total - 1 - (waterCount - 1) * MIN_WATER_DISTANCE);
  const maxExtra = Math.max(0, total - 1 - minPos - (waterCount - 1) * MIN_WATER_DISTANCE);
  const extras = new Array(waterCount).fill(0);
  for (let k = 0; k < maxExtra; k++) {
    const bucket = Math.floor(Math.random() * (waterCount + 1));
    if (bucket < waterCount) {
      extras[bucket] += 1;
    }
  }

  const waterPositions = new Set<number>();
  let pos = minPos + extras[0];
  waterPositions.add(pos);
  for (let i = 1; i < waterCount; i++) {
    pos += MIN_WATER_DISTANCE + extras[i];
    waterPositions.add(pos);
  }

  const shuffledWater = shuffle(WATER_LIST);
  const shuffledLand = shuffle(LAND_ANIMAL_IDS);

  const queue: AnimalId[] = [];
  let wi = 0;
  let li = 0;
  for (let idx = 0; idx < total; idx++) {
    if (waterPositions.has(idx)) {
      queue.push(shuffledWater[wi++]);
    } else {
      queue.push(shuffledLand[li++]);
    }
  }

  // Avoid immediately repeating any currently visible animal in the first 4 slots
  if (excludeIds.length > 0) {
    const excluded = new Set(excludeIds);
    for (let i = 0; i < Math.min(MAX_PEEKING, queue.length); i++) {
      if (!excluded.has(queue[i])) continue;
      const wantWater = isWaterAnimal(queue[i]);
      const swapIdx = queue.findIndex(
        (id, j) => j >= MAX_PEEKING && isWaterAnimal(id) === wantWater && !excluded.has(id)
      );
      if (swapIdx !== -1) {
        [queue[i], queue[swapIdx]] = [queue[swapIdx], queue[i]];
      }
    }
  }

  return queue;
}

interface JungleDeckState {
  queue: AnimalId[];
  justCompletedCycle: boolean;
}

function loadJungleQueue(): AnimalId[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY_JUNGLE);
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
  return buildJungleCycleQueue();
}

function saveJungleQueue(ids: AnimalId[]) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY_JUNGLE, JSON.stringify(ids));
    }
  } catch {
    // ignore storage errors
  }
}

type SpotId =
  | 'tree-left'
  | 'tree-right'
  | 'bush-far-left'
  | 'bush-mid-left'
  | 'bush-mid-right'
  | 'bush-far-right'
  | 'water-lake';

type PeekDirection = 'up' | 'left' | 'right' | 'water';

interface HidingSpot {
  id: SpotId;
  kind: 'bush' | 'tree' | 'water';
  direction: PeekDirection;
  style: React.CSSProperties;
  zIndex: number;
  flowerColor?: string;
}

const HIDING_SPOTS: HidingSpot[] = [
  {
    id: 'tree-left',
    kind: 'tree',
    direction: 'right',
    style: { left: '3%', bottom: '19%' },
    zIndex: 8,
  },
  {
    id: 'tree-right',
    kind: 'tree',
    direction: 'left',
    style: { right: '3%', bottom: '19%' },
    zIndex: 8,
  },
  {
    id: 'bush-far-left',
    kind: 'bush',
    direction: 'up',
    style: { left: '12%', bottom: '5%' },
    zIndex: 13,
    flowerColor: '#F43F5E',
  },
  {
    id: 'bush-mid-left',
    kind: 'bush',
    direction: 'up',
    style: { left: '27%', bottom: '12%' },
    zIndex: 11,
    flowerColor: '#FBBF24',
  },
  {
    id: 'water-lake',
    kind: 'water',
    direction: 'water',
    style: { left: '50%', bottom: '2%' },
    zIndex: 10,
  },
  {
    id: 'bush-mid-right',
    kind: 'bush',
    direction: 'up',
    style: { left: '73%', bottom: '12%' },
    zIndex: 11,
    flowerColor: '#F97316',
  },
  {
    id: 'bush-far-right',
    kind: 'bush',
    direction: 'up',
    style: { left: '88%', bottom: '5%' },
    zIndex: 13,
    flowerColor: '#A855F7',
  },
];

const LAND_SPOTS: HidingSpot[] = HIDING_SPOTS.filter((s) => s.kind !== 'water');

interface PeekingAnimal {
  uid: string;
  spotId: SpotId;
  animal: AnimalData;
  phase: 'active' | 'exiting';
  isCelebrating: boolean;
  bubbleKey: number;
  showBubble: boolean;
}

export interface JungleGameProps {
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

const PalmTreeSvg: React.FC<{ isNight: boolean; flip?: boolean }> = ({ isNight, flip = false }) => {
  const trunkFill = isNight ? '#5C3D2E' : '#92400E';
  const trunkStripe = isNight ? '#3E2723' : '#78350F';
  const leafDark = isNight ? '#064E3B' : '#15803D';
  const leafLight = isNight ? '#047857' : '#22C55E';

  return (
    <svg
      viewBox="0 0 220 340"
      className={`w-40 sm:w-52 md:w-60 h-auto overflow-visible drop-shadow-xl ${
        flip ? '-scale-x-100' : ''
      }`}
    >
      <path
        d="M 48 340 Q 42 220 82 96 L 106 100 Q 74 225 84 340 Z"
        fill={trunkFill}
        stroke={trunkStripe}
        strokeWidth="3"
      />
      {[135, 175, 215, 255, 295].map((y, i) => (
        <path
          key={y}
          d={`M ${68 - i * 4} ${y} Q ${80 - i * 4} ${y + 6} ${90 - i * 5} ${y + 2}`}
          stroke={trunkStripe}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <circle cx="88" cy="108" r="10" fill={trunkStripe} />
      <circle cx="104" cy="106" r="10" fill={trunkFill} />
      <circle cx="96" cy="117" r="9" fill={trunkStripe} />
      <g className="animate-sway-gentle" style={{ transformOrigin: '94px 96px' }}>
        <path d="M 94 96 Q 40 42 4 74 Q 44 76 92 102 Z" fill={leafDark} />
        <path d="M 94 96 Q 38 18 26 20 Q 60 52 94 98 Z" fill={leafLight} />
        <path d="M 94 96 Q 112 24 156 12 Q 134 52 98 98 Z" fill={leafLight} />
        <path d="M 96 98 Q 160 36 212 64 Q 162 72 98 104 Z" fill={leafDark} />
        <path d="M 96 100 Q 158 92 204 128 Q 154 114 96 108 Z" fill={leafLight} />
        <path d="M 92 100 Q 34 106 8 142 Q 48 122 92 108 Z" fill={leafLight} />
      </g>
      <path d="M 30 340 Q 20 302 6 312 Q 26 320 40 340 Z" fill={leafDark} />
      <path d="M 86 340 Q 108 302 126 312 Q 104 322 80 340 Z" fill={leafLight} />
    </svg>
  );
};

const BushSvg: React.FC<{ isNight: boolean; flowerColor?: string }> = ({
  isNight,
  flowerColor = '#F43F5E',
}) => {
  const bushDark = isNight ? '#064E3B' : '#15803D';
  const bushMid = isNight ? '#065F46' : '#16A34A';
  const bushLight = isNight ? '#047857' : '#22C55E';
  const leafHighlight = isNight ? '#10B981' : '#4ADE80';

  return (
    <svg viewBox="0 0 240 120" className="w-36 sm:w-44 md:w-52 h-auto drop-shadow-xl">
      <path d="M 28 96 Q 6 64 2 74 Q 18 88 38 104 Z" fill={bushDark} />
      <path d="M 212 96 Q 234 64 238 74 Q 222 88 202 104 Z" fill={bushDark} />
      <circle cx="52" cy="78" r="34" fill={bushDark} />
      <circle cx="188" cy="78" r="34" fill={bushDark} />
      <circle cx="92" cy="60" r="40" fill={bushMid} />
      <circle cx="148" cy="60" r="40" fill={bushMid} />
      <circle cx="120" cy="72" r="44" fill={bushLight} />
      <rect x="20" y="74" width="200" height="44" rx="20" fill={bushLight} />
      <path d="M 78 44 Q 90 34 102 44" stroke={leafHighlight} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.65" />
      <path d="M 134 46 Q 148 36 160 48" stroke={leafHighlight} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.65" />
      <path d="M 46 66 Q 56 58 66 66" stroke={leafHighlight} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
      <g>
        <circle cx="72" cy="82" r="7" fill={flowerColor} />
        <circle cx="72" cy="82" r="2.8" fill="#FEF08A" />
        <circle cx="166" cy="78" r="6" fill={flowerColor} />
        <circle cx="166" cy="78" r="2.4" fill="#FEF08A" />
        <circle cx="122" cy="96" r="5" fill="#FDE047" />
        <circle cx="122" cy="96" r="2" fill="#F97316" />
      </g>
    </svg>
  );
};

/** Back layer of the jungle waterfall cliff & upper lake surface (sits behind water animals) */
const LakeBackSvg: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const rockDark = isNight ? '#334155' : '#64748B';
  const rockMid = isNight ? '#475569' : '#94A3B8';
  const rockLight = isNight ? '#64748B' : '#CBD5E1';
  const mossTop = isNight ? '#065F46' : '#22C55E';
  const waterDeep = isNight ? '#0C4A6E' : '#0284C7';
  const waterMid = isNight ? '#0369A1' : '#38BDF8';
  const foamColor = isNight ? '#BAE6FD' : '#E0F2FE';

  return (
    <svg
      viewBox="0 0 420 270"
      className="w-[290px] sm:w-[370px] md:w-[440px] h-auto overflow-visible drop-shadow-xl"
    >
      {/* Rocky Cliff behind the Waterfall */}
      <path
        d="M 108 158 L 118 76 Q 130 52 162 48 L 258 46 Q 290 52 302 80 L 312 158 Z"
        fill={rockDark}
      />
      <path
        d="M 124 156 L 134 78 Q 146 60 174 58 L 246 56 Q 274 62 284 82 L 294 156 Z"
        fill={rockMid}
      />
      {/* Left & Right Rock Boulders framing waterfall */}
      <ellipse cx="144" cy="128" rx="34" ry="26" fill={rockDark} />
      <ellipse cx="140" cy="122" rx="28" ry="20" fill={rockMid} />
      <ellipse cx="276" cy="130" rx="34" ry="26" fill={rockDark} />
      <ellipse cx="280" cy="124" rx="28" ry="20" fill={rockMid} />
      {/* Mossy cap across top of waterfall ledge */}
      <path
        d="M 116 74 Q 140 44 176 50 Q 210 38 244 48 Q 278 44 304 74 Q 278 86 242 74 Q 210 82 178 72 Q 142 84 116 74 Z"
        fill={mossTop}
      />
      {/* Little waterfall ferns */}
      <path d="M 122 68 Q 100 44 92 52 Q 108 66 126 76 Z" fill={isNight ? '#064E3B' : '#15803D'} />
      <path d="M 298 68 Q 320 44 328 52 Q 312 66 294 76 Z" fill={isNight ? '#064E3B' : '#15803D'} />

      {/* Cascading Waterfall Column */}
      <rect x="176" y="64" width="68" height="106" rx="10" fill={waterMid} />
      <rect x="184" y="64" width="52" height="106" fill={waterDeep} opacity="0.28" />
      {/* Animated vertical water streaks */}
      <g stroke={foamColor} strokeWidth="5" strokeLinecap="round" fill="none">
        <line x1="190" y1="68" x2="190" y2="166" className="animate-waterfall-flow" />
        <line
          x1="210"
          y1="66"
          x2="210"
          y2="168"
          className="animate-waterfall-flow"
          style={{ animationDelay: '-0.3s' }}
        />
        <line
          x1="230"
          y1="68"
          x2="230"
          y2="166"
          className="animate-waterfall-flow"
          style={{ animationDelay: '-0.55s' }}
        />
      </g>
      {/* Top waterfall lip foam */}
      <ellipse cx="210" cy="65" rx="36" ry="7" fill={foamColor} opacity="0.95" />
      {/* Splash mist clouds at base of waterfall */}
      <g fill={foamColor} opacity="0.9" className="animate-water-ripple">
        <circle cx="182" cy="166" r="10" />
        <circle cx="202" cy="164" r="13" />
        <circle cx="222" cy="164" r="12" />
        <circle cx="238" cy="167" r="9" />
      </g>

      {/* Back half of the lake basin */}
      <ellipse cx="210" cy="206" rx="196" ry="56" fill={waterDeep} />
      <ellipse cx="210" cy="202" rx="184" ry="48" fill={waterMid} />
      {/* Back shore stones */}
      <ellipse cx="64" cy="168" rx="22" ry="12" fill={rockMid} />
      <ellipse cx="86" cy="172" rx="14" ry="8" fill={rockLight} opacity="0.7" />
      <ellipse cx="356" cy="168" rx="22" ry="12" fill={rockMid} />
      <ellipse cx="334" cy="172" rx="14" ry="8" fill={rockLight} opacity="0.7" />
      {/* Cattails / reeds on the left and right edges */}
      <g stroke={isNight ? '#065F46' : '#15803D'} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M 40 198 Q 34 156 26 138" />
        <path d="M 52 200 Q 50 158 54 142" />
        <path d="M 380 198 Q 386 156 394 138" />
        <path d="M 368 200 Q 370 158 366 142" />
      </g>
      <ellipse cx="26" cy="138" rx="4.5" ry="11" fill="#78350F" transform="rotate(-18 26 138)" />
      <ellipse cx="394" cy="138" rx="4.5" ry="11" fill="#78350F" transform="rotate(18 394 138)" />
    </svg>
  );
};

/** Front rim of the lake & ripples (sits in front of water animals' lower bodies) */
const LakeFrontSvg: React.FC<{ isNight: boolean; splashKey: number }> = ({
  isNight,
  splashKey,
}) => {
  const waterDeep = isNight ? '#0C4A6E' : '#0284C7';
  const waterMid = isNight ? '#0369A1' : '#38BDF8';
  const waterLight = isNight ? '#7DD3FC' : '#BAE6FD';
  const rimBank = isNight ? '#064E3B' : '#16A34A';

  return (
    <div className="relative w-[290px] sm:w-[370px] md:w-[440px] pointer-events-none">
      {/* Splash burst whenever a water animal jumps in or hides */}
      {splashKey > 0 && (
        <div
          key={`splash-${splashKey}`}
          className="absolute left-1/2 -top-4 w-44 h-12 animate-water-splash"
        >
          <svg viewBox="0 0 180 50" className="w-full h-full">
            <path d="M 28 42 Q 16 14 34 10 Q 38 26 48 42 Z" fill={waterLight} />
            <path d="M 152 42 Q 164 14 146 10 Q 142 26 132 42 Z" fill={waterLight} />
            <circle cx="58" cy="18" r="5" fill="#E0F2FE" />
            <circle cx="122" cy="16" r="5.5" fill="#E0F2FE" />
            <circle cx="90" cy="12" r="4" fill="#FFFFFF" />
          </svg>
        </div>
      )}

      <svg viewBox="0 0 420 90" className="w-full h-auto overflow-visible">
        {/* Front mossy shoreline edge */}
        <path
          d="M 10 34 Q 210 92 410 34 Q 402 74 210 88 Q 18 74 10 34 Z"
          fill={rimBank}
        />
        {/* Front water overlap covering animal bottom */}
        <path
          d="M 16 26 Q 112 44 210 42 Q 308 44 404 26 Q 384 68 210 74 Q 36 68 16 26 Z"
          fill={waterMid}
        />
        <path
          d="M 28 38 Q 210 78 392 38 Q 370 68 210 74 Q 50 68 28 38 Z"
          fill={waterDeep}
          opacity="0.35"
        />
        {/* Shimmering animated ripples */}
        <g stroke={waterLight} strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M 122 44 Q 210 56 298 44" className="animate-water-ripple" />
          <path
            d="M 152 56 Q 210 64 268 56"
            className="animate-water-ripple"
            style={{ animationDelay: '-1s' }}
          />
          <path d="M 74 42 Q 96 46 112 42" opacity="0.65" />
          <path d="M 308 42 Q 324 46 346 42" opacity="0.65" />
        </g>
        {/* Cute floating lily pad & pink lotus */}
        <g transform="translate(86 50)">
          <ellipse cx="0" cy="0" rx="22" ry="9" fill={isNight ? '#065F46' : '#22C55E'} />
          <polygon points="0,0 18,-6 22,2" fill={waterMid} />
          <circle cx="-4" cy="-3" r="5" fill="#F472B6" />
          <circle cx="3" cy="-4" r="4.5" fill="#FB7185" />
          <circle cx="-1" cy="-5" r="2.2" fill="#FEF08A" />
        </g>
        <g transform="translate(332 48)">
          <ellipse cx="0" cy="0" rx="18" ry="7.5" fill={isNight ? '#047857' : '#16A34A'} />
          <polygon points="0,0 -14,-5 -18,2" fill={waterMid} />
        </g>
      </svg>
    </div>
  );
};

export default function JungleGame({
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
  isNightMode,
  onToggleNightMode,
  isRaining,
  onToggleRain,
  onBackToHub,
}: JungleGameProps) {
  const deckRef = useRef<JungleDeckState>({
    queue: loadJungleQueue(),
    justCompletedCycle: false,
  });
  const turnRef = useRef<number>(1);
  const lastWaterTurnRef = useRef<number>(-999);

  const pickNextAnimal = useCallback(
    (activeIds: AnimalId[], nextTurn: number): AnimalData => {
      const deck = deckRef.current;
      deck.justCompletedCycle = false;

      // Refill with a brand-new 29-animal non-repeating cycle once all 29 have been shown
      if (deck.queue.length === 0) {
        const turnsSinceWater = nextTurn - lastWaterTurnRef.current;
        const minFirstWaterPos = Math.max(0, MIN_WATER_DISTANCE - turnsSinceWater);
        deck.queue = buildJungleCycleQueue(activeIds, minFirstWaterPos);
      }

      // Pop next unique animal from the front — GUARANTEES +1 counter on EVERY click!
      const selectedId = deck.queue.shift()!;
      saveJungleQueue(deck.queue);

      if (deck.queue.length === 0) {
        deck.justCompletedCycle = true;
      }

      if (isWaterAnimal(selectedId)) {
        lastWaterTurnRef.current = nextTurn;
      }

      return ALL_ANIMALS[selectedId];
    },
    []
  );

  const getDeckProgress = useCallback((): AnimalCycleProgress => {
    const total = ALL_ANIMAL_IDS.length;
    if (deckRef.current.justCompletedCycle) {
      return { pickedCount: total, totalCount: total, justCompletedCycle: true };
    }
    return {
      pickedCount: Math.max(0, total - deckRef.current.queue.length),
      totalCount: total,
      justCompletedCycle: false,
    };
  }, []);

  const chooseSpotForAnimal = useCallback(
    (
      animalId: AnimalId,
      occupied: PeekingAnimal[],
      evictedSpot: SpotId | null,
      lastVacated: SpotId | null
    ): SpotId => {
      if (isWaterAnimal(animalId)) {
        return 'water-lake';
      }
      const occupiedSpots = new Set(
        occupied.filter((p) => p.spotId !== evictedSpot).map((p) => p.spotId)
      );
      let freeSpots = LAND_SPOTS.filter((s) => !occupiedSpots.has(s.id));
      if (freeSpots.length === 0) {
        freeSpots = LAND_SPOTS.filter((s) => !evictedSpot || s.id !== evictedSpot);
      }
      const preferred = freeSpots.filter((s) => s.id !== lastVacated);
      const pool = preferred.length > 0 ? preferred : freeSpots;
      return pool[Math.floor(Math.random() * pool.length)].id;
    },
    []
  );

  const getHidingHint = useCallback((spotId: SpotId): string => {
    if (spotId === 'water-lake') {
      return "Someone's hiding in the water!";
    }
    if (spotId === 'tree-left' || spotId === 'tree-right') {
      return "Someone's hiding behind the tree!";
    }
    return "Someone's hiding under the bushes!";
  }, []);

  const peekUpcomingSpot = useCallback(
    (occupied: PeekingAnimal[], nextTurn: number, lastVacated: SpotId | null): SpotId => {
      const deck = deckRef.current;
      const activeItems = occupied.filter((p) => p.phase === 'active');
      const nextEvicted = activeItems.length >= MAX_PEEKING ? activeItems[0] : null;
      const remainingActiveIds = activeItems
        .filter((p) => !nextEvicted || p.uid !== nextEvicted.uid)
        .map((p) => p.animal.id);

      // Peek (or prepare next cycle without losing justCompletedCycle display flag)
      if (deck.queue.length === 0) {
        const turnsSinceWater = nextTurn - lastWaterTurnRef.current;
        const minFirstWaterPos = Math.max(0, MIN_WATER_DISTANCE - turnsSinceWater);
        deck.queue = buildJungleCycleQueue(remainingActiveIds, minFirstWaterPos);
      }
      const nextId = deck.queue[0];
      return chooseSpotForAnimal(
        nextId,
        activeItems,
        nextEvicted ? nextEvicted.spotId : null,
        lastVacated
      );
    },
    [chooseSpotForAnimal]
  );

  const [peeks, setPeeks] = useState<PeekingAnimal[]>(() => {
    // Start with 1 animal peeking silently (sound plays on tap/click!)
    const initialAnimal = pickNextAnimal([], 1);
    const initialSpot: SpotId = isWaterAnimal(initialAnimal.id) ? 'water-lake' : 'bush-mid-left';
    return [
      {
        uid: `peek-init-${Date.now()}`,
        spotId: initialSpot,
        animal: initialAnimal,
        phase: 'active',
        isCelebrating: false,
        bubbleKey: 1,
        showBubble: true,
      },
    ];
  });
  const [progress, setProgress] = useState<AnimalCycleProgress>(() => getDeckProgress());
  const [rustlingSpots, setRustlingSpots] = useState<Record<string, number>>({});
  const [splashKey, setSplashKey] = useState(0);
  const [revealText, setRevealText] = useState<string | null>(null);
  const nextSpotRef = useRef<SpotId>('bush-mid-right');
  const [hintText, setHintText] = useState<string>(() => {
    const firstNext = peekUpcomingSpot(peeks, 2, null);
    nextSpotRef.current = firstNext;
    return getHidingHint(firstNext);
  });

  const peeksRef = useRef<PeekingAnimal[]>(peeks);
  peeksRef.current = peeks;
  const lastVacatedSpotRef = useRef<SpotId | null>(null);
  const lastSpawnTimeRef = useRef<number>(0);
  const cleanupTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const celebrateTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const bubbleTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const uidCounterRef = useRef(0);

  useEffect(() => {
    const initial = peeksRef.current[0];
    if (initial) {
      const t = setTimeout(() => {
        setPeeks((prev) => prev.map((p) => (p.uid === initial.uid ? { ...p, showBubble: false } : p)));
      }, 2200);
      bubbleTimersRef.current.set(initial.uid, t);
    }

    return () => {
      cleanupTimersRef.current.forEach((t) => clearTimeout(t));
      celebrateTimersRef.current.forEach((t) => clearTimeout(t));
      bubbleTimersRef.current.forEach((t) => clearTimeout(t));
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    };
  }, []);

  const triggerRustle = useCallback((spotId: SpotId) => {
    if (spotId === 'water-lake') {
      setSplashKey((k) => k + 1);
    } else {
      setRustlingSpots((prev) => ({ ...prev, [spotId]: (prev[spotId] || 0) + 1 }));
    }
  }, []);

  const scheduleBubbleHide = useCallback((uid: string) => {
    const existing = bubbleTimersRef.current.get(uid);
    if (existing) clearTimeout(existing);
    const t = setTimeout(() => {
      setPeeks((prev) => prev.map((p) => (p.uid === uid ? { ...p, showBubble: false } : p)));
      bubbleTimersRef.current.delete(uid);
    }, 2200);
    bubbleTimersRef.current.set(uid, t);
  }, []);

  const spawnNextPeek = useCallback(() => {
    const now = Date.now();
    if (now - lastSpawnTimeRef.current < MIN_SPAWN_DELAY_MS) {
      return;
    }
    lastSpawnTimeRef.current = now;

    getAudioContext();

    const current = peeksRef.current;
    const activeItems = current.filter((p) => p.phase === 'active');

    // FIFO eviction when already showing 4 peeking animals
    let evicted: PeekingAnimal | null = null;
    if (activeItems.length >= MAX_PEEKING) {
      evicted = activeItems[0];
      lastVacatedSpotRef.current = evicted.spotId;
    }

    const nextTurn = turnRef.current + 1;
    turnRef.current = nextTurn;

    // Pick next unique animal from the queue & place it in the EXACT spot promised by the hint!
    const remainingActiveIds: AnimalId[] = activeItems
      .filter((p) => !evicted || p.uid !== evicted.uid)
      .map((p) => p.animal.id);
    const nextAnimal = pickNextAnimal(remainingActiveIds, nextTurn);

    const chosenSpotId: SpotId = isWaterAnimal(nextAnimal.id)
      ? 'water-lake'
      : nextSpotRef.current !== 'water-lake'
      ? nextSpotRef.current
      : chooseSpotForAnimal(
          nextAnimal.id,
          activeItems,
          evicted ? evicted.spotId : null,
          lastVacatedSpotRef.current
        );

    const newUid = `peek-${Date.now()}-${++uidCounterRef.current}`;
    const newPeek: PeekingAnimal = {
      uid: newUid,
      spotId: chosenSpotId,
      animal: nextAnimal,
      phase: 'active',
      isCelebrating: false,
      bubbleKey: 1,
      showBubble: true,
    };

    const nextList = current.map((p) =>
      evicted && p.uid === evicted.uid ? { ...p, phase: 'exiting' as const, showBubble: false } : p
    );
    nextList.push(newPeek);

    peeksRef.current = nextList;
    setPeeks(nextList);
    setProgress(getDeckProgress());

    // Show reveal banner for 1s (matching input cooldown), then switch back to the next hiding clue
    setRevealText(`Peek-a-boo!! It's ${nextAnimal.name}!`);
    const upcomingSpot = peekUpcomingSpot(nextList, nextTurn + 1, lastVacatedSpotRef.current);
    nextSpotRef.current = upcomingSpot;
    if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    revealTimerRef.current = setTimeout(() => {
      setRevealText(null);
      setHintText(getHidingHint(upcomingSpot));
      revealTimerRef.current = null;
    }, MIN_SPAWN_DELAY_MS);

    triggerRustle(chosenSpotId);
    if (evicted) {
      triggerRustle(evicted.spotId);
      const evictedUid = evicted.uid;
      const removeTimer = setTimeout(() => {
        setPeeks((prev) => {
          const filtered = prev.filter((p) => p.uid !== evictedUid);
          peeksRef.current = filtered;
          return filtered;
        });
        cleanupTimersRef.current.delete(evictedUid);
      }, EXIT_ANIM_MS);
      cleanupTimersRef.current.set(evictedUid, removeTimer);
    }

    scheduleBubbleHide(newUid);
    playAnimalSound(nextAnimal.soundType, nextAnimal.soundUrl, nextAnimal.id);
  }, [
    chooseSpotForAnimal,
    getDeckProgress,
    getHidingHint,
    peekUpcomingSpot,
    pickNextAnimal,
    scheduleBubbleHide,
    triggerRustle,
  ]);

  const handleAnimalClick = useCallback(
    (e: React.MouseEvent, peek: PeekingAnimal) => {
      e.stopPropagation();
      if (peek.phase !== 'active') return;
      getAudioContext();

      playAnimalSound(peek.animal.soundType, peek.animal.soundUrl, peek.animal.id);
      triggerRustle(peek.spotId);

      setPeeks((prev) =>
        prev.map((p) =>
          p.uid === peek.uid
            ? { ...p, isCelebrating: true, showBubble: true, bubbleKey: p.bubbleKey + 1 }
            : p
        )
      );

      const prevCelebrate = celebrateTimersRef.current.get(peek.uid);
      if (prevCelebrate) clearTimeout(prevCelebrate);
      const cTimer = setTimeout(() => {
        setPeeks((prev) =>
          prev.map((p) => (p.uid === peek.uid ? { ...p, isCelebrating: false } : p))
        );
        celebrateTimersRef.current.delete(peek.uid);
      }, 900);
      celebrateTimersRef.current.set(peek.uid, cTimer);

      scheduleBubbleHide(peek.uid);
    },
    [scheduleBubbleHide, triggerRustle]
  );

  const handleReset = useCallback(() => {
    cleanupTimersRef.current.forEach((t) => clearTimeout(t));
    cleanupTimersRef.current.clear();
    celebrateTimersRef.current.forEach((t) => clearTimeout(t));
    celebrateTimersRef.current.clear();
    bubbleTimersRef.current.forEach((t) => clearTimeout(t));
    bubbleTimersRef.current.clear();
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }

    deckRef.current = { queue: buildJungleCycleQueue(), justCompletedCycle: false };
    saveJungleQueue(deckRef.current.queue);
    turnRef.current = 1;
    lastWaterTurnRef.current = -999;
    lastSpawnTimeRef.current = 0;
    lastVacatedSpotRef.current = null;

    const firstAnimal = pickNextAnimal([], 1);
    const firstSpot: SpotId = isWaterAnimal(firstAnimal.id) ? 'water-lake' : 'bush-mid-left';
    const newUid = `peek-reset-${Date.now()}-${++uidCounterRef.current}`;
    const fresh: PeekingAnimal[] = [
      {
        uid: newUid,
        spotId: firstSpot,
        animal: firstAnimal,
        phase: 'active',
        isCelebrating: false,
        bubbleKey: 1,
        showBubble: true,
      },
    ];
    peeksRef.current = fresh;
    setPeeks(fresh);
    setProgress(getDeckProgress());
    const upcomingSpot = peekUpcomingSpot(fresh, 2, null);
    nextSpotRef.current = upcomingSpot;
    setRevealText(null);
    setHintText(getHidingHint(upcomingSpot));
    triggerRustle(firstSpot);
    scheduleBubbleHide(newUid);
  }, [
    getDeckProgress,
    getHidingHint,
    peekUpcomingSpot,
    pickNextAnimal,
    scheduleBubbleHide,
    triggerRustle,
  ]);

  // Keyboard support: any non-modifier key reveals the next peeking animal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
      }
      spawnNextPeek();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spawnNextPeek]);

  const handleScreenTap = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('header') ||
      target.closest('button') ||
      target.closest('[data-env-control]')
    ) {
      return;
    }
    spawnNextPeek();
  };

  const getPeekAnimClass = (direction: PeekDirection, phase: 'active' | 'exiting') => {
    if (direction === 'water') {
      return phase === 'active' ? 'animate-water-pop-in' : 'animate-water-pop-out';
    }
    if (direction === 'right') {
      return phase === 'active' ? 'animate-peek-right-in' : 'animate-peek-right-out';
    }
    if (direction === 'left') {
      return phase === 'active' ? 'animate-peek-left-in' : 'animate-peek-left-out';
    }
    return phase === 'active' ? 'animate-peek-up-in' : 'animate-peek-up-out';
  };

  const getPromptText = () => {
    return revealText ?? hintText;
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
      <header className="relative z-40 flex items-center justify-between px-2 sm:px-6 py-2 sm:py-2.5 bg-white/90 backdrop-blur-md border-b border-emerald-200 shadow-sm gap-2">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBackToHub();
            }}
            title="Back to Games Hub"
            className="p-1.5 sm:p-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-200 text-emerald-950 transition-all active:scale-95 shrink-0"
          >
            <Home className="w-4 h-4" />
          </button>
          <span className="text-base sm:text-xl font-black tracking-tight text-emerald-950 font-['Fredoka'] whitespace-nowrap">
            🌴 Jungle Peek
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="px-2.5 sm:px-4 py-1 bg-emerald-100/90 text-emerald-900 rounded-full font-semibold text-xs sm:text-sm border border-emerald-300 shadow-inner max-w-[190px] sm:max-w-none truncate">
            {getPromptText()}
          </div>
          <div
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-bold border transition-all ${
              progress.pickedCount === progress.totalCount
                ? 'bg-amber-300 border-amber-500 text-amber-950 shadow-sm animate-pulse'
                : 'bg-emerald-50/90 border-emerald-300 text-emerald-900 shadow-inner'
            }`}
            title="Every animal peeks out once before any animal repeats!"
          >
            <span>{progress.pickedCount === progress.totalCount ? '🌟' : '🐾'}</span>
            <span className="hidden xl:inline text-[11px]">Animals:</span>
            <span className="font-mono text-emerald-950 font-bold text-xs sm:text-sm">
              {progress.pickedCount}
            </span>
            <span className="text-emerald-600">/</span>
            <span className="font-mono text-emerald-950 font-bold text-xs sm:text-sm">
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
                ? 'bg-emerald-100 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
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
            title="Restart jungle collection"
            className="p-1.5 sm:p-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-200 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFullscreen();
            }}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Toddler Fullscreen'}
            className="p-1.5 sm:p-2 rounded-xl border border-emerald-300 bg-emerald-500 text-white hover:bg-emerald-600 transition-all shadow-sm"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Sky + Layered Jungle + Waterfall Lake + Peeking Hiding Spots */}
      <JungleBackground
        isNightMode={isNightMode}
        onToggleNightMode={onToggleNightMode}
        isRaining={isRaining}
        onToggleRain={onToggleRain}
      >
        {HIDING_SPOTS.map((spot) => {
          const spotPeeks = peeks.filter((p) => p.spotId === spot.id);
          const rustleKey = rustlingSpots[spot.id] || 0;

          if (spot.kind === 'water') {
            return (
              <div
                key={spot.id}
                className="absolute -translate-x-1/2 pointer-events-none select-none"
                style={{ ...spot.style, zIndex: spot.zIndex }}
              >
                {/* Waterfall cliff & back water surface */}
                <div className="relative z-[1]">
                  <LakeBackSvg isNight={isNightMode} />
                </div>

                {/* Water animals swimming in the lake */}
                {spotPeeks.map((peek) => (
                  <div
                    key={peek.uid}
                    className={`absolute left-1/2 bottom-[6%] z-[2] ${getPeekAnimClass(
                      spot.direction,
                      peek.phase
                    )}`}
                  >
                    <div
                      onClick={(e) => handleAnimalClick(e, peek)}
                      onDoubleClick={(e) => e.stopPropagation()}
                      title={`Tap ${peek.animal.name}!`}
                      className="pointer-events-auto cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                    >
                      <AnimalFigure
                        id={peek.animal.id}
                        variant="full"
                        isCelebrating={peek.isCelebrating}
                        className="!w-36 !h-36 sm:!w-48 sm:!h-48 md:!w-56 md:!h-56"
                      />
                    </div>
                  </div>
                ))}

                {/* Front shoreline, ripples, lily pads & splash animation */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-[3]">
                  <LakeFrontSvg isNight={isNightMode} splashKey={splashKey} />
                </div>

                {/* Label anchored right above the animal's head, always above water */}
                {spotPeeks
                  .filter((p) => p.showBubble)
                  .map((peek) => (
                    <div
                      key={`label-${peek.uid}-${peek.bubbleKey}`}
                      className="absolute left-1/2 bottom-[6%] z-[35] pointer-events-none -translate-x-1/2 w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56"
                    >
                      <div className="absolute -top-7 sm:-top-9 left-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 border-2 border-emerald-400 shadow-lg text-emerald-950 font-['Fredoka'] font-bold text-sm sm:text-base animate-pop-bubble">
                        {peek.animal.name}
                      </div>
                    </div>
                  ))}
              </div>
            );
          }

          if (spot.kind === 'tree') {
            const isLeftTree = spot.id === 'tree-left';
            return (
              <div
                key={spot.id}
                className="absolute pointer-events-none select-none"
                style={{ ...spot.style, zIndex: spot.zIndex }}
              >
                {spotPeeks.map((peek) => (
                  <div
                    key={peek.uid}
                    className={`absolute top-[46%] ${
                      isLeftTree ? 'left-[34%]' : 'right-[34%]'
                    } z-[1] ${getPeekAnimClass(spot.direction, peek.phase)}`}
                  >
                    <div
                      onClick={(e) => handleAnimalClick(e, peek)}
                      onDoubleClick={(e) => e.stopPropagation()}
                      title={`Tap ${peek.animal.name}!`}
                      className="pointer-events-auto cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                    >
                      <AnimalFigure
                        id={peek.animal.id}
                        variant="full"
                        isCelebrating={peek.isCelebrating}
                        className="!w-36 !h-36 sm:!w-48 sm:!h-48 md:!w-56 md:!h-56"
                      />
                    </div>
                  </div>
                ))}

                <div
                  key={`tree-${rustleKey}`}
                  className={`relative z-[2] ${rustleKey > 0 ? 'animate-bush-rustle' : ''}`}
                >
                  <PalmTreeSvg isNight={isNightMode} flip={!isLeftTree} />
                </div>

                {/* Label sibling at z-[35] so it ALWAYS renders on top of palm trunk & fronds */}
                {spotPeeks
                  .filter((p) => p.showBubble)
                  .map((peek) => (
                    <div
                      key={`label-${peek.uid}-${peek.bubbleKey}`}
                      className={`absolute top-[46%] ${
                        isLeftTree ? 'left-[34%]' : 'right-[34%]'
                      } -translate-y-1/2 z-[35] pointer-events-none w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56`}
                    >
                      <div className="absolute -top-7 sm:-top-9 left-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 border-2 border-emerald-400 shadow-lg text-emerald-950 font-['Fredoka'] font-bold text-sm sm:text-base animate-pop-bubble">
                        {peek.animal.name}
                      </div>
                    </div>
                  ))}
              </div>
            );
          }

          // Bush hiding spot
          return (
            <div
              key={spot.id}
              className="absolute -translate-x-1/2 pointer-events-none select-none"
              style={{ ...spot.style, zIndex: spot.zIndex }}
            >
              {spotPeeks.map((peek) => (
                <div
                  key={peek.uid}
                  className={`absolute left-1/2 bottom-[30%] z-[1] ${getPeekAnimClass(
                    spot.direction,
                    peek.phase
                  )}`}
                >
                  <div
                    onClick={(e) => handleAnimalClick(e, peek)}
                    onDoubleClick={(e) => e.stopPropagation()}
                    title={`Tap ${peek.animal.name}!`}
                    className="pointer-events-auto cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                  >
                    <AnimalFigure
                      id={peek.animal.id}
                      variant="full"
                      isCelebrating={peek.isCelebrating}
                      className="!w-36 !h-36 sm:!w-48 sm:!h-48 md:!w-56 md:!h-56"
                    />
                  </div>
                </div>
              ))}

              <div
                key={`bush-${rustleKey}`}
                className={`relative z-[2] ${rustleKey > 0 ? 'animate-bush-rustle' : ''}`}
              >
                <BushSvg isNight={isNightMode} flowerColor={spot.flowerColor} />
              </div>

              {/* Label anchored right above the animal's head, always above bush */}
              {spotPeeks
                .filter((p) => p.showBubble)
                .map((peek) => (
                  <div
                    key={`label-${peek.uid}-${peek.bubbleKey}`}
                    className="absolute left-1/2 bottom-[30%] -translate-x-1/2 z-[35] pointer-events-none w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56"
                  >
                    <div className="absolute -top-7 sm:-top-9 left-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 border-2 border-emerald-400 shadow-lg text-emerald-950 font-['Fredoka'] font-bold text-sm sm:text-base animate-pop-bubble">
                      {peek.animal.name}
                    </div>
                  </div>
                ))}
            </div>
          );
        })}
      </JungleBackground>
    </div>
  );
}
