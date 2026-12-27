/**
 * Train Cart Renderer (Handles Animal wagons, Alphabet flatbeds, and Vehicle flatbeds)
 * Pure standard JavaScript
 */

import { renderAnimalFigure } from './AnimalFigure.js';
import { renderLowFlatbedCart } from './LowFlatbedCart.js';
import { renderVehicleCart } from './VehicleCart.js';

export function renderTrainCart(cart, isMoving = false, isBouncing = false, celebrating = false, className = '') {
  const item = cart.item || (cart.animal ? { type: 'animal', data: cart.animal } : null);
  if (!item) return '';

  if (item.type === 'alphabet') {
    return renderLowFlatbedCart(item.data, isMoving, isBouncing, celebrating, className);
  }

  if (item.type === 'vehicle') {
    return renderVehicleCart(item.data, isMoving, isBouncing, celebrating, className);
  }

  // Standard Animal Wagon
  const animal = item.data;
  const bounceClass = isBouncing || celebrating ? 'animate-coupling-bounce origin-bottom' : '';
  const wheelSpin1 = isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[54px_134px]' : '';
  const wheelSpin2 = isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[166px_134px]' : '';

  return `
    <div
      data-animal-id="${animal.id}"
      title="Click ${animal.name}!"
      class="relative w-[220px] h-[160px] select-none cursor-pointer group flex flex-col items-center justify-end ${className}"
    >
      <div class="relative w-full h-full flex flex-col items-center justify-end ${bounceClass}">
        <!-- Animal Figure sitting on top edge of wagon rim -->
        <div class="absolute bottom-[48px] z-20 flex justify-center items-end pointer-events-auto">
          ${renderAnimalFigure(animal.id, celebrating)}
        </div>

        <!-- Open Wagon Container Box -->
        <svg
          viewBox="0 0 220 160"
          class="w-full h-full drop-shadow-lg relative z-10 pointer-events-none"
        >
          <!-- Left Coupler (rear) -->
          <rect x="0" y="110" width="16" height="8" rx="3" fill="#334155" />
          <circle cx="8" cy="114" r="3" fill="#0F172A" />

          <!-- Right Coupler (front, connects to preceding cart or engine) -->
          <rect x="204" y="110" width="16" height="8" rx="3" fill="#334155" />
          <circle cx="212" cy="114" r="3" fill="#0F172A" />

          <!-- Open Wagon Container Box -->
          <rect
            x="16"
            y="70"
            width="188"
            height="48"
            rx="6"
            fill="${animal.cartColor}"
            stroke="${animal.cartBorderColor}"
            stroke-width="3"
          />

          <!-- Slat Grooves -->
          <line x1="16" y1="88" x2="204" y2="88" stroke="${animal.cartBorderColor}" stroke-width="2" stroke-opacity="0.4" />
          <line x1="16" y1="104" x2="204" y2="104" stroke="${animal.cartBorderColor}" stroke-width="2" stroke-opacity="0.4" />

          <!-- Top Rim Railing -->
          <rect x="14" y="66" width="192" height="7" rx="3.5" fill="${animal.cartBorderColor}" />

          <!-- Corner Rivet Brackets -->
          <rect x="16" y="70" width="10" height="48" fill="#1E293B" opacity="0.3" />
          <rect x="194" y="70" width="10" height="48" fill="#1E293B" opacity="0.3" />
          <circle cx="21" cy="76" r="1.8" fill="#F8FAFC" />
          <circle cx="21" cy="94" r="1.8" fill="#F8FAFC" />
          <circle cx="21" cy="110" r="1.8" fill="#F8FAFC" />
          <circle cx="199" cy="76" r="1.8" fill="#F8FAFC" />
          <circle cx="199" cy="94" r="1.8" fill="#F8FAFC" />
          <circle cx="199" cy="110" r="1.8" fill="#F8FAFC" />

          <!-- Animal Name Wooden Badge -->
          <rect
            x="55"
            y="80"
            width="110"
            height="26"
            rx="5"
            fill="#FEF3C7"
            stroke="#B45309"
            stroke-width="1.5"
          />
          <text
            x="110"
            y="98"
            text-anchor="middle"
            font-size="14"
            font-weight="bold"
            fill="#78350F"
            font-family="'Fredoka', sans-serif"
            letter-spacing="1"
          >
            ${animal.name.toUpperCase()}
          </text>

          <!-- Underbody Chassis Base -->
          <rect x="12" y="118" width="196" height="12" rx="3" fill="#1E293B" />

          <!-- Left Wheel -->
          <g class="${wheelSpin1}">
            <circle cx="54" cy="134" r="18" fill="${animal.cartWheelColor}" stroke="#0F172A" stroke-width="2.5" />
            <circle cx="54" cy="134" r="13" fill="#334155" stroke="#1E293B" stroke-width="1" />
            <line x1="54" y1="116" x2="54" y2="152" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <line x1="36" y1="134" x2="72" y2="134" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <line x1="41" y1="121" x2="67" y2="147" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <line x1="41" y1="147" x2="67" y2="121" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <circle cx="54" cy="134" r="5" fill="#FBBF24" stroke="#92400E" stroke-width="1" />
          </g>

          <!-- Right Wheel -->
          <g class="${wheelSpin2}">
            <circle cx="166" cy="134" r="18" fill="${animal.cartWheelColor}" stroke="#0F172A" stroke-width="2.5" />
            <circle cx="166" cy="134" r="13" fill="#334155" stroke="#1E293B" stroke-width="1" />
            <line x1="166" y1="116" x2="166" y2="152" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <line x1="148" y1="134" x2="184" y2="134" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <line x1="153" y1="121" x2="179" y2="147" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <line x1="153" y1="147" x2="179" y2="121" stroke="#F8FAFC" stroke-width="2" opacity="0.8" />
            <circle cx="166" cy="134" r="5" fill="#FBBF24" stroke="#92400E" stroke-width="1" />
          </g>
        </svg>
      </div>
    </div>
  `;
}
