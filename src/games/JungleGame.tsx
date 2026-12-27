import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Home, Volume2, VolumeX, Maximize, Minimize, RotateCcw } from 'lucide-react';
import { AnimalData, AnimalId } from '../types';
import { ALL_ANIMALS, ALL_ANIMAL_IDS, AnimalCycleProgress } from '../data/animals';
import { AnimalFigure } from '../components/AnimalFigure';
import { JungleBackground } from '../components/JungleBackground';
import { playAnimalSound, getAudioContext } from '../utils/audio';

const MAX_PEEKING = 2;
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

type SpotId = 'trees' | 'bushes' | 'water';

type PeekDirection = 'up' | 'right' | 'water';

interface HidingSpot {
  id: SpotId;
  kind: 'bush' | 'tree' | 'water';
  direction: PeekDirection;
  style: React.CSSProperties;
  zIndex: number;
}

const HIDING_SPOTS: HidingSpot[] = [
  {
    id: 'trees',
    kind: 'tree',
    direction: 'right',
    style: { left: '0%', bottom: '8%' },
    zIndex: 9,
  },
  {
    id: 'bushes',
    kind: 'bush',
    direction: 'up',
    style: { left: '48%', bottom: '4%' },
    zIndex: 12,
  },
  {
    id: 'water',
    kind: 'water',
    direction: 'water',
    style: { right: '0%', bottom: '2%' },
    zIndex: 8,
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

/** Lush grove of 6 layered palm trees framing the left side of the jungle */
const TreeGroveSvg: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const trunkDark = isNight ? '#4A3024' : '#78350F';
  const trunkFill = isNight ? '#5C3D2E' : '#92400E';
  const trunkStripe = isNight ? '#3E2723' : '#713F12';
  const leafDeep = isNight ? '#052E16' : '#166534';
  const leafDark = isNight ? '#064E3B' : '#15803D';
  const leafLight = isNight ? '#047857' : '#22C55E';

  return (
    <svg
      viewBox="-80 0 440 400"
      className="w-[260px] sm:w-[330px] md:w-[390px] lg:w-[440px] h-auto overflow-visible drop-shadow-xl"
    >
      {/* Far-left background edge extension palm (fills wide screens cleanly) */}
      <g opacity="0.88">
        <path
          d="M -68 394 Q -78 265 -42 136 L -20 140 Q -50 268 -36 394 Z"
          fill={trunkDark}
        />
        <g className="animate-sway-gentle" style={{ transformOrigin: '-31px 138px', animationDelay: '-0.7s' }}>
          <path d="M -31 138 Q -84 96 -124 128 Q -78 128 -33 144 Z" fill={leafDeep} />
          <path d="M -31 138 Q -72 78 -42 64 Q -46 106 -29 140 Z" fill={leafDark} />
          <path d="M -31 138 Q 14 82 62 100 Q 16 116 -27 142 Z" fill={leafDeep} />
          <path d="M -29 142 Q 16 146 44 176 Q 4 160 -29 148 Z" fill={leafDark} />
        </g>
      </g>

      {/* Low curved left palm */}
      <g opacity="0.94">
        <path
          d="M -6 396 Q -18 292 14 196 L 34 200 Q 6 294 20 396 Z"
          fill={trunkFill}
        />
        {[236, 272, 308, 344, 376].map((y, i) => (
          <path
            key={`l-${y}`}
            d={`M ${6 - i * 3} ${y} Q ${16 - i * 3} ${y + 6} ${25 - i * 3} ${y + 2}`}
            stroke={trunkStripe}
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <g className="animate-sway-gentle" style={{ transformOrigin: '24px 198px', animationDelay: '-1.7s' }}>
          <path d="M 24 198 Q -28 152 -66 184 Q -22 184 22 204 Z" fill={leafDark} />
          <path d="M 24 198 Q -16 132 14 122 Q 10 166 26 200 Z" fill={leafLight} />
          <path d="M 24 198 Q 74 146 118 168 Q 74 180 28 204 Z" fill={leafDark} />
          <path d="M 24 202 Q 72 206 104 238 Q 62 222 26 208 Z" fill={leafLight} />
        </g>
      </g>

      {/* Back-left tall palm tree (darker for depth) */}
      <g opacity="0.92">
        <path
          d="M 52 390 Q 42 230 96 68 L 122 72 Q 78 232 90 390 Z"
          fill={trunkDark}
        />
        {[120, 165, 210, 255, 300, 345].map((y, i) => (
          <path
            key={`b-${y}`}
            d={`M ${84 - i * 4} ${y} Q ${96 - i * 4} ${y + 6} ${105 - i * 5} ${y + 2}`}
            stroke={trunkStripe}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <g className="animate-sway-gentle" style={{ transformOrigin: '108px 70px', animationDelay: '-1.2s' }}>
          <path d="M 108 70 Q 44 18 4 56 Q 50 56 106 76 Z" fill={leafDeep} />
          <path d="M 108 70 Q 52 -4 34 4 Q 68 38 108 72 Z" fill={leafDark} />
          <path d="M 108 70 Q 142 0 198 -2 Q 162 34 112 72 Z" fill={leafDark} />
          <path d="M 110 72 Q 186 22 238 56 Q 178 60 112 78 Z" fill={leafDeep} />
          <path d="M 108 76 Q 172 78 214 116 Q 162 98 110 82 Z" fill={leafDark} />
          <path d="M 106 76 Q 42 86 12 128 Q 56 104 106 82 Z" fill={leafDark} />
        </g>
      </g>

      {/* Center-back tall slender palm */}
      <g opacity="0.9">
        <path
          d="M 156 392 Q 162 230 192 98 L 214 102 Q 188 234 188 392 Z"
          fill={trunkDark}
        />
        <g className="animate-sway-gentle" style={{ transformOrigin: '203px 100px', animationDelay: '-0.4s' }}>
          <path d="M 203 100 Q 144 48 108 82 Q 152 80 201 106 Z" fill={leafDeep} />
          <path d="M 203 100 Q 182 28 228 18 Q 220 62 205 102 Z" fill={leafDark} />
          <path d="M 203 100 Q 260 44 312 72 Q 260 80 207 106 Z" fill={leafDeep} />
          <path d="M 203 104 Q 258 110 294 148 Q 248 128 205 110 Z" fill={leafDark} />
        </g>
      </g>

      {/* Center-back smaller palm tree */}
      <g>
        <path
          d="M 192 392 Q 198 278 228 168 L 248 172 Q 222 280 222 392 Z"
          fill={trunkDark}
        />
        <g className="animate-sway-gentle" style={{ transformOrigin: '238px 170px', animationDelay: '-2.1s' }}>
          <path d="M 238 170 Q 186 126 150 156 Q 192 156 236 176 Z" fill={leafDark} />
          <path d="M 238 170 Q 220 108 256 96 Q 252 136 240 172 Z" fill={leafLight} />
          <path d="M 238 170 Q 288 122 332 146 Q 288 156 242 176 Z" fill={leafDark} />
          <path d="M 238 174 Q 286 180 318 214 Q 278 196 240 180 Z" fill={leafLight} />
          <path d="M 236 174 Q 186 184 162 216 Q 198 196 236 180 Z" fill={leafLight} />
        </g>
      </g>

      {/* Front hero palm tree */}
      <g>
        <path
          d="M 116 398 Q 104 268 150 132 L 178 136 Q 140 272 156 398 Z"
          fill={trunkFill}
          stroke={trunkStripe}
          strokeWidth="3"
        />
        {[172, 212, 252, 292, 332, 368].map((y, i) => (
          <path
            key={`f-${y}`}
            d={`M ${138 - i * 4} ${y} Q ${152 - i * 4} ${y + 7} ${164 - i * 5} ${y + 2}`}
            stroke={trunkStripe}
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
        ))}
        {/* Coconuts */}
        <circle cx="154" cy="144" r="11" fill={trunkStripe} />
        <circle cx="172" cy="142" r="11" fill={trunkFill} />
        <circle cx="164" cy="154" r="10" fill={trunkStripe} />
        {/* Canopy fronds */}
        <g className="animate-sway-gentle" style={{ transformOrigin: '164px 134px' }}>
          <path d="M 164 134 Q 98 70 44 106 Q 98 106 162 140 Z" fill={leafDark} />
          <path d="M 164 134 Q 96 42 78 46 Q 118 86 164 136 Z" fill={leafLight} />
          <path d="M 164 134 Q 186 48 242 36 Q 214 82 168 136 Z" fill={leafLight} />
          <path d="M 166 136 Q 246 66 308 102 Q 246 108 168 142 Z" fill={leafDark} />
          <path d="M 166 140 Q 242 132 296 176 Q 236 156 166 148 Z" fill={leafLight} />
          <path d="M 162 140 Q 92 148 56 192 Q 108 168 162 148 Z" fill={leafLight} />
        </g>
      </g>

      {/* Lush base ferns & mossy grounding */}
      <path d="M -52 398 Q -66 350 -86 364 Q -62 374 -34 398 Z" fill={leafDeep} />
      <path d="M 18 398 Q 6 350 -10 364 Q 14 374 36 398 Z" fill={leafDeep} />
      <path d="M 78 398 Q 48 340 28 352 Q 56 368 94 398 Z" fill={leafDark} />
      <path d="M 168 398 Q 202 346 234 360 Q 198 372 158 398 Z" fill={leafLight} />
      <path d="M 228 398 Q 262 356 294 368 Q 258 380 218 398 Z" fill={leafDark} />
    </svg>
  );
};

/** Wide multi-bush cluster in the middle area with bright jungle flowers */
const BushClusterSvg: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const bushDeep = isNight ? '#052E16' : '#166534';
  const bushDark = isNight ? '#064E3B' : '#15803D';
  const bushMid = isNight ? '#065F46' : '#16A34A';
  const bushLight = isNight ? '#047857' : '#22C55E';
  const leafHighlight = isNight ? '#10B981' : '#4ADE80';

  return (
    <svg
      viewBox="0 0 380 155"
      className="w-[260px] sm:w-[320px] md:w-[370px] lg:w-[410px] h-auto drop-shadow-xl"
    >
      {/* Side fern tips */}
      <path d="M 32 126 Q 4 86 0 100 Q 18 118 46 138 Z" fill={bushDeep} />
      <path d="M 348 126 Q 376 86 380 100 Q 362 118 334 138 Z" fill={bushDeep} />

      {/* Back flanking darker bushes */}
      <circle cx="72" cy="100" r="46" fill={bushDark} />
      <circle cx="308" cy="100" r="46" fill={bushDark} />
      <circle cx="136" cy="76" r="52" fill={bushMid} />
      <circle cx="244" cy="76" r="52" fill={bushMid} />

      {/* Hero center bush */}
      <circle cx="190" cy="86" r="56" fill={bushLight} />
      <circle cx="116" cy="106" r="42" fill={bushLight} />
      <circle cx="264" cy="106" r="42" fill={bushLight} />
      <rect x="34" y="102" width="312" height="48" rx="24" fill={bushLight} />

      {/* Leafy specular arcs */}
      <path d="M 118 54 Q 134 40 150 54" stroke={leafHighlight} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.65" />
      <path d="M 176 58 Q 194 44 212 58" stroke={leafHighlight} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M 232 56 Q 248 42 264 56" stroke={leafHighlight} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.65" />
      <path d="M 56 84 Q 68 72 82 84" stroke={leafHighlight} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M 298 86 Q 312 74 324 86" stroke={leafHighlight} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />

      {/* Cheerful jungle flowers */}
      <g>
        <circle cx="88" cy="112" r="8" fill="#F43F5E" />
        <circle cx="88" cy="112" r="3" fill="#FEF08A" />
        <circle cx="152" cy="98" r="7.5" fill="#FBBF24" />
        <circle cx="152" cy="98" r="2.8" fill="#EA580C" />
        <circle cx="228" cy="100" r="8" fill="#A855F7" />
        <circle cx="228" cy="100" r="3" fill="#FEF08A" />
        <circle cx="294" cy="114" r="7.5" fill="#F97316" />
        <circle cx="294" cy="114" r="2.8" fill="#FEF08A" />
        <circle cx="192" cy="126" r="6" fill="#FDE047" />
        <circle cx="192" cy="126" r="2.2" fill="#F97316" />
      </g>
    </svg>
  );
};

/** Back layer of the tall right-side waterfall cliff & upper lake surface (sits behind water animals) */
const LakeBackSvg: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const rockDark = isNight ? '#334155' : '#64748B';
  const rockMid = isNight ? '#475569' : '#94A3B8';
  const rockLight = isNight ? '#64748B' : '#CBD5E1';
  const mossTop = isNight ? '#065F46' : '#22C55E';
  const fernDark = isNight ? '#064E3B' : '#15803D';
  const waterDeep = isNight ? '#0C4A6E' : '#0284C7';
  const waterMid = isNight ? '#0369A1' : '#38BDF8';
  const foamColor = isNight ? '#BAE6FD' : '#E0F2FE';

  return (
    <svg
      viewBox="0 0 470 480"
      className="w-[300px] sm:w-[370px] md:w-[440px] lg:w-[500px] h-auto overflow-visible drop-shadow-xl"
    >
      {/* Tall Rocky Cliff extending seamlessly past the right edge of ANY viewport */}
      <path
        d="M 154 378 L 166 146 Q 178 82 228 52 Q 268 28 330 22 L 470 18 L 1600 18 L 1600 410 L 154 386 Z"
        fill={rockDark}
      />
      <path
        d="M 176 376 L 188 156 Q 200 96 248 66 Q 286 44 346 38 L 470 36 L 1600 36 L 1600 400 L 176 382 Z"
        fill={rockMid}
      />
      {/* Layered rock strata ledges */}
      <path
        d="M 184 176 Q 250 162 310 178 L 470 168 L 1600 168 L 1600 194 L 470 194 L 308 202 Q 246 190 182 200 Z"
        fill={rockDark}
        opacity="0.45"
      />
      <path
        d="M 170 284 Q 242 272 316 286 L 470 276 L 1600 276 L 1600 302 L 470 302 L 314 308 Q 240 296 168 306 Z"
        fill={rockDark}
        opacity="0.4"
      />

      {/* Framing Boulders at base of cliff */}
      <ellipse cx="176" cy="348" rx="44" ry="32" fill={rockDark} />
      <ellipse cx="172" cy="340" rx="36" ry="24" fill={rockMid} />
      <ellipse cx="426" cy="346" rx="48" ry="34" fill={rockDark} />
      <ellipse cx="422" cy="338" rx="40" ry="26" fill={rockMid} />

      {/* Lush Mossy Jungle Cap across the tall cliff top & extending off the right edge */}
      <path
        d="M 184 74 Q 222 26 278 34 Q 326 8 386 20 Q 432 6 470 26 Q 530 10 600 24 L 1600 24 L 1600 58 L 470 58 Q 418 66 368 52 Q 318 68 268 54 Q 222 76 184 74 Z"
        fill={mossTop}
      />
      {/* Hanging cliff vines & top ferns */}
      <path d="M 192 68 Q 162 38 148 50 Q 170 66 196 80 Z" fill={fernDark} />
      <path d="M 250 46 Q 228 14 214 24 Q 236 38 256 54 Z" fill={mossTop} />
      <path d="M 380 38 Q 402 8 418 18 Q 396 34 378 46 Z" fill={fernDark} />
      <g stroke={fernDark} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M 218 66 Q 214 114 220 148" />
        <path d="M 392 54 Q 396 108 388 146" />
        <path d="M 424 52 Q 430 98 424 134" />
      </g>

      {/* Tall Cascading Waterfall Column */}
      <rect x="266" y="44" width="96" height="338" rx="14" fill={waterMid} />
      <rect x="278" y="44" width="72" height="338" fill={waterDeep} opacity="0.28" />
      {/* Animated vertical water streaks */}
      <g stroke={foamColor} strokeWidth="6" strokeLinecap="round" fill="none">
        <line x1="286" y1="52" x2="286" y2="376" className="animate-waterfall-flow" />
        <line
          x1="314"
          y1="48"
          x2="314"
          y2="378"
          className="animate-waterfall-flow"
          style={{ animationDelay: '-0.25s' }}
        />
        <line
          x1="342"
          y1="52"
          x2="342"
          y2="376"
          className="animate-waterfall-flow"
          style={{ animationDelay: '-0.5s' }}
        />
      </g>
      {/* Top waterfall lip foam */}
      <ellipse cx="314" cy="46" rx="52" ry="9" fill={foamColor} opacity="0.95" />
      {/* Mid-tier splash ledge */}
      <g fill={foamColor} opacity="0.65">
        <circle cx="290" cy="212" r="8" />
        <circle cx="314" cy="208" r="10" />
        <circle cx="338" cy="212" r="8" />
      </g>
      {/* Splash mist clouds at base of waterfall */}
      <g fill={foamColor} opacity="0.92" className="animate-water-ripple">
        <circle cx="272" cy="376" r="14" />
        <circle cx="300" cy="370" r="18" />
        <circle cx="330" cy="370" r="17" />
        <circle cx="356" cy="376" r="13" />
      </g>

      {/* Wide shimmering lake basin */}
      <ellipse cx="242" cy="418" rx="224" ry="56" fill={waterDeep} />
      <ellipse cx="242" cy="414" rx="210" ry="48" fill={waterMid} />
      {/* Shore stones */}
      <ellipse cx="80" cy="378" rx="24" ry="13" fill={rockMid} />
      <ellipse cx="104" cy="382" rx="16" ry="9" fill={rockLight} opacity="0.72" />
      {/* Cattails / reeds on the left lake edge */}
      <g stroke={fernDark} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M 48 412 Q 40 364 32 342" />
        <path d="M 62 414 Q 60 368 66 348" />
      </g>
      <ellipse cx="32" cy="342" rx="4.5" ry="12" fill="#78350F" transform="rotate(-18 32 342)" />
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
    <div className="relative w-[300px] sm:w-[370px] md:w-[440px] lg:w-[500px] pointer-events-none">
      {/* Splash burst whenever a water animal jumps in or hides */}
      {splashKey > 0 && (
        <div
          key={`splash-${splashKey}`}
          className="absolute left-[46%] -translate-x-1/2 -top-4 w-48 h-12 animate-water-splash"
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

      <svg viewBox="0 0 470 94" className="w-full h-auto overflow-visible">
        {/* Front mossy shoreline edge */}
        <path
          d="M 16 32 Q 242 96 468 32 Q 458 76 242 90 Q 26 76 16 32 Z"
          fill={rimBank}
        />
        {/* Front water overlap covering animal bottom */}
        <path
          d="M 24 24 Q 134 46 242 42 Q 350 46 460 24 Q 440 68 242 76 Q 44 68 24 24 Z"
          fill={waterMid}
        />
        <path
          d="M 38 36 Q 242 80 446 36 Q 422 68 242 76 Q 62 68 38 36 Z"
          fill={waterDeep}
          opacity="0.35"
        />
        {/* Shimmering animated ripples */}
        <g stroke={waterLight} strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M 136 44 Q 242 58 348 44" className="animate-water-ripple" />
          <path
            d="M 176 58 Q 242 66 308 58"
            className="animate-water-ripple"
            style={{ animationDelay: '-1s' }}
          />
          <path d="M 86 42 Q 112 46 130 42" opacity="0.65" />
          <path d="M 358 42 Q 378 46 400 42" opacity="0.65" />
        </g>
        {/* Floating lily pads & lotus flower */}
        <g transform="translate(106 52)">
          <ellipse cx="0" cy="0" rx="22" ry="9" fill={isNight ? '#065F46' : '#22C55E'} />
          <polygon points="0,0 18,-6 22,2" fill={waterMid} />
          <circle cx="-4" cy="-3" r="5" fill="#F472B6" />
          <circle cx="3" cy="-4" r="4.5" fill="#FB7185" />
          <circle cx="-1" cy="-5" r="2.2" fill="#FEF08A" />
        </g>
        <g transform="translate(384 50)">
          <ellipse cx="0" cy="0" rx="19" ry="7.5" fill={isNight ? '#047857' : '#16A34A'} />
          <polygon points="0,0 -15,-5 -19,2" fill={waterMid} />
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
        return 'water';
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
    if (spotId === 'water') {
      return "Someone's hiding in the water!";
    }
    if (spotId === 'trees') {
      return "Someone's hiding behind the trees!";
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
        nextEvicted ? nextEvicted.spotId : lastVacated
      );
    },
    [chooseSpotForAnimal]
  );

  const [peeks, setPeeks] = useState<PeekingAnimal[]>(() => {
    // Start with 1 animal peeking silently (sound plays on tap/click!)
    const initialAnimal = pickNextAnimal([], 1);
    const initialSpot: SpotId = isWaterAnimal(initialAnimal.id) ? 'water' : 'bushes';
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
  const nextSpotRef = useRef<SpotId>('trees');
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
    if (spotId === 'water') {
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
      ? 'water'
      : nextSpotRef.current !== 'water'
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
    const firstSpot: SpotId = isWaterAnimal(firstAnimal.id) ? 'water' : 'bushes';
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

      {/* Sky + Layered Jungle + Tall Side Waterfall & Lake + 3 Hiding Zones */}
      <JungleBackground
        isNightMode={isNightMode}
        onToggleNightMode={onToggleNightMode}
        isRaining={isRaining}
        onToggleRain={onToggleRain}
      >
        {/* Centered responsive stage keeps the 3 zones harmoniously grouped on widescreens */}
        <div className="relative w-full h-full max-w-[1440px] mx-auto pointer-events-none">
          {HIDING_SPOTS.map((spot) => {
            const spotPeeks = peeks.filter((p) => p.spotId === spot.id);
            const rustleKey = rustlingSpots[spot.id] || 0;

            if (spot.kind === 'water') {
              return (
                <div
                  key={spot.id}
                  className="absolute pointer-events-none select-none"
                  style={{ ...spot.style, zIndex: spot.zIndex }}
                >
                  {/* Tall waterfall cliff & back lake basin */}
                  <div className="relative z-[1]">
                    <LakeBackSvg isNight={isNightMode} />
                  </div>

                  {/* Water animals popping up in the wide lake area left of the waterfall */}
                  {spotPeeks.map((peek) => (
                    <div
                      key={peek.uid}
                      className={`absolute left-[42%] bottom-[6%] z-[2] ${getPeekAnimClass(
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
                          className="!w-32 !h-32 sm:!w-40 sm:!h-40 md:!w-48 md:!h-48 lg:!w-56 lg:!h-56 xl:!w-64 xl:!h-64"
                        />
                      </div>
                    </div>
                  ))}

                  {/* Front shoreline, ripples, lily pads & splash animation */}
                  <div className="absolute bottom-0 right-0 z-[3]">
                    <LakeFrontSvg isNight={isNightMode} splashKey={splashKey} />
                  </div>

                  {/* Label anchored right above the animal's head, always above water */}
                  {spotPeeks
                    .filter((p) => p.showBubble)
                    .map((peek) => (
                      <div
                        key={`label-${peek.uid}-${peek.bubbleKey}`}
                        className="absolute left-[42%] bottom-[6%] z-[35] pointer-events-none -translate-x-1/2 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64"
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
              return (
                <div
                  key={spot.id}
                  className="absolute pointer-events-none select-none"
                  style={{ ...spot.style, zIndex: spot.zIndex }}
                >
                  {spotPeeks.map((peek) => (
                    <div
                      key={peek.uid}
                      className={`absolute bottom-[6%] left-[60%] z-[1] ${getPeekAnimClass(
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
                          className="!w-32 !h-32 sm:!w-40 sm:!h-40 md:!w-48 md:!h-48 lg:!w-56 lg:!h-56 xl:!w-64 xl:!h-64"
                        />
                      </div>
                    </div>
                  ))}

                  <div
                    key={`tree-${rustleKey}`}
                    className={`relative z-[2] ${rustleKey > 0 ? 'animate-bush-rustle' : ''}`}
                  >
                    <TreeGroveSvg isNight={isNightMode} />
                  </div>

                  {/* Label sibling at z-[35] so it ALWAYS renders on top of palm trunks & fronds */}
                  {spotPeeks
                    .filter((p) => p.showBubble)
                    .map((peek) => (
                      <div
                        key={`label-${peek.uid}-${peek.bubbleKey}`}
                        className="absolute bottom-[6%] left-[60%] z-[35] pointer-events-none w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64"
                      >
                        <div className="absolute -top-7 sm:-top-9 left-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 border-2 border-emerald-400 shadow-lg text-emerald-950 font-['Fredoka'] font-bold text-sm sm:text-base animate-pop-bubble">
                          {peek.animal.name}
                        </div>
                      </div>
                    ))}
                </div>
              );
            }

            // Middle bush cluster hiding spot
            return (
              <div
                key={spot.id}
                className="absolute -translate-x-1/2 pointer-events-none select-none"
                style={{ ...spot.style, zIndex: spot.zIndex }}
              >
                {spotPeeks.map((peek) => (
                  <div
                    key={peek.uid}
                    className={`absolute left-1/2 bottom-[36%] z-[1] ${getPeekAnimClass(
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
                        className="!w-32 !h-32 sm:!w-40 sm:!h-40 md:!w-48 md:!h-48 lg:!w-56 lg:!h-56 xl:!w-64 xl:!h-64"
                      />
                    </div>
                  </div>
                ))}

                <div
                  key={`bush-${rustleKey}`}
                  className={`relative z-[2] ${rustleKey > 0 ? 'animate-bush-rustle' : ''}`}
                >
                  <BushClusterSvg isNight={isNightMode} />
                </div>

                {/* Label anchored right above the animal's head, always above bush cluster */}
                {spotPeeks
                  .filter((p) => p.showBubble)
                  .map((peek) => (
                    <div
                      key={`label-${peek.uid}-${peek.bubbleKey}`}
                      className="absolute left-1/2 bottom-[36%] -translate-x-1/2 z-[35] pointer-events-none w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64"
                    >
                      <div className="absolute -top-7 sm:-top-9 left-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-white/95 border-2 border-emerald-400 shadow-lg text-emerald-950 font-['Fredoka'] font-bold text-sm sm:text-base animate-pop-bubble">
                        {peek.animal.name}
                      </div>
                    </div>
                  ))}
              </div>
            );
          })}
        </div>
      </JungleBackground>
    </div>
  );
}
