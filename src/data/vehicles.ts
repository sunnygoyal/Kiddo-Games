import { VehicleData, VehicleId } from '../types';

export const ALL_VEHICLES: Record<VehicleId, VehicleData> = {
  car: {
    id: 'car',
    name: 'Car',
    category: 'City',
    soundType: 'car_horn',
    soundDescription: 'Beep beep!',
    primaryColor: '#EF4444',
  },
  pickup_truck: {
    id: 'pickup_truck',
    name: 'Pickup Truck',
    category: 'Truck',
    soundType: 'truck_horn',
    soundDescription: 'Honk honk!',
    primaryColor: '#0D9488',
  },
  school_bus: {
    id: 'school_bus',
    name: 'School Bus',
    category: 'Transport',
    soundType: 'bus_horn',
    soundDescription: 'Beep beep! Off to school!',
    primaryColor: '#FBBF24',
  },
  garbage_truck: {
    id: 'garbage_truck',
    name: 'Garbage Truck',
    category: 'Utility',
    soundType: 'garbage_crunch',
    soundDescription: 'Crunch crunch! Beep beep!',
    primaryColor: '#558B2F',
  },
  amazon_mail_truck: {
    id: 'amazon_mail_truck',
    name: 'Amazon Truck',
    category: 'Delivery',
    soundType: 'mail_chime',
    soundDescription: 'Ding-dong! Package arrived!',
    primaryColor: '#232F3E',
  },
  fire_truck: {
    id: 'fire_truck',
    name: 'Fire Truck',
    category: 'Emergency',
    soundType: 'fire_siren',
    soundDescription: 'Wee-woo wee-woo!',
    primaryColor: '#DC2626',
  },
  police_car: {
    id: 'police_car',
    name: 'Police Car',
    category: 'Emergency',
    soundType: 'police_siren',
    soundDescription: 'Whoop whoop! Pull over!',
    primaryColor: '#1E293B',
  },
  ambulance: {
    id: 'ambulance',
    name: 'Ambulance',
    category: 'Emergency',
    soundType: 'ambulance_siren',
    soundDescription: 'Nee-naw nee-naw!',
    primaryColor: '#F8FAFC',
  },
  dump_truck: {
    id: 'dump_truck',
    name: 'Dump Truck',
    category: 'Construction',
    soundType: 'dump_rumble',
    soundDescription: 'Rumble rumble! Dump it!',
    primaryColor: '#F59E0B',
  },
  cement_mixer: {
    id: 'cement_mixer',
    name: 'Mixer',
    category: 'Construction',
    soundType: 'mixer_churn',
    soundDescription: 'Chugga churn churn!',
    primaryColor: '#FBBF24',
  },
  bulldozer: {
    id: 'bulldozer',
    name: 'Bulldozer',
    category: 'Construction',
    soundType: 'dozer_tracks',
    soundDescription: 'Clank clank! Push push!',
    primaryColor: '#EAB308',
  },
  motorcycle: {
    id: 'motorcycle',
    name: 'Motorcycle',
    category: 'Speed',
    soundType: 'moto_rev',
    soundDescription: 'Vroom vroom!',
    primaryColor: '#1E293B',
  },
  bicycle: {
    id: 'bicycle',
    name: 'Bicycle',
    category: 'Pedal',
    soundType: 'bike_bell',
    soundDescription: 'Ring ring! Ting ting!',
    primaryColor: '#EA580C',
  },
  auto_rickshaw: {
    id: 'auto_rickshaw',
    name: 'Auto-rickshaw',
    category: 'Transport',
    soundType: 'rickshaw_putt',
    soundDescription: 'Putt putt putt! Honk!',
    primaryColor: '#15803D',
  },
  digger: {
    id: 'digger',
    name: 'Digger',
    category: 'Construction',
    soundType: 'digger_scoop',
    soundDescription: 'Clatter scoop! Dig dig!',
    primaryColor: '#FBBF24',
  },
  crane_truck: {
    id: 'crane_truck',
    name: 'Crane',
    category: 'Construction',
    soundType: 'crane_whirr',
    soundDescription: 'Whirrr! Lift high!',
    primaryColor: '#2563EB',
  },
  forklift: {
    id: 'forklift',
    name: 'Forklift',
    category: 'Warehouse',
    soundType: 'forklift_lift',
    soundDescription: 'Whirrr beep! Lift up!',
    primaryColor: '#F59E0B',
  },
  fedex_truck: {
    id: 'fedex_truck',
    name: 'FedEx Truck',
    category: 'Delivery',
    soundType: 'fedex_chime',
    soundDescription: 'Ding-dong! FedEx express delivery!',
    primaryColor: '#4D148C',
  },
};

export const VEHICLE_LIST: VehicleData[] = Object.values(ALL_VEHICLES);
export const ALL_VEHICLE_IDS: VehicleId[] = VEHICLE_LIST.map((v) => v.id);

const STORAGE_KEY_UNPICKED_VEHICLES = 'toddler_train_unpicked_vehicles_v1';

function loadUnpickedVehicles(): VehicleId[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY_UNPICKED_VEHICLES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((v): v is VehicleId => ALL_VEHICLE_IDS.includes(v));
          if (valid.length > 0) return valid;
        }
      }
    }
  } catch {
    // ignore
  }
  return [...ALL_VEHICLE_IDS];
}

function saveUnpickedVehicles(vehicles: VehicleId[]): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY_UNPICKED_VEHICLES, JSON.stringify(vehicles));
    }
  } catch {
    // ignore
  }
}

let memoryUnpickedVehicles: VehicleId[] = loadUnpickedVehicles();
let memoryJustCompletedVehicleCycle = false;

export interface VehicleCycleProgress {
  pickedCount: number;
  totalCount: number;
  justCompletedCycle: boolean;
}

export function getVehicleCycleProgress(): VehicleCycleProgress {
  const total = ALL_VEHICLE_IDS.length;
  if (memoryJustCompletedVehicleCycle) {
    return { pickedCount: total, totalCount: total, justCompletedCycle: true };
  }
  const picked = total - memoryUnpickedVehicles.length;
  return {
    pickedCount: Math.max(0, picked),
    totalCount: total,
    justCompletedCycle: false,
  };
}

export function resetVehicleCycle(): void {
  memoryUnpickedVehicles = [...ALL_VEHICLE_IDS];
  memoryJustCompletedVehicleCycle = false;
  saveUnpickedVehicles(memoryUnpickedVehicles);
}

/**
 * Returns a random vehicle, ensuring all 17 vehicles are picked exactly once
 * before ANY vehicle repeats.
 */
export function getRandomVehicle(excludeVehicles: VehicleId[] = []): VehicleData {
  memoryJustCompletedVehicleCycle = false;

  let candidates = memoryUnpickedVehicles.filter((v) => !excludeVehicles.includes(v));

  if (candidates.length === 0) {
    memoryUnpickedVehicles = [...ALL_VEHICLE_IDS];
    candidates = memoryUnpickedVehicles.filter((v) => !excludeVehicles.includes(v));
    if (candidates.length === 0) {
      candidates = [...ALL_VEHICLE_IDS];
    }
  }

  const randomIndex = Math.floor(Math.random() * candidates.length);
  const selectedVehicle = candidates[randomIndex];

  memoryUnpickedVehicles = memoryUnpickedVehicles.filter((v) => v !== selectedVehicle);
  saveUnpickedVehicles(memoryUnpickedVehicles);

  if (memoryUnpickedVehicles.length === 0) {
    memoryJustCompletedVehicleCycle = true;
  }

  return ALL_VEHICLES[selectedVehicle];
}
