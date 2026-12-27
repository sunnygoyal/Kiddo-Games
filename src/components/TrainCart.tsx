import React, { useState } from 'react';
import { AnimalData, TrainItem } from '../types';
import { AnimalFigure } from './AnimalFigure';
import { LowFlatbedCart } from './LowFlatbedCart';
import { VehicleCart } from './VehicleCart';
import {
  playAnimalSound,
  playSynthesizedAlphabetNote,
  playSynthesizedVehicleSound,
  speakAlphabet,
  speakVehicle,
} from '../utils/audio';

interface TrainCartProps {
  item?: TrainItem;
  animal?: AnimalData;
  isMoving?: boolean;
  isBouncing?: boolean;
  onCartClick?: () => void;
  className?: string;
}

export const TrainCart: React.FC<TrainCartProps> = ({
  item,
  animal: legacyAnimal,
  isMoving = false,
  isBouncing = false,
  onCartClick,
  className = '',
}) => {
  const currentItem: TrainItem =
    item || (legacyAnimal ? { type: 'animal', data: legacyAnimal } : { type: 'animal', data: legacyAnimal! });

  // Handle Alphabets mode with very low cart design
  if (currentItem.type === 'alphabet') {
    const handleAlphabetClick = () => {
      playSynthesizedAlphabetNote(currentItem.data.soundType);
      speakAlphabet(currentItem.data.letter, currentItem.data.word);
      if (onCartClick) onCartClick();
    };

    return (
      <LowFlatbedCart
        alphabet={currentItem.data}
        isMoving={isMoving}
        isBouncing={isBouncing}
        onCartClick={handleAlphabetClick}
        className={className}
      />
    );
  }

  // Handle Vehicles mode
  if (currentItem.type === 'vehicle') {
    const handleVehicleClick = () => {
      playSynthesizedVehicleSound(currentItem.data.soundType);
      speakVehicle(currentItem.data.name);
      if (onCartClick) onCartClick();
    };

    return (
      <VehicleCart
        vehicle={currentItem.data}
        isMoving={isMoving}
        isBouncing={isBouncing}
        onCartClick={handleVehicleClick}
        className={className}
      />
    );
  }

  // Handle Animals mode (standard high-wall wagon)
  const animal = currentItem.data;
  const [celebrating, setCelebrating] = useState(false);

  const handleAnimalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCelebrating(true);
    playAnimalSound(animal.soundType, animal.soundUrl, animal.id);
    if (onCartClick) {
      onCartClick();
    }
    setTimeout(() => {
      setCelebrating(false);
    }, 900);
  };

  return (
    <div
      onClick={handleAnimalClick}
      title={`Click ${animal.name}!`}
      className={`relative w-[220px] h-[160px] select-none cursor-pointer group flex flex-col items-center justify-end ${className}`}
    >
      <div
        className={`relative w-full h-full flex flex-col items-center justify-end ${
          isBouncing ? 'animate-coupling-bounce origin-bottom' : ''
        }`}
      >
        {/* Animal Figure sitting exactly on the top edge of the wagon rim */}
        <div className="absolute bottom-[48px] z-20 flex justify-center items-end pointer-events-auto">
          <AnimalFigure
            id={animal.id}
            isCelebrating={celebrating}
          />
        </div>

        {/* Standard Open Wagon Container Box */}
        <svg
          viewBox="0 0 220 160"
          className="w-full h-full drop-shadow-lg relative z-10 pointer-events-none"
        >
          {/* Left Coupler (rear) */}
          <rect x="0" y="110" width="16" height="8" rx="3" fill="#334155" />
          <circle cx="8" cy="114" r="3" fill="#0F172A" />

          {/* Right Coupler (front, connects to preceding cart or engine) */}
          <rect x="204" y="110" width="16" height="8" rx="3" fill="#334155" />
          <circle cx="212" cy="114" r="3" fill="#0F172A" />

          {/* Open Wagon Container Box */}
          <rect
            x="16"
            y="70"
            width="188"
            height="48"
            rx="6"
            fill={animal.cartColor}
            stroke={animal.cartBorderColor}
            strokeWidth="3"
          />

          {/* Slat Grooves */}
          <line x1="16" y1="88" x2="204" y2="88" stroke={animal.cartBorderColor} strokeWidth="2" strokeOpacity="0.4" />
          <line x1="16" y1="104" x2="204" y2="104" stroke={animal.cartBorderColor} strokeWidth="2" strokeOpacity="0.4" />

          {/* Top Rim Railing */}
          <rect x="14" y="66" width="192" height="7" rx="3.5" fill={animal.cartBorderColor} />

          {/* Corner Rivet Brackets */}
          <rect x="16" y="70" width="10" height="48" fill="#1E293B" opacity="0.3" />
          <rect x="194" y="70" width="10" height="48" fill="#1E293B" opacity="0.3" />
          <circle cx="21" cy="76" r="1.8" fill="#F8FAFC" />
          <circle cx="21" cy="94" r="1.8" fill="#F8FAFC" />
          <circle cx="21" cy="110" r="1.8" fill="#F8FAFC" />
          <circle cx="199" cy="76" r="1.8" fill="#F8FAFC" />
          <circle cx="199" cy="94" r="1.8" fill="#F8FAFC" />
          <circle cx="199" cy="110" r="1.8" fill="#F8FAFC" />

          {/* Animal Name Wooden Badge */}
          <rect
            x="55"
            y="80"
            width="110"
            height="26"
            rx="5"
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="1.5"
          />
          <text
            x="110"
            y="98"
            textAnchor="middle"
            fontSize="14"
            fontWeight="bold"
            fill="#78350F"
            fontFamily="'Fredoka', sans-serif"
            letterSpacing="1"
          >
            {animal.name.toUpperCase()}
          </text>

          {/* Underbody Chassis Base */}
          <rect x="12" y="118" width="196" height="12" rx="3" fill="#1E293B" />

          {/* Left Wheel */}
          <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[54px_134px]' : ''}>
            <circle cx="54" cy="134" r="18" fill={animal.cartWheelColor} stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="54" cy="134" r="13" fill="#334155" stroke="#1E293B" strokeWidth="1" />
            <line x1="54" y1="116" x2="54" y2="152" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="36" y1="134" x2="72" y2="134" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="41" y1="121" x2="67" y2="147" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="41" y1="147" x2="67" y2="121" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <circle cx="54" cy="134" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
          </g>

          {/* Right Wheel */}
          <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[166px_134px]' : ''}>
            <circle cx="166" cy="134" r="18" fill={animal.cartWheelColor} stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="166" cy="134" r="13" fill="#334155" stroke="#1E293B" strokeWidth="1" />
            <line x1="166" y1="116" x2="166" y2="152" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="148" y1="134" x2="184" y2="134" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="153" y1="121" x2="179" y2="147" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <line x1="153" y1="147" x2="179" y2="121" stroke="#F8FAFC" strokeWidth="2" opacity="0.8" />
            <circle cx="166" cy="134" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
          </g>
        </svg>
      </div>
    </div>
  );
};
