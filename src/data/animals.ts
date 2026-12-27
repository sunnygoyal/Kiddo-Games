import { AnimalData, AnimalId } from '../types';

export const ALL_ANIMALS: Record<AnimalId, AnimalData> = {
  lion: {
    id: 'lion',
    name: 'Lion',
    cartColor: '#F59E0B',
    cartBorderColor: '#B45309',
    cartWheelColor: '#78350F',
    soundType: 'roar',
    soundDescription: 'Roar!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/lion.mp3`,
  },
  elephant: {
    id: 'elephant',
    name: 'Elephant',
    cartColor: '#60A5FA',
    cartBorderColor: '#2563EB',
    cartWheelColor: '#1E3A8A',
    soundType: 'trumpet',
    soundDescription: 'Pawoo!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/elephant.mp3`,
  },
  cow: {
    id: 'cow',
    name: 'Cow',
    cartColor: '#34D399',
    cartBorderColor: '#059669',
    cartWheelColor: '#064E3B',
    soundType: 'moo',
    soundDescription: 'Mooo!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/cow.mp3`,
  },
  sheep: {
    id: 'sheep',
    name: 'Sheep',
    cartColor: '#A78BFA',
    cartBorderColor: '#7C3AED',
    cartWheelColor: '#4C1D95',
    soundType: 'baa',
    soundDescription: 'Baaah!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/sheep.mp3`,
  },
  giraffe: {
    id: 'giraffe',
    name: 'Giraffe',
    cartColor: '#FBBF24',
    cartBorderColor: '#D97706',
    cartWheelColor: '#92400E',
    soundType: 'chime',
    soundDescription: 'Munch munch!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/giraffe.mp3`,
  },
  turtle: {
    id: 'turtle',
    name: 'Turtle',
    cartColor: '#10B981',
    cartBorderColor: '#047857',
    cartWheelColor: '#064E3B',
    soundType: 'pop',
    soundDescription: 'Peek-a-boo!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/turtle.mp3`,
  },
  deer: {
    id: 'deer',
    name: 'Deer',
    cartColor: '#F97316',
    cartBorderColor: '#C2410C',
    cartWheelColor: '#7C2D12',
    soundType: 'chirp',
    soundDescription: 'Eep!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/deer.mp3`,
  },
  bear: {
    id: 'bear',
    name: 'Bear',
    cartColor: '#78716C',
    cartBorderColor: '#57534E',
    cartWheelColor: '#292524',
    soundType: 'growl',
    soundDescription: 'Grrr!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/bear.mp3`,
  },
  panda: {
    id: 'panda',
    name: 'Panda',
    cartColor: '#475569',
    cartBorderColor: '#1E293B',
    cartWheelColor: '#0F172A',
    soundType: 'squeak',
    soundDescription: 'Crunch crunch!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/panda.mp3`,
  },
  cat: {
    id: 'cat',
    name: 'Cat',
    cartColor: '#F472B6',
    cartBorderColor: '#DB2777',
    cartWheelColor: '#831843',
    soundType: 'meow',
    soundDescription: 'Meow!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/cat.mp3`,
  },
  dog: {
    id: 'dog',
    name: 'Dog',
    cartColor: '#38BDF8',
    cartBorderColor: '#0284C7',
    cartWheelColor: '#075985',
    soundType: 'bark',
    soundDescription: 'Woof woof!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/dog.mp3`,
  },
  pig: {
    id: 'pig',
    name: 'Pig',
    cartColor: '#FB7185',
    cartBorderColor: '#E11D48',
    cartWheelColor: '#881337',
    soundType: 'oink',
    soundDescription: 'Oink oink!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/pig.mp3`,
  },
  monkey: {
    id: 'monkey',
    name: 'Monkey',
    cartColor: '#EAB308',
    cartBorderColor: '#CA8A04',
    cartWheelColor: '#713F12',
    soundType: 'monkey',
    soundDescription: 'Ooh ooh aah aah!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/monkey.mp3`,
  },
  zebra: {
    id: 'zebra',
    name: 'Zebra',
    cartColor: '#94A3B8',
    cartBorderColor: '#475569',
    cartWheelColor: '#1E293B',
    soundType: 'whinny',
    soundDescription: 'Neigh!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/zebra.mp3`,
  },
  duck: {
    id: 'duck',
    name: 'Duck',
    cartColor: '#FDE047',
    cartBorderColor: '#EAB308',
    cartWheelColor: '#CA8A04',
    soundType: 'quack',
    soundDescription: 'Quack quack!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/duck.mp3`,
  },
  sea_lion: {
    id: 'sea_lion',
    name: 'Sea Lion',
    cartColor: '#2DD4BF',
    cartBorderColor: '#0D9488',
    cartWheelColor: '#115E59',
    soundType: 'bark',
    soundDescription: 'Ark ark!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/sea_lion.mp3`,
  },
  hippopotamus: {
    id: 'hippopotamus',
    name: 'Hippo',
    cartColor: '#818CF8',
    cartBorderColor: '#6366F1',
    cartWheelColor: '#312E81',
    soundType: 'rhino',
    soundDescription: 'Grunt snort!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/hippopotamus.mp3`,
  },
  crab: {
    id: 'crab',
    name: 'Crab',
    cartColor: '#F87171',
    cartBorderColor: '#EF4444',
    cartWheelColor: '#991B1B',
    soundType: 'pop',
    soundDescription: 'Click clack!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/crab.mp3`,
  },
  rooster: {
    id: 'rooster',
    name: 'Rooster',
    cartColor: '#FB923C',
    cartBorderColor: '#C2410C',
    cartWheelColor: '#7C2D12',
    soundType: 'rooster',
    soundDescription: 'Cock-a-doodle-doo!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/rooster.mp3`,
  },
  horse: {
    id: 'horse',
    name: 'Horse',
    cartColor: '#D97706',
    cartBorderColor: '#B45309',
    cartWheelColor: '#78350F',
    soundType: 'horse',
    soundDescription: 'Neighhh!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/horse.mp3`,
  },
  snake: {
    id: 'snake',
    name: 'Snake',
    cartColor: '#10B981',
    cartBorderColor: '#059669',
    cartWheelColor: '#047857',
    soundType: 'snake',
    soundDescription: 'Hiss hiss!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/snake.mp3`,
  },
  dinosaur: {
    id: 'dinosaur',
    name: 'Dinosaur',
    cartColor: '#0D9488',
    cartBorderColor: '#0F766E',
    cartWheelColor: '#134E4A',
    soundType: 'dinosaur',
    soundDescription: 'Roaaar!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/dinosaur.mp3`,
  },
  whale: {
    id: 'whale',
    name: 'Whale',
    cartColor: '#3B82F6',
    cartBorderColor: '#1D4ED8',
    cartWheelColor: '#1E3A8A',
    soundType: 'whale',
    soundDescription: 'Splash whoosh!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/whale.mp3`,
  },
  rhinoceros: {
    id: 'rhinoceros',
    name: 'Rhinoceros',
    cartColor: '#64748B',
    cartBorderColor: '#475569',
    cartWheelColor: '#1E293B',
    soundType: 'rhino',
    soundDescription: 'Huff snort!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/rhinoceros.mp3`,
  },
  kangaroo: {
    id: 'kangaroo',
    name: 'Kangaroo',
    cartColor: '#F59E0B',
    cartBorderColor: '#D97706',
    cartWheelColor: '#92400E',
    soundType: 'kangaroo',
    soundDescription: 'Boing boing!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/kangaroo.mp3`,
  },
  owl: {
    id: 'owl',
    name: 'Owl',
    cartColor: '#8B5CF6',
    cartBorderColor: '#6D28D9',
    cartWheelColor: '#4C1D95',
    soundType: 'owl',
    soundDescription: 'Hoo hoo!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/owl.mp3`,
  },
  penguin: {
    id: 'penguin',
    name: 'Penguin',
    cartColor: '#0284C7',
    cartBorderColor: '#0369A1',
    cartWheelColor: '#075985',
    soundType: 'penguin',
    soundDescription: 'Honk chirp!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/penguin.mp3`,
  },
  flamingo: {
    id: 'flamingo',
    name: 'Flamingo',
    cartColor: '#EC4899',
    cartBorderColor: '#DB2777',
    cartWheelColor: '#9D174D',
    soundType: 'flamingo',
    soundDescription: 'Honk honk!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/flamingo.mp3`,
  },
  octopus: {
    id: 'octopus',
    name: 'Octopus',
    cartColor: '#A855F7',
    cartBorderColor: '#7E22CE',
    cartWheelColor: '#581C87',
    soundType: 'octopus',
    soundDescription: 'Bloop bloop!',
    soundUrl: `${import.meta.env.BASE_URL}sounds/octopus.mp3`,
  },
};

export const ANIMAL_LIST: AnimalData[] = Object.values(ALL_ANIMALS);
export const ALL_ANIMAL_IDS: AnimalId[] = ANIMAL_LIST.map((a) => a.id);

const STORAGE_KEY_UNPICKED = 'toddler_train_unpicked_animals_v2';

function loadUnpickedIds(): AnimalId[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY_UNPICKED);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((id): id is AnimalId => ALL_ANIMAL_IDS.includes(id));
          if (valid.length > 0) {
            return valid;
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return [...ALL_ANIMAL_IDS];
}

function saveUnpickedIds(ids: AnimalId[]): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY_UNPICKED, JSON.stringify(ids));
    }
  } catch {
    // ignore storage errors
  }
}

// In-memory deck state (persisted to localStorage)
let memoryUnpickedIds: AnimalId[] = loadUnpickedIds();
let memoryJustCompletedCycle = false;

export interface AnimalCycleProgress {
  pickedCount: number;
  totalCount: number;
  justCompletedCycle: boolean;
}

/**
 * Returns current progress through the 29-animal cycle.
 */
export function getAnimalCycleProgress(): AnimalCycleProgress {
  const total = ALL_ANIMAL_IDS.length;
  if (memoryJustCompletedCycle) {
    return {
      pickedCount: total,
      totalCount: total,
      justCompletedCycle: true,
    };
  }
  const picked = total - memoryUnpickedIds.length;
  return {
    pickedCount: Math.max(0, picked),
    totalCount: total,
    justCompletedCycle: false,
  };
}

/**
 * Resets the cycle so that all 29 animals are available again.
 */
export function resetAnimalCycle(): void {
  memoryUnpickedIds = [...ALL_ANIMAL_IDS];
  memoryJustCompletedCycle = false;
  saveUnpickedIds(memoryUnpickedIds);
}

/**
 * Returns a random animal from the unpicked pool.
 * Guarantees that EVERY cart in the 29-animal collection is picked exactly once
 * before ANY cart can repeat.
 * When the pool is exhausted (all carts picked once), the cycle resets with all 29 animals,
 * while still ensuring that carts already on the active train are not duplicated.
 */
export function getRandomAnimal(excludeIds: AnimalId[] = []): AnimalData {
  memoryJustCompletedCycle = false;

  // Filter candidates from currently unpicked pool that aren't on the active train
  let candidates = memoryUnpickedIds.filter((id) => !excludeIds.includes(id));

  // If unpicked pool has no eligible candidates (i.e. all animals have been picked once)
  if (candidates.length === 0) {
    // Cycle complete! Refill the pool with all 29 animals
    memoryUnpickedIds = [...ALL_ANIMAL_IDS];
    // Exclude animals currently attached to the active train so no repeats on this train
    candidates = memoryUnpickedIds.filter((id) => !excludeIds.includes(id));
    if (candidates.length === 0) {
      candidates = [...ALL_ANIMAL_IDS];
    }
  }

  // Pick uniformly from the available unpicked candidates
  const randomIndex = Math.floor(Math.random() * candidates.length);
  const selectedId = candidates[randomIndex];

  // Remove chosen animal from the unpicked pool
  memoryUnpickedIds = memoryUnpickedIds.filter((id) => id !== selectedId);
  saveUnpickedIds(memoryUnpickedIds);

  // If this pick emptied the unpicked deck, all 29 animals have now been picked up once!
  if (memoryUnpickedIds.length === 0) {
    memoryJustCompletedCycle = true;
  }

  return ALL_ANIMALS[selectedId];
}

export interface AnimalDeck {
  getProgress: () => AnimalCycleProgress;
  reset: () => void;
  next: (excludeIds?: AnimalId[]) => AnimalData;
}

/**
 * Creates an independent non-repeating 29-animal deck persisted under `storageKey`.
 * Allows games like Jungle Peek to track their own cycle without interfering with Train Game.
 */
export function createAnimalDeck(storageKey: string): AnimalDeck {
  const load = (): AnimalId[] => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            const valid = parsed.filter((id): id is AnimalId => ALL_ANIMAL_IDS.includes(id));
            if (valid.length > 0) return valid;
          }
        }
      }
    } catch {
      // ignore storage errors
    }
    return [...ALL_ANIMAL_IDS];
  };

  const save = (ids: AnimalId[]) => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(storageKey, JSON.stringify(ids));
      }
    } catch {
      // ignore storage errors
    }
  };

  let unpickedIds: AnimalId[] = load();
  let justCompletedCycle = false;

  return {
    getProgress() {
      const total = ALL_ANIMAL_IDS.length;
      if (justCompletedCycle) {
        return { pickedCount: total, totalCount: total, justCompletedCycle: true };
      }
      return {
        pickedCount: Math.max(0, total - unpickedIds.length),
        totalCount: total,
        justCompletedCycle: false,
      };
    },
    reset() {
      unpickedIds = [...ALL_ANIMAL_IDS];
      justCompletedCycle = false;
      save(unpickedIds);
    },
    next(excludeIds: AnimalId[] = []) {
      justCompletedCycle = false;
      let candidates = unpickedIds.filter((id) => !excludeIds.includes(id));
      if (candidates.length === 0) {
        unpickedIds = [...ALL_ANIMAL_IDS];
        candidates = unpickedIds.filter((id) => !excludeIds.includes(id));
        if (candidates.length === 0) {
          candidates = [...ALL_ANIMAL_IDS];
        }
      }
      const selectedId = candidates[Math.floor(Math.random() * candidates.length)];
      unpickedIds = unpickedIds.filter((id) => id !== selectedId);
      save(unpickedIds);
      if (unpickedIds.length === 0) {
        justCompletedCycle = true;
      }
      return ALL_ANIMALS[selectedId];
    },
  };
}


