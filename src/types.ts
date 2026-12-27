export type GameMode = 'animals' | 'alphabets' | 'vehicles';

export type AnimalId =
  | 'lion'
  | 'elephant'
  | 'cow'
  | 'sheep'
  | 'giraffe'
  | 'turtle'
  | 'deer'
  | 'bear'
  | 'panda'
  | 'cat'
  | 'dog'
  | 'pig'
  | 'monkey'
  | 'zebra'
  | 'duck'
  | 'sea_lion'
  | 'hippopotamus'
  | 'crab'
  | 'rooster'
  | 'horse'
  | 'snake'
  | 'dinosaur'
  | 'whale'
  | 'rhinoceros'
  | 'kangaroo'
  | 'owl'
  | 'penguin'
  | 'flamingo'
  | 'octopus';

export interface AnimalData {
  id: AnimalId;
  name: string;
  cartColor: string;
  cartBorderColor: string;
  cartWheelColor: string;
  soundType: string;
  soundDescription: string;
  soundUrl: string;
}

export type AlphabetLetter =
  | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J'
  | 'K' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T'
  | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z';

export interface AlphabetData {
  letter: AlphabetLetter;
  name: string;
  word: string;
  emoji: string;
  color: string;
  textColor: string;
  cartColor: string;
  cartBorderColor: string;
  cartWheelColor: string;
  soundType: string;
  soundDescription: string;
}

export type VehicleId =
  | 'car'
  | 'pickup_truck'
  | 'school_bus'
  | 'garbage_truck'
  | 'amazon_mail_truck'
  | 'fire_truck'
  | 'police_car'
  | 'ambulance'
  | 'dump_truck'
  | 'cement_mixer'
  | 'bulldozer'
  | 'motorcycle'
  | 'bicycle'
  | 'auto_rickshaw'
  | 'digger'
  | 'crane_truck'
  | 'forklift'
  | 'fedex_truck';

export interface VehicleData {
  id: VehicleId;
  name: string;
  category: string;
  soundType: string;
  soundDescription: string;
  primaryColor: string;
}

export type TrainItem =
  | { type: 'animal'; data: AnimalData }
  | { type: 'alphabet'; data: AlphabetData }
  | { type: 'vehicle'; data: VehicleData };

export type GameStage =
  | 'WAITING_FOR_ENGINE' // Track is empty, prompt shows "Press any key to call the train!"
  | 'ENGINE_ENTERING'    // Engine rolling onto the screen
  | 'WAITING_FOR_CART'   // Engine is ready, waiting for next cart
  | 'CART_ENTERING'      // Cart rolling in and coupling
  | 'TRAIN_READY'        // All 6 carts attached, ready for departure
  | 'TRAIN_DEPARTING';   // Full train emitting smoke and rolling off screen

export interface ActiveCart {
  id: string; // unique key
  animal?: AnimalData; // backward compat
  item: TrainItem;
  positionIndex: number; // 0 to 5 (0 is right behind engine)
}

