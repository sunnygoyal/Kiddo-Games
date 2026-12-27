import React, { useState } from 'react';
import { VehicleData } from '../types';

interface VehicleCartProps {
  vehicle: VehicleData;
  isMoving?: boolean;
  isBouncing?: boolean;
  onCartClick?: () => void;
  className?: string;
}

export const VehicleCart: React.FC<VehicleCartProps> = ({
  vehicle,
  isMoving = false,
  isBouncing = false,
  onCartClick,
  className = '',
}) => {
  const [celebrating, setCelebrating] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCelebrating(true);
    if (onCartClick) {
      onCartClick();
    }
    setTimeout(() => {
      setCelebrating(false);
    }, 900);
  };

  const renderVehicle = () => {
    switch (vehicle.id) {
      // 1. CAR: Sleek Crimson Red Sport Sedan (Shifted Forward to Eliminate Rear Overlap & Fill Front Space)
      case 'car':
        return (
          <g>
            {/* Ground Shadow */}
            <ellipse cx="124" cy="150" rx="76" ry="4" fill="#000000" opacity="0.18" />

            {/* Aerodynamic Body Shell (Shifted Forward: Rear at x=200, Front at x=42) */}
            <path
              d="M 200 130 L 200 116 Q 200 108 192 106 L 168 102 L 148 72 Q 140 62 124 62 L 90 62 Q 76 62 70 76 L 56 100 L 50 104 Q 42 108 42 118 L 42 130 Q 42 136 48 136 L 60 136 Q 60 114 82 114 Q 104 114 104 136 L 148 136 Q 148 114 170 114 Q 192 114 192 136 L 198 136 Q 200 136 200 130 Z"
              fill="#EF4444"
              stroke="#991B1B"
              strokeWidth="2.5"
            />

            {/* Body Highlights & Dynamic Crease */}
            <path
              d="M 194 106 L 154 102 Q 108 98 46 104"
              fill="none"
              stroke="#FCA5A5"
              strokeWidth="2"
              opacity="0.8"
            />
            <path
              d="M 146 74 L 92 74"
              fill="none"
              stroke="#FECACA"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* Tinted Windows & Pillars */}
            <path
              d="M 144 74 L 122 74 L 122 98 L 164 98 Z"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
            <path
              d="M 116 74 L 92 74 Q 82 74 76 88 L 70 98 L 116 98 Z"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
            {/* Window Glass Reflections */}
            <line x1="158" y1="94" x2="132" y2="78" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <line x1="108" y1="94" x2="86" y2="78" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Door Cut Lines & Chrome Handles */}
            <line x1="119" y1="74" x2="119" y2="134" stroke="#7F1D1D" strokeWidth="1.5" />
            <rect x="106" y="104" width="8" height="3" rx="1.5" fill="#E2E8F0" stroke="#475569" strokeWidth="0.8" />
            <rect x="134" y="104" width="8" height="3" rx="1.5" fill="#E2E8F0" stroke="#475569" strokeWidth="0.8" />

            {/* Sport Side Mirror Facing Left */}
            <path d="M 148 94 Q 154 88 160 94 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />

            {/* Modern Headlights on Left */}
            <path
              d="M 54 102 L 44 108 Q 42 116 46 118 L 56 116 Z"
              fill="#FEF08A"
              stroke="#CA8A04"
              strokeWidth="1.5"
            />
            <circle cx="48" cy="112" r="3" fill="#FFFFFF" />

            {/* Rear Sport Taillight on Right */}
            <path
              d="M 200 110 Q 194 110 192 116 L 200 118 Z"
              fill="#F43F5E"
              stroke="#9F1239"
              strokeWidth="1"
            />

            {/* Front Sport Honeycomb Grille & Lower Air Dam on Left */}
            <rect x="42" y="122" width="10" height="10" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1" />
            <line x1="44" y1="127" x2="50" y2="127" stroke="#64748B" strokeWidth="1" />

            {/* Dual Chrome Exhaust Pipes on Right */}
            <rect x="198" y="129" width="6" height="4" rx="1.5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />

            {/* Front Wheel on Left (cx=82, cy=132, r=18) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[82px_132px]' : ''}>
              <circle cx="82" cy="132" r="18" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
              <circle cx="82" cy="132" r="13" fill="#334155" />
              <circle cx="82" cy="132" r="9" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="78" y="123" width="7" height="4" rx="1" fill="#DC2626" />
              {[0, 72, 144, 216, 288].map((deg) => (
                <line
                  key={deg}
                  x1="82"
                  y1="132"
                  x2={82 + 10 * Math.cos((deg * Math.PI) / 180)}
                  y2={132 + 10 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#F8FAFC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              <circle cx="82" cy="132" r="3.5" fill="#64748B" stroke="#0F172A" strokeWidth="1" />
            </g>

            {/* Rear Wheel on Right (cx=170, cy=132, r=18) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[170px_132px]' : ''}>
              <circle cx="170" cy="132" r="18" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
              <circle cx="170" cy="132" r="13" fill="#334155" />
              <circle cx="170" cy="132" r="9" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="166" y="123" width="7" height="4" rx="1" fill="#DC2626" />
              {[0, 72, 144, 216, 288].map((deg) => (
                <line
                  key={deg}
                  x1="170"
                  y1="132"
                  x2={170 + 10 * Math.cos((deg * Math.PI) / 180)}
                  y2={132 + 10 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#F8FAFC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              <circle cx="170" cy="132" r="3.5" fill="#64748B" stroke="#0F172A" strokeWidth="1" />
            </g>
          </g>
        );

      // 2. PICKUP TRUCK: Lifted 4x4 Rugged All-Terrain Pickup Truck
      case 'pickup_truck':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="92" ry="4" fill="#000000" opacity="0.18" />

            {/* Open Cargo Bed (Rear) */}
            <path
              d="M 18 128 L 18 84 L 100 84 L 100 128 Q 100 134 94 134 L 84 134 Q 84 110 58 110 Q 32 110 32 134 L 24 134 Q 18 134 18 128 Z"
              fill="#0D9488"
              stroke="#042F2E"
              strokeWidth="2.5"
            />
            {/* Black Spray Bed Liner Top Rim */}
            <rect x="16" y="80" width="86" height="6" rx="2" fill="#1E293B" />
            {/* Cargo Tie-Down Roll Bar */}
            <path d="M 92 80 L 84 62 L 54 80" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />

            {/* Heavy-Duty Crew Cab */}
            <path
              d="M 98 128 L 98 68 Q 98 56 112 56 L 148 56 Q 158 56 166 70 L 188 94 L 204 98 Q 212 102 212 114 L 212 128 Q 212 134 204 134 L 192 134 Q 192 110 164 110 Q 138 110 138 134 L 106 134 Q 98 134 98 128 Z"
              fill="#14B8A6"
              stroke="#042F2E"
              strokeWidth="2.5"
            />
            {/* Cab Windows */}
            <path d="M 106 62 L 130 62 L 130 90 L 106 90 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
            <path d="M 136 62 L 148 62 Q 156 62 162 74 L 174 90 L 136 90 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
            <line x1="112" y1="86" x2="126" y2="68" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <line x1="142" y1="86" x2="158" y2="68" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Side Mirrors & Step Bars */}
            <rect x="164" y="84" width="8" height="12" rx="3" fill="#1E293B" stroke="#042F2E" strokeWidth="1" />
            <rect x="104" y="130" width="34" height="4" rx="2" fill="#334155" />

            {/* Front Bumper & Tow Hooks */}
            <rect x="202" y="112" width="12" height="18" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="208" cy="106" r="4.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
            <rect x="16" y="94" width="4" height="14" rx="1.5" fill="#EF4444" />

            {/* Large All-Terrain Knobby Rear Wheel (cx=58, cy=130, r=22) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[58px_130px]' : ''}>
              <circle cx="58" cy="130" r="22" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              {/* Outer knobby tread notches */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <rect
                  key={deg}
                  x="56"
                  y="108"
                  width="4"
                  height="4"
                  rx="1"
                  fill="#334155"
                  transform={`rotate(${deg} 58 130)`}
                />
              ))}
              <circle cx="58" cy="130" r="14" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
              <circle cx="58" cy="130" r="8" fill="#475569" />
              <circle cx="58" cy="130" r="4" fill="#F59E0B" />
            </g>

            {/* Large All-Terrain Knobby Front Wheel (cx=164, cy=130, r=22) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[164px_130px]' : ''}>
              <circle cx="164" cy="130" r="22" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <rect
                  key={deg}
                  x="162"
                  y="108"
                  width="4"
                  height="4"
                  rx="1"
                  fill="#334155"
                  transform={`rotate(${deg} 164 130)`}
                />
              ))}
              <circle cx="164" cy="130" r="14" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
              <circle cx="164" cy="130" r="8" fill="#475569" />
              <circle cx="164" cy="130" r="4" fill="#F59E0B" />
            </g>
          </g>
        );

      // 3. SCHOOL BUS: Classic North American Yellow Transit School Bus
      case 'school_bus':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="94" ry="4" fill="#000000" opacity="0.18" />

            {/* Heavy Yellow Bus Main Body */}
            <path
              d="M 18 128 L 18 52 Q 18 44 26 44 L 176 44 Q 186 44 190 56 L 206 78 L 210 92 L 210 126 Q 210 132 204 132 L 192 132 Q 192 112 168 112 Q 144 112 144 132 L 86 132 Q 86 112 60 112 Q 34 112 34 132 L 24 132 Q 18 132 18 128 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2.5"
            />

            {/* Black Curved Roof Cap & Emergency Hatch */}
            <path d="M 22 46 Q 106 38 184 46 Z" fill="#1E293B" />
            <rect x="88" y="40" width="30" height="5" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />

            {/* Triple Black Safety Rub Rails */}
            <line x1="20" y1="84" x2="204" y2="84" stroke="#1E293B" strokeWidth="3" />
            <line x1="20" y1="102" x2="204" y2="102" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="20" y1="120" x2="204" y2="120" stroke="#1E293B" strokeWidth="2" />

            {/* Passenger Window Series */}
            {[26, 52, 78, 104, 130].map((wx, i) => (
              <g key={i}>
                <rect x={wx} y="54" width="20" height="24" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
                <line x1={wx} y1="66" x2={wx + 20} y2="66" stroke="#0284C7" strokeWidth="1" />
              </g>
            ))}

            {/* Front Driver Panoramic Windshield */}
            <path d="M 158 54 L 180 54 L 194 76 L 158 76 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="168" y1="72" x2="186" y2="58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* School Bus Roof Flashing Lights */}
            <circle cx="28" cy="46" r="4" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />
            <circle cx="38" cy="46" r="3.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
            <circle cx="172" cy="46" r="3.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
            <circle cx="182" cy="46" r="4" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />

            {/* "SCHOOL BUS" Header Signboard */}
            <rect x="74" y="44" width="60" height="9" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="0.8" />
            <text x="104" y="51" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#78350F" fontFamily="'Fredoka', sans-serif" letterSpacing="0.8">
              SCHOOL BUS
            </text>

            {/* Swing-Out STOP Sign */}
            <g transform="translate(46, 82)">
              <polygon points="6,0 16,0 22,6 22,16 16,22 6,22 0,16 0,6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1" />
              <text x="11" y="14" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#FFFFFF" fontFamily="sans-serif">
                STOP
              </text>
            </g>

            {/* Front Black Hood & Bumper */}
            <path d="M 188 88 L 208 88 L 208 100 L 192 100 Z" fill="#1E293B" />
            <rect x="204" y="112" width="10" height="14" rx="2" fill="#0F172A" />
            <circle cx="204" cy="98" r="4.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />

            {/* Rear Wheels (cx=60, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[60px_132px]' : ''}>
              <circle cx="60" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="60" cy="132" r="14" fill="#1E293B" />
              <circle cx="60" cy="132" r="8" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={60 + 11 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 11 * Math.sin((deg * Math.PI) / 180)}
                  r="1.8"
                  fill="#94A3B8"
                />
              ))}
            </g>

            {/* Front Wheels (cx=168, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[168px_132px]' : ''}>
              <circle cx="168" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="168" cy="132" r="14" fill="#1E293B" />
              <circle cx="168" cy="132" r="8" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={168 + 11 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 11 * Math.sin((deg * Math.PI) / 180)}
                  r="1.8"
                  fill="#94A3B8"
                />
              ))}
            </g>
          </g>
        );

      // 4. GARBAGE TRUCK: Municipal Waste Collection Compactor Truck (Matching Vecteezy 73332750)
      case 'garbage_truck':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="96" ry="4" fill="#000000" opacity="0.18" />

            {/* Dark Charcoal Heavy Chassis Frame */}
            <rect x="22" y="122" width="180" height="10" rx="2" fill="#374151" stroke="#1F2937" strokeWidth="1.5" />
            {/* Battery Box / Hydraulic Tank & Fuel Tank */}
            <rect x="110" y="123" width="28" height="12" rx="2" fill="#9CA3AF" stroke="#1F2937" strokeWidth="1.5" />
            <line x1="119" y1="123" x2="119" y2="135" stroke="#1F2937" strokeWidth="1.5" />
            <line x1="128" y1="123" x2="128" y2="135" stroke="#1F2937" strokeWidth="1.5" />
            <circle cx="98" cy="129" r="6.5" fill="#6B7280" stroke="#1F2937" strokeWidth="1.5" />

            {/* ORANGE REAR COMPACTOR TAILGATE (Rear on Left) */}
            <path
              d="M 68 56 L 46 64 L 18 84 L 18 126 L 68 126 Z"
              fill="#F97316"
              stroke="#1F2937"
              strokeWidth="2.5"
            />
            {/* Rear Inset Panels on Tailgate */}
            <path d="M 44 68 L 22 86 L 22 104 L 66 104 L 66 62 Z" fill="#EA580C" opacity="0.3" />
            <path d="M 22 108 L 66 108 L 66 124 L 22 124 Z" fill="#C2410C" opacity="0.35" />
            {/* Rear Low Footboard / Hopper Lip */}
            <rect x="12" y="116" width="8" height="10" rx="1.5" fill="#EA580C" stroke="#1F2937" strokeWidth="1.5" />

            {/* Prominent Diagonal Silver Hydraulic Lifting Cylinder */}
            <line x1="60" y1="72" x2="32" y2="108" stroke="#E5E7EB" strokeWidth="6" strokeLinecap="round" />
            <line x1="60" y1="72" x2="32" y2="108" stroke="#1F2937" strokeWidth="1.5" />
            <circle cx="60" cy="72" r="5" fill="#F97316" stroke="#1F2937" strokeWidth="2" />
            <circle cx="32" cy="108" r="5" fill="#F97316" stroke="#1F2937" strokeWidth="2" />
            {/* Flexible Hydraulic Line Link */}
            <path d="M 58 78 Q 44 88 38 104" fill="none" stroke="#1F2937" strokeWidth="2" strokeDasharray="3 2" />

            {/* GREEN REFUSE COMPACTOR CONTAINER (Middle) */}
            <rect x="66" y="58" width="82" height="64" rx="2" fill="#558B2F" stroke="#1F2937" strokeWidth="2.5" />
            {/* Top Structural Header Rail */}
            <rect x="64" y="54" width="86" height="6" rx="1.5" fill="#33691E" stroke="#1F2937" strokeWidth="1.5" />

            {/* 4 Vertical Structural Reinforcement Pillars in Vibrant Green */}
            {[78, 98, 118, 138].map((rx) => (
              <rect
                key={rx}
                x={rx}
                y="58"
                width="7"
                height="64"
                fill="#7CB342"
                stroke="#1F2937"
                strokeWidth="1.5"
              />
            ))}
            {/* Amber Safety Reflectors on Lower Sill */}
            <rect x="74" y="116" width="12" height="4" fill="#F59E0B" stroke="#1F2937" strokeWidth="0.8" />
            <rect x="130" y="116" width="12" height="4" fill="#F59E0B" stroke="#1F2937" strokeWidth="0.8" />

            {/* MODERN LIGHT-GREY / SILVER DAY CAB (Front on Right) */}
            <path
              d="M 146 128 L 146 68 Q 146 58 156 58 L 190 58 Q 196 58 198 68 L 206 96 L 206 128 Q 206 134 200 134 L 192 134 Q 192 110 170 110 Q 148 110 148 134 Z"
              fill="#E5E7EB"
              stroke="#1F2937"
              strokeWidth="2.5"
            />
            {/* Slanted Panoramic Window in Soft Blue */}
            <path
              d="M 154 66 L 186 66 Q 192 66 194 74 L 198 94 L 154 94 Z"
              fill="#BAE6FD"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
            <line x1="160" y1="90" x2="182" y2="70" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />

            {/* Driver Door Handle & Seam */}
            <rect x="180" y="102" width="7" height="3" rx="1" fill="#1F2937" />

            {/* Amber Roof Safety Marker Beacon */}
            <rect x="168" y="52" width="10" height="6" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />

            {/* Front Headlights & Amber Turn Signal on Lower Bumper */}
            <rect x="202" y="106" width="6" height="12" rx="1.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
            <rect x="202" y="118" width="6" height="6" rx="1" fill="#F97316" />

            {/* Heavy Dual Tandem Rear Wheels (cx=46 and cx=88, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[46px_132px]' : ''}>
              <circle cx="46" cy="132" r="20" fill="#1F2937" stroke="#000000" strokeWidth="2.5" />
              <circle cx="46" cy="132" r="13" fill="#9CA3AF" stroke="#374151" strokeWidth="1.5" />
              <circle cx="46" cy="132" r="6" fill="#E5E7EB" stroke="#1F2937" strokeWidth="1" />
            </g>
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[88px_132px]' : ''}>
              <circle cx="88" cy="132" r="20" fill="#1F2937" stroke="#000000" strokeWidth="2.5" />
              <circle cx="88" cy="132" r="13" fill="#9CA3AF" stroke="#374151" strokeWidth="1.5" />
              <circle cx="88" cy="132" r="6" fill="#E5E7EB" stroke="#1F2937" strokeWidth="1" />
            </g>

            {/* Front Steer Wheel (cx=170, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[170px_132px]' : ''}>
              <circle cx="170" cy="132" r="20" fill="#1F2937" stroke="#000000" strokeWidth="2.5" />
              <circle cx="170" cy="132" r="13" fill="#9CA3AF" stroke="#374151" strokeWidth="1.5" />
              <circle cx="170" cy="132" r="6" fill="#E5E7EB" stroke="#1F2937" strokeWidth="1" />
            </g>
          </g>
        );

      // 5. AMAZON MAIL TRUCK: Prime Delivery Electric Step-Van
      case 'amazon_mail_truck':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="92" ry="4" fill="#000000" opacity="0.18" />

            {/* Dark Prime Blue Delivery Van Body */}
            <path
              d="M 20 128 L 20 62 Q 20 48 34 48 L 164 48 Q 186 48 196 66 L 208 92 L 208 128 Q 208 134 202 134 L 188 134 Q 188 112 164 112 Q 140 112 140 134 L 84 134 Q 84 112 58 112 Q 32 112 32 134 L 24 134 Q 20 134 20 128 Z"
              fill="#232F3E"
              stroke="#0F172A"
              strokeWidth="2.5"
            />

            {/* Light Aerodynamic Roof Panel */}
            <path d="M 24 50 Q 110 44 172 50 L 172 48 Q 110 42 24 48 Z" fill="#94A3B8" />

            {/* High Panoramic Front Windshield */}
            <path d="M 148 56 L 168 56 Q 182 56 190 72 L 198 88 L 148 88 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            {/* Deep Low Driver Side Window */}
            <rect x="122" y="56" width="22" height="32" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            {/* Sliding Cargo Door Seam */}
            <line x1="118" y1="50" x2="118" y2="132" stroke="#475569" strokeWidth="2" />

            {/* Iconic Amazon Smile Arrow Logo & "prime" Typography */}
            <g transform="translate(42, 70)">
              <text x="32" y="14" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif" letterSpacing="1">
                prime
              </text>
              {/* Curved Orange Smile Arrow */}
              <path
                d="M 6 22 Q 32 38 58 22"
                fill="none"
                stroke="#FF9900"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path d="M 54 18 L 63 22 L 58 29 Z" fill="#FF9900" stroke="#FF9900" strokeWidth="1" />
            </g>

            {/* Modern Futuristic LED Halo Headlights */}
            <circle cx="204" cy="98" r="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
            <circle cx="204" cy="98" r="2.5" fill="#FFFFFF" />

            {/* Rear Wheels (cx=58, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[58px_132px]' : ''}>
              <circle cx="58" cy="132" r="20" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              <circle cx="58" cy="132" r="14" fill="#1E293B" stroke="#0284C7" strokeWidth="1.5" />
              <circle cx="58" cy="132" r="6" fill="#64748B" />
            </g>

            {/* Front Wheels (cx=164, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[164px_132px]' : ''}>
              <circle cx="164" cy="132" r="20" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              <circle cx="164" cy="132" r="14" fill="#1E293B" stroke="#0284C7" strokeWidth="1.5" />
              <circle cx="164" cy="132" r="6" fill="#64748B" />
            </g>
          </g>
        );

      // 6. FIRE TRUCK: Rescue Pumper Fire Engine with Ladders & Siren
      case 'fire_truck':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="96" ry="4" fill="#000000" opacity="0.18" />

            {/* Fire Engine Red Main Pumper Body */}
            <path
              d="M 18 128 L 18 56 Q 18 50 26 50 L 194 50 Q 206 50 210 66 L 210 128 Q 210 134 204 134 L 192 134 Q 192 112 168 112 Q 146 112 146 134 L 112 134 Q 112 112 66 112 Q 36 112 36 134 L 24 134 Q 18 134 18 128 Z"
              fill="#DC2626"
              stroke="#7F1D1D"
              strokeWidth="2.5"
            />

            {/* White Crew Cab Roof Cap & Window */}
            <rect x="144" y="50" width="64" height="6" fill="#FFFFFF" />
            <path d="M 152 56 L 188 56 Q 200 56 204 74 L 152 74 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="162" y1="70" x2="182" y2="58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Emergency Flashing Strobe Lightbar */}
            <rect x="156" y="42" width="14" height="8" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
            <rect x="170" y="42" width="14" height="8" rx="2" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
            <circle cx="204" cy="82" r="5" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />

            {/* Aluminum Extension Ladder Mounted on Roof */}
            <g transform="translate(24, 34)">
              <rect x="0" y="4" width="114" height="12" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
              <line x1="0" y1="10" x2="114" y2="10" stroke="#64748B" strokeWidth="1.5" />
              {[12, 28, 44, 60, 76, 92, 104].map((lx, i) => (
                <line key={i} x1={lx} y1="4" x2={lx} y2="16" stroke="#64748B" strokeWidth="1.5" />
              ))}
            </g>

            {/* Equipment Roll-Up Shutter Doors */}
            <rect x="24" y="66" width="34" height="42" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            {[72, 78, 84, 90, 96, 102].map((sy, i) => (
              <line key={i} x1="24" y1={sy} x2="58" y2={sy} stroke="#94A3B8" strokeWidth="1" />
            ))}

            {/* Circular Brass Hose Reel */}
            <circle cx="84" cy="84" r="16" fill="#991B1B" stroke="#450A0A" strokeWidth="2" />
            <circle cx="84" cy="84" r="11" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
            <circle cx="84" cy="84" r="5" fill="#DC2626" />

            {/* Chrome Pump Control Gauges Panel */}
            <rect x="108" y="70" width="30" height="38" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="118" cy="80" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
            <circle cx="128" cy="80" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
            <rect x="114" y="92" width="18" height="8" rx="2" fill="#F59E0B" />

            {/* Heavy Dual Tandem Rear Wheels (cx=48 and cx=86, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[48px_132px]' : ''}>
              <circle cx="48" cy="132" r="20" fill="#0F172A" stroke="#475569" strokeWidth="2" />
              <circle cx="48" cy="132" r="13" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="48" cy="132" r="6" fill="#DC2626" />
            </g>
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[86px_132px]' : ''}>
              <circle cx="86" cy="132" r="20" fill="#0F172A" stroke="#475569" strokeWidth="2" />
              <circle cx="86" cy="132" r="13" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="86" cy="132" r="6" fill="#DC2626" />
            </g>

            {/* Front Wheel (cx=170, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[170px_132px]' : ''}>
              <circle cx="170" cy="132" r="20" fill="#0F172A" stroke="#475569" strokeWidth="2" />
              <circle cx="170" cy="132" r="13" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="170" cy="132" r="6" fill="#DC2626" />
            </g>
          </g>
        );

      // 7. POLICE CAR: Interceptor Cruiser with Push Bumper & Lightbar (Shifted Forward to Eliminate Rear Overlap & Fill Front Space)
      case 'police_car':
        return (
          <g>
            <ellipse cx="124" cy="150" rx="76" ry="4" fill="#000000" opacity="0.18" />

            {/* Black Pursuit Cruiser Shell (Shifted Forward: Rear ends at x=200, Front at x=42) */}
            <path
              d="M 200 130 L 200 114 Q 200 106 192 104 L 168 102 L 148 70 Q 140 60 124 60 L 88 60 Q 76 60 70 74 L 54 98 L 48 102 Q 42 106 42 116 L 42 130 Q 42 136 48 136 L 60 136 Q 60 114 82 114 Q 104 114 104 136 L 148 136 Q 148 114 170 114 Q 192 114 192 136 L 198 136 Q 200 136 200 130 Z"
              fill="#0F172A"
              stroke="#020617"
              strokeWidth="2.5"
            />

            {/* Crisp Pure White Doors & Roof Panels */}
            <path d="M 152 62 L 96 62 L 92 134 L 156 134 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />

            {/* Pursuit Windows (Slanted windshield facing left) */}
            <path d="M 146 64 L 126 64 L 126 94 L 166 94 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
            <path d="M 120 64 L 90 64 Q 82 64 76 78 L 70 94 L 120 94 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
            {/* Window Glass Reflections */}
            <line x1="86" y1="90" x2="110" y2="70" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <line x1="132" y1="90" x2="158" y2="70" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Bold Police Star Shield & "POLICE" Typography (Centered & Readable) */}
            <polygon
              points="124,80 127,85 133,85 128,89 130,95 124,91 118,95 120,89 115,85 121,85"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="0.8"
            />
            <text x="124" y="112" textAnchor="middle" fontSize="9" fontWeight="900" fill="#0F172A" fontFamily="sans-serif" letterSpacing="0.8">
              POLICE
            </text>

            {/* Door Cut Line & Handles */}
            <line x1="125" y1="62" x2="125" y2="134" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="108" y="102" width="7" height="3" rx="1.5" fill="#334155" />
            <rect x="136" y="102" width="7" height="3" rx="1.5" fill="#334155" />

            {/* Front Headlights & Turn Signal on Left */}
            <path d="M 52 102 L 44 108 Q 42 116 46 118 L 54 116 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
            <circle cx="48" cy="112" r="3" fill="#FFFFFF" />

            {/* Rear Taillight on Right */}
            <rect x="196" y="106" width="4" height="14" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />

            {/* Driver Side Mirror Facing Left */}
            <path d="M 98 92 Q 92 86 86 92 Z" fill="#0F172A" stroke="#020617" strokeWidth="1.5" />

            {/* Emergency Flashing LED Lightbar on Roof */}
            <rect x="108" y="48" width="14" height="10" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
            <rect x="122" y="48" width="6" height="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
            <rect x="128" y="48" width="14" height="10" rx="2" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />

            {/* Heavy Black Steel Push Bumper (Pit Bar) on the Left Front */}
            <rect x="38" y="96" width="7" height="24" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            <line x1="38" y1="102" x2="48" y2="102" stroke="#64748B" strokeWidth="2" />
            <line x1="38" y1="114" x2="48" y2="114" stroke="#64748B" strokeWidth="2" />

            {/* Front Pursuit Wheel (cx=82, cy=132, r=18) on Left */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[82px_132px]' : ''}>
              <circle cx="82" cy="132" r="18" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
              <circle cx="82" cy="132" r="12" fill="#1E293B" />
              <circle cx="82" cy="132" r="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
              <circle cx="82" cy="132" r="3" fill="#0F172A" />
            </g>

            {/* Rear Pursuit Wheel (cx=170, cy=132, r=18) on Right */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[170px_132px]' : ''}>
              <circle cx="170" cy="132" r="18" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
              <circle cx="170" cy="132" r="12" fill="#1E293B" />
              <circle cx="170" cy="132" r="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
              <circle cx="170" cy="132" r="3" fill="#0F172A" />
            </g>
          </g>
        );

      // 8. AMBULANCE: Paramedic EMS Emergency Ambulance
      case 'ambulance':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="94" ry="4" fill="#000000" opacity="0.18" />

            {/* Clean White Ambulance Van Body */}
            <path
              d="M 20 128 L 20 54 Q 20 46 32 46 L 158 46 Q 178 46 188 64 L 202 88 L 204 128 Q 204 134 198 134 L 186 134 Q 186 112 162 112 Q 138 112 138 134 L 84 134 Q 84 112 58 112 Q 32 112 32 134 L 24 134 Q 20 134 20 128 Z"
              fill="#FFFFFF"
              stroke="#94A3B8"
              strokeWidth="2.5"
            />

            {/* Front Driver & Medical Windows */}
            <path d="M 144 54 L 166 54 Q 178 54 186 70 L 194 86 L 144 86 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="116" y="54" width="22" height="32" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />

            {/* Red & Fluorescent Lifeline / ECG Pulse Wave Stripe */}
            <rect x="20" y="94" width="184" height="12" fill="#EF4444" />
            <path
              d="M 22 100 L 76 100 L 82 92 L 88 108 L 94 96 L 98 100 L 138 100"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Authentic Blue 6-Point Star of Life / Red Cross */}
            <g transform="translate(44, 56)">
              <rect x="12" y="2" width="8" height="24" rx="2" fill="#0284C7" />
              <rect x="4" y="10" width="24" height="8" rx="2" fill="#0284C7" />
              <rect x="6" y="4" width="20" height="20" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>

            {/* "AMBULANCE" Typography */}
            <text x="108" y="103" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif" letterSpacing="0.8">
              AMBULANCE
            </text>

            {/* Roof-Mounted Dual Blue & Red Emergency Beacons */}
            <rect x="64" y="38" width="14" height="8" rx="2" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
            <rect x="146" y="38" width="14" height="8" rx="2" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />

            {/* Rear Wheels (cx=58, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[58px_132px]' : ''}>
              <circle cx="58" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="58" cy="132" r="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="58" cy="132" r="6" fill="#EF4444" />
            </g>

            {/* Front Wheels (cx=162, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[162px_132px]' : ''}>
              <circle cx="162" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="162" cy="132" r="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="162" cy="132" r="6" fill="#EF4444" />
            </g>
          </g>
        );

      // 9. DUMP TRUCK: Heavy Construction Dump Truck (Flipped Horizontally - Cab on Right)
      case 'dump_truck':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="96" ry="4" fill="#000000" opacity="0.18" />

            {/* Heavy Black Chassis Beam */}
            <rect x="20" y="122" width="176" height="10" rx="2" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />

            {/* Massive Yellow Dump Bed Hopper Angled up at Rear Left */}
            <path
              d="M 152 62 L 124 62 L 126 96 L 130 124 L 22 124 L 12 82 Q 10 74 14 70 L 28 70 L 152 62 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Protective Rock Canopy Overhang Extending to Right over Cab Roof */}
            <polygon points="152,62 122,62 124,56 156,56" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />

            {/* 4 Bold Vertical Reinforcing Ribs/Stiffeners in Warm Amber/Brown */}
            {[34, 56, 78, 100].map((rx) => (
              <polygon
                key={rx}
                points={`${rx},72 ${rx + 10},72 ${rx + 10},120 ${rx + 2},120`}
                fill="#D97706"
                stroke="#92400E"
                strokeWidth="1"
              />
            ))}

            {/* Hydraulic Lift Ram Under Bed */}
            <line x1="124" y1="120" x2="106" y2="102" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />

            {/* Vibrant Yellow Cab on Right with Coral-Red Lower Fender Flare */}
            <path
              d="M 192 128 L 192 92 L 184 92 L 180 76 Q 176 64 164 64 L 142 64 Q 136 64 132 70 L 122 94 L 122 128 Q 122 134 128 134 L 136 134 Q 136 110 160 110 Q 184 110 184 134 L 190 134 Q 192 134 192 128 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Bold Coral-Red Front Bumper & Lower Wheel Arch Flare on Right */}
            <path
              d="M 196 118 L 182 118 L 176 104 L 138 104 L 132 128 L 122 128 L 122 134 L 136 134 Q 136 112 160 112 Q 184 112 184 134 L 196 134 Z"
              fill="#EF4444"
              stroke="#B91C1C"
              strokeWidth="1.5"
            />
            {/* Front Headlight & Amber Indicator on Bumper on Right */}
            <rect x="188" y="106" width="6" height="8" rx="1.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
            <rect x="188" y="116" width="6" height="4" rx="1" fill="#F97316" />

            {/* Slanted Cyan Tinted Cab Window with Driver Seat on Right */}
            <path d="M 176 76 L 164 68 L 146 68 L 148 90 L 180 90 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="172" y1="88" x2="152" y2="70" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <path d="M 148 74 Q 142 74 142 86 L 152 86 Z" fill="#1E293B" opacity="0.85" />

            {/* Dual Tandem Rear Wheels on Left (cx=34 and cx=78, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[34px_132px]' : ''}>
              <circle cx="34" cy="132" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
              <circle cx="34" cy="132" r="14" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
              <circle cx="34" cy="132" r="7" fill="#1E293B" />
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx={34 + 10 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 10 * Math.sin((deg * Math.PI) / 180)}
                  r="2"
                  fill="#0F172A"
                />
              ))}
            </g>
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[78px_132px]' : ''}>
              <circle cx="78" cy="132" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
              <circle cx="78" cy="132" r="14" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
              <circle cx="78" cy="132" r="7" fill="#1E293B" />
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx={78 + 10 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 10 * Math.sin((deg * Math.PI) / 180)}
                  r="2"
                  fill="#0F172A"
                />
              ))}
            </g>

            {/* Front Steer Wheel on Right (cx=162, cy=132, r=20) with Steel Rim & 5 Lug Cutouts */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[162px_132px]' : ''}>
              <circle cx="162" cy="132" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
              <circle cx="162" cy="132" r="14" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
              <circle cx="162" cy="132" r="7" fill="#1E293B" />
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx={162 + 10 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 10 * Math.sin((deg * Math.PI) / 180)}
                  r="2"
                  fill="#0F172A"
                />
              ))}
            </g>
          </g>
        );

      // 10. MIXER: Construction Concrete Mixer Truck (Flipped Horizontally - Cab on Right)
      case 'cement_mixer':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="96" ry="4" fill="#000000" opacity="0.18" />

            {/* Grey Undercarriage Frame */}
            <rect x="22" y="122" width="176" height="10" rx="2" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />

            {/* Vertical Silver Access Ladder with 7 Rungs at Rear Left */}
            <g transform="translate(14, 60)">
              <line x1="0" y1="0" x2="0" y2="64" stroke="#94A3B8" strokeWidth="2" />
              <line x1="10" y1="0" x2="10" y2="64" stroke="#94A3B8" strokeWidth="2" />
              {[8, 16, 24, 32, 40, 48, 56].map((ly) => (
                <line key={ly} x1="0" y1={ly} x2="10" y2={ly} stroke="#94A3B8" strokeWidth="2" />
              ))}
            </g>

            {/* Orange Dual Rear Wheel Fender on Left */}
            <path
              d="M 114 128 Q 108 104 80 104 L 44 104 Q 16 104 12 128"
              fill="#F97316"
              stroke="#C2410C"
              strokeWidth="2"
            />

            {/* REVOLVING YELLOW MIXER DRUM (Angled up to Rear Left) */}
            <g transform="translate(30, 32) rotate(-16, 52, 42)">
              {/* Main Drum Barrel Body in Yellow */}
              <ellipse cx="52" cy="42" rx="52" ry="28" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
              {/* Front Cone Taper toward Cab (Right) */}
              <path d="M 104 32 L 86 42 L 104 52 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
              {/* Rear Cone Cap in Dark Orange (Left) */}
              <path d="M 10 28 L -4 42 L 10 56 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />

              {/* 3 Bold Orange Raised Helical Bands */}
              <path d="M 76 16 Q 70 42 76 68" stroke="#F97316" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path d="M 52 14 Q 46 42 52 70" stroke="#F97316" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path d="M 28 18 Q 22 42 28 66" stroke="#F97316" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            </g>

            {/* Grey & Orange Triangular Support Bracket Behind Cab */}
            <polygon points="146,124 126,92 146,92" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
            <polygon points="134,124 110,78 126,78" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
            {/* Orange Circular Gear/Pulley Ring with X Cross */}
            <circle cx="134" cy="80" r="12" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
            <circle cx="134" cy="80" r="6" fill="#FBBF24" />
            <line x1="128" y1="74" x2="140" y2="86" stroke="#C2410C" strokeWidth="2" />
            <line x1="128" y1="86" x2="140" y2="74" stroke="#C2410C" strokeWidth="2" />

            {/* Yellow Cab on Right with Warm Orange Roof & Front Curved Fender */}
            <path
              d="M 196 126 L 196 88 Q 196 76 186 76 L 152 76 Q 146 76 146 84 L 146 126 Q 146 132 152 132 L 160 132 Q 160 110 176 110 Q 192 110 192 132 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Warm Orange Roof Cap on Right */}
            <path d="M 192 76 Q 172 70 152 76 L 154 82 L 194 82 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
            {/* Orange Curved Front Fender on Right */}
            <path d="M 196 116 Q 196 104 176 104 Q 156 104 156 116" stroke="#F97316" strokeWidth="5.5" fill="none" strokeLinecap="round" />

            {/* Light Cyan Windows with White Glare on Right */}
            <rect x="172" y="82" width="16" height="18" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
            <rect x="152" y="82" width="16" height="18" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
            <line x1="166" y1="96" x2="156" y2="84" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Orange Vertical Side Mirror & Door Handle */}
            <rect x="190" y="82" width="4" height="14" rx="1.5" fill="#F97316" stroke="#C2410C" strokeWidth="1" />
            <rect x="158" y="104" width="6" height="3" rx="1" fill="#EA580C" />

            {/* Front Bumper with Headlight & Turn Indicator on Right */}
            <rect x="194" y="112" width="6" height="14" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            <circle cx="198" cy="116" r="3" fill="#FFFFFF" />
            <rect x="196" y="122" width="4" height="4" fill="#F97316" />

            {/* Tandem Rear Wheels on Left (cx=40 and cx=84, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[40px_132px]' : ''}>
              <circle cx="40" cy="132" r="20" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <rect key={deg} x="38.5" y="110" width="3" height="4" fill="#0F172A" transform={`rotate(${deg} 40 132)`} />
              ))}
              <circle cx="40" cy="132" r="14" fill="#64748B" stroke="#334155" strokeWidth="1" />
              <circle cx="40" cy="132" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
              <circle cx="40" cy="132" r="4" fill="#475569" />
            </g>
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[84px_132px]' : ''}>
              <circle cx="84" cy="132" r="20" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <rect key={deg} x="82.5" y="110" width="3" height="4" fill="#0F172A" transform={`rotate(${deg} 84 132)`} />
              ))}
              <circle cx="84" cy="132" r="14" fill="#64748B" stroke="#334155" strokeWidth="1" />
              <circle cx="84" cy="132" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
              <circle cx="84" cy="132" r="4" fill="#475569" />
            </g>

            {/* Front Wheel on Right (cx=176, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[176px_132px]' : ''}>
              <circle cx="176" cy="132" r="20" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <rect key={deg} x="174.5" y="110" width="3" height="4" fill="#0F172A" transform={`rotate(${deg} 176 132)`} />
              ))}
              <circle cx="176" cy="132" r="14" fill="#64748B" stroke="#334155" strokeWidth="1" />
              <circle cx="176" cy="132" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
              <circle cx="176" cy="132" r="4" fill="#475569" />
            </g>
          </g>
        );

      // 11. BULLDOZER: Heavy Crawler Track Bulldozer (Matching Shutterstock 2739443637)
      case 'bulldozer':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="92" ry="4" fill="#000000" opacity="0.18" />

            {/* High-Visibility Operator Cab on Left (Matching Shutterstock 2739443637) */}
            <path
              d="M 32 124 L 32 68 Q 32 58 44 58 L 74 58 Q 80 58 84 64 L 88 124 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Overhanging Yellow Cab Roof Cap */}
            <rect x="28" y="54" width="56" height="6" rx="2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
            {/* Cyan Tinted Panoramic Window with Driver Seat Silhouette */}
            <path d="M 40 64 L 72 64 L 72 96 L 40 96 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="46" y1="92" x2="66" y2="68" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <path d="M 52 74 Q 60 74 60 88 L 48 88 Z" fill="#1E293B" opacity="0.85" />

            {/* Yellow Engine Hood in Middle with 3 Diagonal Louvers */}
            <path
              d="M 86 86 L 138 86 Q 146 86 146 94 L 146 124 L 86 124 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* 3 Diagonal Louvers on Hood Side (Matching Shutterstock) */}
            <line x1="96" y1="96" x2="92" y2="108" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <line x1="106" y1="96" x2="102" y2="108" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <line x1="116" y1="96" x2="112" y2="108" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />

            {/* Vertical Black Angled Exhaust Pipe & Air Snorkel on Hood */}
            <rect x="100" y="68" width="5" height="18" fill="#1E293B" />
            <path d="M 120 86 L 120 62 Q 120 54 128 54 L 132 54" stroke="#1E293B" strokeWidth="4.5" fill="none" strokeLinecap="round" />

            {/* Massive Curved Yellow Bulldozer Blade at Front (Facing Right, Matching Shutterstock) */}
            <path
              d="M 166 84 Q 188 88 184 126 Q 182 142 198 144 L 166 144 Q 156 120 156 94 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Blade Pointed Lower Cutting Edge */}
            <polygon points="198,144 186,144 184,136" fill="#F59E0B" />
            {/* Red Reflector on Blade Side */}
            <circle cx="164" cy="132" r="3.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1" />

            {/* Heavy Yellow C-Frame Push Arm from Track to Blade */}
            <path
              d="M 64 126 L 124 126 Q 150 126 166 132 L 166 124 Q 146 118 124 118 L 64 118 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2"
            />
            <circle cx="64" cy="122" r="4" fill="#1E293B" />
            <circle cx="166" cy="128" r="4" fill="#1E293B" />

            {/* CONTINUOUS CRAWLER TRACK (Matching Shutterstock 2739443637) */}
            <g>
              {/* Outer Black Track with Cog-like Teeth Grousers all around */}
              <rect x="22" y="112" width="128" height="36" rx="18" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
              {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336].map((deg) => (
                <rect
                  key={deg}
                  x="20"
                  y="128"
                  width="4"
                  height="4"
                  fill="#0F172A"
                  transform={`rotate(${deg} 40 130)`}
                />
              ))}

              {/* Large Rear Drive Sprocket with Iconic Red/Coral Center Circle */}
              <circle cx="42" cy="130" r="16" fill="#0F172A" />
              <circle cx="42" cy="130" r="11" fill="#EF4444" stroke="#DC2626" strokeWidth="1.5" />
              <circle cx="42" cy="130" r="4" fill="#0F172A" />

              {/* Front Track Wheel / Idler with Yellow Inner Wheel */}
              <circle cx="118" cy="130" r="14" fill="#0F172A" />
              <circle cx="118" cy="130" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
              <circle cx="118" cy="130" r="3.5" fill="#0F172A" />

              {/* Yellow Track Tensioner Beam between wheels */}
              <rect x="58" y="124" width="46" height="12" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
            </g>
          </g>
        );

      // 12. MOTORCYCLE: Heavy 1000cc+ Racing Superbike Sports Motorcycle
      // 12. MOTORCYCLE: Heavy Supersport Motorcycle (Matching Vecteezy 16218849)
      case 'motorcycle':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="90" ry="4" fill="#000000" opacity="0.18" />

            {/* Rear Triangular Black Swingarm & Drive Chain */}
            <polygon points="54,130 108,112 108,124 54,134" fill="#0F172A" stroke="#1E293B" strokeWidth="1.5" />
            <line x1="56" y1="134" x2="102" y2="124" stroke="#64748B" strokeWidth="2.5" />
            <circle cx="54" cy="130" r="5" fill="#334155" stroke="#94A3B8" strokeWidth="1" />

            {/* Exposed White/Silver Mono-Shock Coil Spring under Seat */}
            <g transform="rotate(-32, 94, 104)">
              <rect x="88" y="96" width="12" height="18" rx="2" fill="#0F172A" stroke="#334155" strokeWidth="1" />
              <line x1="86" y1="100" x2="102" y2="100" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="86" y1="105" x2="102" y2="105" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="86" y1="110" x2="102" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Matte Black & Charcoal Engine Block & Aerodynamic Lower Belly Pan */}
            <path
              d="M 82 102 L 138 98 L 148 116 L 140 128 L 74 128 Q 72 116 82 102 Z"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {/* Underslung Stubby Exhaust Outlet */}
            <path d="M 80 126 L 68 128 L 74 122 Z" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="72" cy="125" r="2.5" fill="#0F172A" />

            {/* Prominent Golden-Yellow Exposed Tubular Trellis Spaceframe */}
            <g stroke="#EAB308" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <polyline points="72,88 98,114 124,92 144,90" />
              <polyline points="72,88 124,92" />
              <polyline points="98,114 144,90" />
              <polyline points="98,114 80,102" />
              <polyline points="124,92 136,114" />
            </g>
            {/* Trellis Frame Joint Nodes */}
            {[
              [72, 88],
              [98, 114],
              [124, 92],
              [144, 90],
              [136, 114],
            ].map(([jx, jy], i) => (
              <circle key={i} cx={jx} cy={jy} r="2.5" fill="#FDE047" stroke="#713F12" strokeWidth="0.8" />
            ))}

            {/* Aerodynamic Front Telescopic Fork Stanchions */}
            <line x1="148" y1="74" x2="168" y2="130" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <line x1="150" y1="74" x2="167" y2="124" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            {/* Radial Gold Brake Caliper */}
            <rect x="156" y="118" width="8" height="14" rx="2" fill="#EAB308" stroke="#713F12" strokeWidth="1" />

            {/* Hugger Front Mudguard hugging front tire */}
            <path d="M 154 116 Q 166 104 182 114" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" fill="none" />

            {/* Muscular Hunched Sport Fuel Tank with Golden-Yellow Graphics */}
            <path
              d="M 88 88 Q 104 68 136 74 L 148 90 L 92 92 Z"
              fill="#0F172A"
              stroke="#020617"
              strokeWidth="2"
            />
            {/* Bold Golden-Yellow Racing Slashes on Tank */}
            <polygon points="98,84 130,76 138,82 108,89" fill="#EAB308" />
            <polygon points="120,77 134,75 138,79 126,81" fill="#FEF08A" />

            {/* Razor-Sharp Swept-Up Tail Cowl (Pointing High to the Left) */}
            <path
              d="M 32 68 L 74 86 L 86 88 L 68 96 L 40 76 Z"
              fill="#0F172A"
              stroke="#020617"
              strokeWidth="2"
            />
            {/* Tail Cowl Golden Accent */}
            <polygon points="44,74 68,84 62,87 40,78" fill="#EAB308" />
            {/* Rider Deep Pocket Saddle */}
            <path d="M 68 84 Q 80 82 88 86 L 84 90 L 70 88 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1" />

            {/* Angular License Plate Tail-Tidy & Rear Reflector */}
            <line x1="56" y1="92" x2="64" y2="108" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
            <rect x="60" y="106" width="6" height="4" rx="1" fill="#EF4444" />

            {/* Aggressive Front Nose Fairing with Aerodynamic Windscreen */}
            <path
              d="M 144 74 L 172 62 Q 188 66 192 84 L 178 96 L 144 92 Z"
              fill="#0F172A"
              stroke="#020617"
              strokeWidth="2"
            />
            {/* Front Golden Fairing Streak */}
            <polygon points="148,88 178,82 174,88 152,91" fill="#EAB308" />
            <polygon points="172,78 186,80 182,85 170,83" fill="#EAB308" />

            {/* Tinted Aerodynamic Racing Windscreen */}
            <path d="M 158 66 Q 170 48 180 62 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <path d="M 164 63 Q 170 54 175 62" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />

            {/* Aerodynamic Cowl-Mounted Side Mirror (Matching Vecteezy Image) */}
            <path d="M 158 56 L 168 50 L 176 56 L 166 58 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            <polygon points="160,55 168,52 174,56 166,57" fill="#E2E8F0" opacity="0.8" />

            {/* Sharp Projector LED Headlights */}
            <polygon points="178,78 190,82 184,86 176,82" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
            <line x1="178" y1="78" x2="190" y2="82" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Low Clip-On Handlebars with Lever */}
            <line x1="152" y1="70" x2="140" y2="64" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <circle cx="138" cy="63" r="3" fill="#0F172A" />

            {/* Rear Sport Superbike Wheel: Golden 10-Spoke Alloy Rim (cx=54, cy=130, r=22) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[54px_130px]' : ''}>
              {/* Outer Sport Tire with Tread */}
              <circle cx="54" cy="130" r="22" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              {/* Golden Outer Rim */}
              <circle cx="54" cy="130" r="17" fill="none" stroke="#EAB308" strokeWidth="2.5" />
              <circle cx="54" cy="130" r="14.5" fill="#0F172A" />
              {/* Perforated Brake Rotor */}
              <circle cx="54" cy="130" r="11" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 2" />
              {/* 10 Golden Alloy Spokes (Every 36 deg) */}
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
                <line
                  key={deg}
                  x1="54"
                  y1="130"
                  x2={54 + 14 * Math.cos((deg * Math.PI) / 180)}
                  y2={130 + 14 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#EAB308"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
              {/* Gold Hub Center */}
              <circle cx="54" cy="130" r="5" fill="#FDE047" stroke="#713F12" strokeWidth="1" />
              <circle cx="54" cy="130" r="2" fill="#0F172A" />
            </g>

            {/* Front Sport Superbike Wheel: Golden 10-Spoke Alloy Rim with 320mm Rotor (cx=168, cy=130, r=22) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[168px_130px]' : ''}>
              <circle cx="168" cy="130" r="22" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
              <circle cx="168" cy="130" r="17" fill="none" stroke="#EAB308" strokeWidth="2.5" />
              <circle cx="168" cy="130" r="14.5" fill="#0F172A" />
              {/* Perforated Floating Disc Rotor */}
              <circle cx="168" cy="130" r="12" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 2" />
              {/* 10 Golden Alloy Spokes */}
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
                <line
                  key={deg}
                  x1="168"
                  y1="130"
                  x2={168 + 14 * Math.cos((deg * Math.PI) / 180)}
                  y2={130 + 14 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#EAB308"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
              <circle cx="168" cy="130" r="5" fill="#FDE047" stroke="#713F12" strokeWidth="1" />
              <circle cx="168" cy="130" r="2" fill="#0F172A" />
            </g>
          </g>
        );

      // 13. BICYCLE: Cartoon Orange Cruiser with Green Handlebar & Brown Seat (Matching Vecteezy 66426231)
      case 'bicycle':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="88" ry="4" fill="#000000" opacity="0.18" />

            {/* Rear Spoked Bicycle Wheel on Left (cx=60, cy=128, r=24) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[60px_128px]' : ''}>
              <circle cx="60" cy="128" r="24" fill="none" stroke="#292524" strokeWidth="8" />
              <circle cx="60" cy="128" r="28" fill="none" stroke="#1C1917" strokeWidth="1.5" />
              <circle cx="60" cy="128" r="20" fill="none" stroke="#1C1917" strokeWidth="1.5" />
              {/* 8 Radial Black Wire Spokes (Matching Vecteezy) */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="60"
                  y1="128"
                  x2={60 + 20 * Math.cos((deg * Math.PI) / 180)}
                  y2={128 + 20 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#1C1917"
                  strokeWidth="2"
                />
              ))}
              <circle cx="60" cy="128" r="7" fill="#D6D3D1" stroke="#1C1917" strokeWidth="1.5" />
              <circle cx="60" cy="128" r="3" fill="#292524" />
            </g>

            {/* Front Spoked Bicycle Wheel on Right (cx=160, cy=128, r=24) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[160px_128px]' : ''}>
              <circle cx="160" cy="128" r="24" fill="none" stroke="#292524" strokeWidth="8" />
              <circle cx="160" cy="128" r="28" fill="none" stroke="#1C1917" strokeWidth="1.5" />
              <circle cx="160" cy="128" r="20" fill="none" stroke="#1C1917" strokeWidth="1.5" />
              {/* 8 Radial Black Wire Spokes */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="160"
                  y1="128"
                  x2={160 + 20 * Math.cos((deg * Math.PI) / 180)}
                  y2={128 + 20 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#1C1917"
                  strokeWidth="2"
                />
              ))}
              <circle cx="160" cy="128" r="7" fill="#D6D3D1" stroke="#1C1917" strokeWidth="1.5" />
              <circle cx="160" cy="128" r="3" fill="#292524" />
            </g>

            {/* BOLD CARTOON ORANGE DIAMOND FRAME TUBES (Matching Vecteezy 66426231) */}
            {/* Rear Chainstay & Seatstay */}
            <line x1="60" y1="128" x2="108" y2="128" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            <line x1="60" y1="128" x2="104" y2="86" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            {/* Seat Tube */}
            <line x1="108" y1="128" x2="104" y2="76" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            {/* Down Tube */}
            <line x1="108" y1="128" x2="148" y2="78" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            {/* Top Tube */}
            <line x1="104" y1="86" x2="148" y2="78" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            {/* Front Fork */}
            <line x1="148" y1="74" x2="160" y2="128" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />

            {/* Frame Joint Outlines for crisp cartoon look */}
            <line x1="60" y1="128" x2="108" y2="128" stroke="#C2410C" strokeWidth="1" />
            <line x1="60" y1="128" x2="104" y2="86" stroke="#C2410C" strokeWidth="1" />
            <line x1="104" y1="86" x2="148" y2="78" stroke="#C2410C" strokeWidth="1" />
            <line x1="108" y1="128" x2="148" y2="78" stroke="#C2410C" strokeWidth="1" />
            <line x1="148" y1="74" x2="160" y2="128" stroke="#C2410C" strokeWidth="1" />

            {/* DISTINCTIVE GREEN CURVED HANDLEBAR (Top Right - Matching Vecteezy) */}
            <path
              d="M 148 76 L 144 58 Q 144 52 154 52 L 164 52"
              stroke="#65A30D"
              strokeWidth="5.5"
              fill="none"
              strokeLinecap="round"
            />
            {/* Green Handlebar Grip Tip */}
            <circle cx="164" cy="52" r="3" fill="#4D7C0F" />

            {/* DISTINCTIVE BROWN T-SHAPED SADDLE (Top Left - Matching Vecteezy) */}
            {/* Saddle Seatpost mount */}
            <rect x="101" y="70" width="6" height="8" fill="#3E2723" />
            {/* Curved Brown Saddle with rounded nose and back */}
            <path
              d="M 88 74 Q 84 72 88 66 L 122 66 Q 126 72 122 74 Z"
              fill="#451A03"
              stroke="#2E1202"
              strokeWidth="1.5"
            />

            {/* ORANGE ROUND CHAINRING & PEDAL CRANK (Matching Vecteezy) */}
            <circle cx="108" cy="128" r="14" fill="#EA580C" stroke="#C2410C" strokeWidth="2" />
            <circle cx="108" cy="128" r="4" fill="#292524" />
            {/* Crank Arm */}
            <line x1="108" y1="128" x2="102" y2="145" stroke="#78716C" strokeWidth="3" strokeLinecap="round" />
            {/* Dark Brown Rectangular Pedal */}
            <rect x="94" y="143" width="16" height="5" rx="1.5" fill="#3E2723" stroke="#1C1917" strokeWidth="1" />
          </g>
        );

      // 14. AUTO-RICKSHAW: Authentic Bajaj RE Tuk-Tuk matching other vehicle vector style
      case 'auto_rickshaw':
        return (
          <g>
            {/* INTERIOR SEATS (Visible through door cutouts) */}
            {/* Passenger Rear Bench Seat */}
            <rect
              x="86"
              y="96"
              width="18"
              height="24"
              rx="2"
              fill="#4B5563"
              stroke="#374151"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M 83 96 C 83 89, 107 89, 107 96 Z"
              fill="#9CA3AF"
              stroke="#374151"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Driver Front Seat */}
            <rect
              x="128"
              y="96"
              width="18"
              height="24"
              rx="2"
              fill="#4B5563"
              stroke="#374151"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M 125 96 C 125 89, 149 89, 149 96 Z"
              fill="#9CA3AF"
              stroke="#374151"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* REAR LOWER GREEN TUB (#2BB673) with Rear Wheel Cutout */}
            <path
              d="M 44 78 L 44 118 Q 44 124 51 124 A 17 17 0 0 1 85 124 L 90 124 L 90 98 Q 90 88 80 88 L 80 78 Z"
              fill="#2BB673"
              stroke="#166534"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Rear Panel: Two Signature Yellow Pills */}
            <rect
              x="49"
              y="86"
              width="30"
              height="7.5"
              rx="3.75"
              fill="#F5BA16"
              stroke="#B45309"
              strokeWidth="1.2"
            />
            <rect
              x="49"
              y="98"
              width="30"
              height="7.5"
              rx="3.75"
              fill="#F5BA16"
              stroke="#B45309"
              strokeWidth="1.2"
            />

            {/* Protruding Rear Red Taillight on the left edge */}
            <rect
              x="37"
              y="85"
              width="7"
              height="15"
              rx="3"
              fill="#EF4444"
              stroke="#991B1B"
              strokeWidth="1.2"
            />
            <line
              x1="39.5"
              y1="88"
              x2="39.5"
              y2="97"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* LOWER CENTER PILLAR (Green bottom half) */}
            <rect
              x="114"
              y="78"
              width="10"
              height="46"
              fill="#2BB673"
              stroke="#166534"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* CABIN SILL / FLOORBOARD (Green horizontal threshold under door openings) */}
            <rect
              x="85"
              y="122"
              width="75"
              height="4"
              fill="#2BB673"
              stroke="#166534"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* FRONT GREEN NOSE & COWL */}
            <path
              d="M 156 78 L 176 78 L 176 106 Q 174 116 166 122 L 156 122 Z"
              fill="#2BB673"
              stroke="#166534"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Front Cowl: Horizontal Red Reflector Pill */}
            <rect
              x="158"
              y="85"
              width="15"
              height="7.5"
              rx="3.75"
              fill="#EF4444"
              stroke="#991B1B"
              strokeWidth="1.2"
            />
            <line
              x1="161"
              y1="87.5"
              x2="170"
              y2="87.5"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* FRONT NOSE HEADLIGHT BRACKET & ASSEMBLY */}
            {/* Yellow bracket on front cowl */}
            <path
              d="M 176 80 L 182 80 L 180 106 L 176 106 Z"
              fill="#F5BA16"
              stroke="#B45309"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Black cylindrical headlight housing */}
            <rect
              x="181"
              y="88"
              width="6"
              height="11"
              rx="1.5"
              fill="#1F2937"
              stroke="#374151"
              strokeWidth="1.2"
            />
            {/* Yellow/White front headlight lens */}
            <rect
              x="186"
              y="87"
              width="5.5"
              height="13"
              rx="2.5"
              fill="#FEF08A"
              stroke="#CA8A04"
              strokeWidth="1.2"
            />
            <rect
              x="187.5"
              y="89"
              width="2"
              height="9"
              rx="1"
              fill="#FFFFFF"
              opacity="0.9"
            />

            {/* FRONT CURVED GREEN MUDGUARD (Fender over front wheel) */}
            <path
              d="M 166 120 Q 172 108 184 108 Q 196 108 196 124 L 188 126 Q 186 114 182 114 Q 174 114 170 124 Z"
              fill="#2BB673"
              stroke="#166534"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* WINDSHIELD (Slanted light blue glass with dual white reflection streaks) */}
            <polygon
              points="159,47 166,47 178,74 160,74"
              fill="#8FD1FB"
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon
              points="163,49 165.5,49 173.5,72 171,72"
              fill="#FFFFFF"
              opacity="0.85"
            />
            <polygon
              points="167,49 168.5,49 176.5,72 175,72"
              fill="#FFFFFF"
              opacity="0.85"
            />

            {/* CLASSIC YELLOW CANOPY & ROOF HOOD (#F5BA16) */}
            {/* One continuous path covering the upper rear panel, roof, windshield pillar brow, and upper door frames */}
            <path
              d="M 44 78 L 44 48 Q 44 36 56 36 L 152 36 Q 164 36 168 44 L 180 78 L 156 78 L 156 46 Q 156 46 150 46 L 128 46 Q 124 46 124 50 L 124 78 L 114 78 L 114 50 Q 114 46 110 46 L 86 46 Q 80 46 80 50 L 80 78 Z"
              fill="#F5BA16"
              stroke="#B45309"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* REAR WHEEL (cx=68, cy=132, r=14) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[68px_132px]' : ''}>
              <circle cx="68" cy="132" r="14" fill="#1F2937" stroke="#334155" strokeWidth="1.8" />
              <circle cx="68" cy="132" r="7.5" fill="#9CA3AF" stroke="#4B5563" strokeWidth="1.2" />
              <circle cx="68" cy="132" r="3.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
              {[0, 90, 180, 270].map((deg) => (
                <circle
                  key={deg}
                  cx={68 + 5 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 5 * Math.sin((deg * Math.PI) / 180)}
                  r="1"
                  fill="#1F2937"
                />
              ))}
            </g>

            {/* FRONT WHEEL (cx=182, cy=132, r=14) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[182px_132px]' : ''}>
              <circle cx="182" cy="132" r="14" fill="#1F2937" stroke="#334155" strokeWidth="1.8" />
              <circle cx="182" cy="132" r="7.5" fill="#9CA3AF" stroke="#4B5563" strokeWidth="1.2" />
              <circle cx="182" cy="132" r="3.5" fill="#374151" stroke="#1F2937" strokeWidth="1" />
              {[0, 90, 180, 270].map((deg) => (
                <circle
                  key={deg}
                  cx={182 + 5 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 5 * Math.sin((deg * Math.PI) / 180)}
                  r="1"
                  fill="#1F2937"
                />
              ))}
            </g>
          </g>
        );

      // 15. DIGGER: Kids Construction Excavator (Matching Dreamstime image277122185)
      case 'digger':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="94" ry="4" fill="#000000" opacity="0.18" />

            {/* Turntable Base Ring */}
            <rect x="44" y="118" width="68" height="6" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />

            {/* Bright Yellow Excavator Cab & Engine Body (Kids Style with Rounded Curves) */}
            <path
              d="M 32 118 L 32 76 Q 32 64 44 64 L 78 64 Q 84 64 88 70 L 112 70 Q 118 70 120 78 L 120 118 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Cab Roof Shield */}
            <rect x="74" y="60" width="48" height="6" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />

            {/* Flashing Amber Beacon on Roof */}
            <rect x="90" y="52" width="12" height="9" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="96" cy="56" r="2.5" fill="#FEF08A" />

            {/* Panoramic Rounded Cyan Windows with Reflection */}
            <path
              d="M 80 70 L 114 70 Q 116 70 116 74 L 116 100 Q 116 102 112 102 L 80 102 Z"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
            <line x1="84" y1="98" x2="108" y2="74" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
            <line x1="92" y1="98" x2="112" y2="78" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

            {/* Driver Silhouette in Cab */}
            <circle cx="94" cy="84" r="6" fill="#1E293B" opacity="0.75" />
            <path d="M 86 102 C 86 94 102 94 102 102 Z" fill="#1E293B" opacity="0.75" />

            {/* Heavy Rear Counterweight with Black/Yellow Caution Hazard Stripes */}
            <rect x="32" y="80" width="22" height="38" rx="2" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <polygon points="34,84 44,84 34,94" fill="#EAB308" />
            <polygon points="46,84 52,84 34,102 34,96" fill="#EAB308" />
            <polygon points="52,90 52,96 34,114 34,108" fill="#EAB308" />
            <polygon points="52,102 52,108 42,118 36,118" fill="#EAB308" />

            {/* Vertical Snorkel Exhaust Pipe */}
            <rect x="58" y="52" width="5" height="14" rx="1.5" fill="#1E293B" />
            <ellipse cx="60.5" cy="52" rx="3.5" ry="1.5" fill="#475569" />

            {/* Articulated Hydraulic Two-Piece Boom & Dipper Arm (Dreamstime Style) */}
            {/* Main Boom Arm */}
            <path
              d="M 112 106 L 142 46 L 152 48 L 122 108 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2"
            />
            {/* Chrome Main Hydraulic Ram Cylinder */}
            <line x1="116" y1="112" x2="134" y2="68" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <line x1="122" y1="98" x2="138" y2="64" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />

            {/* Dipper Forearm */}
            <path
              d="M 138 48 L 180 72 L 174 80 L 132 54 Z"
              fill="#FBBF24"
              stroke="#B45309"
              strokeWidth="2"
            />
            {/* Dipper Hydraulic Ram */}
            <line x1="134" y1="44" x2="158" y2="56" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />

            {/* Joint Pivot Rings */}
            <circle cx="116" cy="106" r="4.5" fill="#1E293B" stroke="#FBBF24" strokeWidth="1" />
            <circle cx="142" cy="50" r="4.5" fill="#1E293B" stroke="#FBBF24" strokeWidth="1" />
            <circle cx="176" cy="76" r="4" fill="#1E293B" stroke="#FBBF24" strokeWidth="1" />

            {/* Heavy Dark-Steel Digging Bucket with 4 Sharp Teeth */}
            <g transform="translate(172, 74) rotate(22)">
              <path
                d="M 2 2 Q 28 8 26 32 L 6 30 Q 12 12 -4 4 Z"
                fill="#334155"
                stroke="#0F172A"
                strokeWidth="2"
              />
              {/* 4 Teeth */}
              <polygon points="26,32 30,36 28,30" fill="#E2E8F0" />
              <polygon points="20,31 24,35 22,29" fill="#E2E8F0" />
              <polygon points="14,30 18,34 16,28" fill="#E2E8F0" />
              <polygon points="8,29 12,33 10,27" fill="#E2E8F0" />
            </g>

            {/* CHUNKY KIDS CONSTRUCTION CRAWLER TRACKS (with 5 Yellow Wheels) */}
            <g>
              {/* Continuous Black Tread Band with Rounded End-Caps */}
              <rect x="24" y="122" width="122" height="26" rx="13" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />

              {/* 5 Big Chunky Yellow/Black Internal Wheels/Rollers */}
              {[37, 61, 85, 109, 133].map((tx) => (
                <g key={tx}>
                  <circle cx={tx} cy="135" r="9.5" fill="#FBBF24" stroke="#0F172A" strokeWidth="2" />
                  <circle cx={tx} cy="135" r="4.5" fill="#1E293B" />
                  <circle cx={tx} cy="135" r="1.5" fill="#F8FAFC" />
                </g>
              ))}

              {/* Top & Bottom Ground Gripper Grousers/Teeth */}
              {[30, 44, 58, 72, 86, 100, 114, 128, 138].map((gx) => (
                <g key={gx}>
                  <line x1={gx} y1="120" x2={gx + 2} y2="123" stroke="#0F172A" strokeWidth="2.5" />
                  <line x1={gx} y1="147" x2={gx + 2} y2="150" stroke="#0F172A" strokeWidth="2.5" />
                </g>
              ))}
            </g>
          </g>
        );

      // 16. CRANE TRUCK: Heavy Mobile Telescopic Crane Truck
      case 'crane_truck':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="96" ry="4" fill="#000000" opacity="0.18" />

            {/* Royal Blue Multi-Axle Carrier Truck Body */}
            <path
              d="M 22 128 L 22 96 L 138 96 L 138 64 Q 138 56 148 56 L 180 56 Q 198 56 204 74 L 208 96 L 208 128 Q 208 134 202 134 L 192 134 Q 192 110 168 110 Q 146 110 146 134 L 112 134 Q 112 110 66 110 Q 40 110 40 134 L 24 134 Q 22 134 22 128 Z"
              fill="#2563EB"
              stroke="#1E3A8A"
              strokeWidth="2.5"
            />
            {/* Carrier Driver Window */}
            <path d="M 148 62 L 174 62 L 174 88 L 148 88 Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
            <path d="M 178 62 L 192 62 Q 198 62 202 74 L 204 88 L 178 88 Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />

            {/* Outrigger Stabilizer Pads on Sides */}
            <rect x="18" y="118" width="10" height="18" rx="2" fill="#EAB308" stroke="#713F12" strokeWidth="1.5" />
            <rect x="136" y="118" width="10" height="18" rx="2" fill="#EAB308" stroke="#713F12" strokeWidth="1.5" />

            {/* Crane Turntable Base & Operator Cab */}
            <rect x="34" y="80" width="54" height="24" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <rect x="36" y="82" width="20" height="14" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1" />

            {/* Telescopic Crane Boom (Angled upward at ~32 degrees) */}
            <g transform="translate(60, 90) rotate(-32)">
              <rect x="0" y="-8" width="146" height="16" rx="3" fill="#EAB308" stroke="#713F12" strokeWidth="2" />
              {/* Lattice crossbeams & boom extension marks */}
              {[20, 45, 70, 95, 120].map((lx, i) => (
                <line key={i} x1={lx} y1="-8" x2={lx + 15} y2="8" stroke="#713F12" strokeWidth="1.5" />
              ))}
              {/* Boom Tip Pulley Sheave */}
              <circle cx="146" cy="0" r="6" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            </g>

            {/* Suspended Heavy Wire Rope & Forged Steel Hook */}
            <line x1="184" y1="12" x2="184" y2="76" stroke="#0F172A" strokeWidth="2" strokeDasharray="3 2" />
            <g transform="translate(184, 76)">
              <rect x="-4" y="0" width="8" height="10" rx="2" fill="#F59E0B" />
              <path d="M 0 10 Q 0 22 8 22 Q 16 22 16 14" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </g>

            {/* Triple Axles: Rear 1 & 2 (cx=48, 86, cy=132, r=20), Front (cx=170, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[48px_132px]' : ''}>
              <circle cx="48" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="48" cy="132" r="13" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1.5" />
              <circle cx="48" cy="132" r="6" fill="#E2E8F0" />
            </g>
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[86px_132px]' : ''}>
              <circle cx="86" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="86" cy="132" r="13" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1.5" />
              <circle cx="86" cy="132" r="6" fill="#E2E8F0" />
            </g>
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[170px_132px]' : ''}>
              <circle cx="170" cy="132" r="20" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="170" cy="132" r="13" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1.5" />
              <circle cx="170" cy="132" r="6" fill="#E2E8F0" />
            </g>
          </g>
        );

      // 17. FORKLIFT: Heavy Warehouse Forklift with Mast, Forks & Pallet Crate
      case 'forklift':
        return (
          <g>
            <ellipse cx="110" cy="150" rx="88" ry="4" fill="#000000" opacity="0.18" />

            {/* Industrial Amber Counterbalance Forklift Body */}
            <path
              d="M 38 132 L 38 100 Q 38 88 54 88 L 138 88 L 138 132 Q 138 136 132 136 L 124 136 Q 124 116 104 116 Q 84 116 84 136 L 44 136 Q 38 136 38 132 Z"
              fill="#F59E0B"
              stroke="#78350F"
              strokeWidth="2.5"
            />
            {/* Heavy Cast Iron Rear Counterweight */}
            <path d="M 38 132 L 68 132 L 68 92 L 44 94 Q 38 96 38 102 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />

            {/* Overhead Safety Roll Cage (ROPS/FOPS) */}
            <rect x="68" y="52" width="62" height="44" fill="none" stroke="#1E293B" strokeWidth="3.5" rx="3" />
            <line x1="68" y1="64" x2="130" y2="64" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="68" y1="76" x2="130" y2="76" stroke="#1E293B" strokeWidth="2.5" />

            {/* Steering Wheel with Spinner Knob & Seat */}
            <line x1="116" y1="84" x2="110" y2="72" stroke="#334155" strokeWidth="3" />
            <circle cx="108" cy="70" r="4.5" fill="#0F172A" />
            <rect x="76" y="82" width="18" height="12" rx="3" fill="#0F172A" />

            {/* Vertical Twin I-Beam Lifting Mast */}
            <rect x="140" y="44" width="8" height="88" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="152" y="44" width="8" height="88" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            <line x1="140" y1="72" x2="160" y2="72" stroke="#64748B" strokeWidth="2" />

            {/* Heavy Solid Steel L-Shaped Lifting Forks */}
            <path d="M 152 112 L 152 136 L 210 136" stroke="#475569" strokeWidth="5.5" fill="none" strokeLinecap="square" />

            {/* Wooden Pallet & Warehouse Cargo Crate on Forks */}
            {/* Wooden Pallet */}
            <rect x="160" y="128" width="44" height="6" fill="#D97706" stroke="#78350F" strokeWidth="1" />
            {/* Cardboard Shipping Crate */}
            <rect x="162" y="90" width="40" height="38" rx="2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
            <line x1="162" y1="90" x2="202" y2="128" stroke="#B45309" strokeWidth="1" />
            <line x1="202" y1="90" x2="162" y2="128" stroke="#B45309" strokeWidth="1" />
            <text x="182" y="112" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#78350F">
              FRAGILE
            </text>

            {/* Small Rear Steer Wheel (cx=56, cy=136, r=16) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[56px_136px]' : ''}>
              <circle cx="56" cy="136" r="16" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="56" cy="136" r="10" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
              <circle cx="56" cy="136" r="4" fill="#0F172A" />
            </g>

            {/* Larger Front Drive Wheel (cx=112, cy=134, r=18) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[112px_134px]' : ''}>
              <circle cx="112" cy="134" r="18" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="112" cy="134" r="11" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
              <circle cx="112" cy="134" r="5" fill="#0F172A" />
            </g>
          </g>
        );

      // 18. FEDEX TRUCK: Express Package Delivery Step-Van
      case 'fedex_truck':
        return (
          <g>
            {/* Ground Shadow */}
            <ellipse cx="110" cy="150" rx="92" ry="4" fill="#000000" opacity="0.18" />

            {/* Rear Bumper & Loading Step (Rear on Left) */}
            <rect x="14" y="124" width="10" height="9" rx="1.5" fill="#334155" stroke="#1E293B" strokeWidth="1.5" />
            <line x1="16" y1="127" x2="22" y2="127" stroke="#64748B" strokeWidth="1" />

            {/* Heavy Delivery Chassis Rail */}
            <rect x="22" y="126" width="176" height="6" rx="1" fill="#334155" stroke="#1E293B" strokeWidth="1.2" />

            {/* Step-Van Body: Clean Crisp White with Rounded Roof Corners */}
            <path
              d="M 22 128 L 22 56 Q 22 46 36 46 L 160 46 Q 174 46 182 56 L 194 76 Q 198 84 206 90 L 206 128 Q 206 134 200 134 L 186 134 Q 186 112 164 112 Q 142 112 142 134 L 80 134 Q 80 112 58 112 Q 36 112 36 134 L 26 134 Q 22 134 22 128 Z"
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="2.5"
            />

            {/* Aerodynamic White Cab Roof Cap */}
            <path
              d="M 24 50 L 160 50 Q 172 50 180 58 L 192 76 L 188 78 L 176 60 Q 170 54 158 54 L 24 54 Z"
              fill="#F1F5F9"
            />

            {/* Rear Cargo Roll-Up Door Lines (Left) */}
            <line x1="26" y1="56" x2="26" y2="124" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 3" />
            <rect x="22" y="70" width="4" height="12" rx="1" fill="#DC2626" />

            {/* Signature FedEx Rocker Panel Stripe: Bold Purple & Orange Accent */}
            <rect x="36" y="122" width="44" height="6" fill="#4D148C" />
            <rect x="80" y="122" width="62" height="6" fill="#FF6600" />

            {/* Sliding Cab Driver Door (Middle/Front) */}
            <rect x="120" y="52" width="28" height="78" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="148" y1="50" x2="148" y2="132" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Low Step Entrance Well */}
            <rect x="122" y="124" width="24" height="7" rx="1" fill="#475569" stroke="#1E293B" strokeWidth="1" />
            {/* Door Handle */}
            <rect x="124" y="96" width="3" height="10" rx="1" fill="#334155" />

            {/* Driver Side Sliding Door Window */}
            <rect x="124" y="56" width="20" height="34" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            {/* Window Glass Glint */}
            <line x1="128" y1="84" x2="140" y2="60" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Panoramic Front Windshield */}
            <path
              d="M 152 54 L 172 54 Q 180 54 186 64 L 194 80 L 152 80 Z"
              fill="#BAE6FD"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
            {/* Windshield Reflection */}
            <line x1="158" y1="76" x2="178" y2="58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Black Side View Mirror on Front Pillar */}
            <path d="M 172 72 L 180 72 L 180 84 L 174 84 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1" />
            <line x1="166" y1="76" x2="172" y2="72" stroke="#1E293B" strokeWidth="2" />

            {/* Front Hood Line & Dark Grille */}
            <path d="M 194 80 L 206 88 L 206 102 L 196 102 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
            <rect x="202" y="98" width="5" height="18" rx="1.5" fill="#475569" stroke="#1E293B" strokeWidth="1" />
            <line x1="202" y1="104" x2="207" y2="104" stroke="#94A3B8" strokeWidth="1" />
            <line x1="202" y1="110" x2="207" y2="110" stroke="#94A3B8" strokeWidth="1" />

            {/* Front Headlight & Turn Signal */}
            <rect x="202" y="88" width="5" height="8" rx="1.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
            <rect x="202" y="94" width="5" height="3" rx="0.5" fill="#F97316" />

            {/* Amber Roof Clearance Marker Lights */}
            <circle cx="166" cy="47" r="1.5" fill="#F59E0B" />
            <circle cx="174" cy="49" r="1.5" fill="#F59E0B" />
            <circle cx="182" cy="53" r="1.5" fill="#F59E0B" />

            {/* ICONIC FEDEX LOGO ON WHITE CARGO BODY */}
            <g transform="translate(38, 66)">
              {/* Purple "Fed" */}
              <text
                x="0"
                y="26"
                fontSize="27"
                fontWeight="900"
                fontFamily="'Fredoka', 'Arial Black', Impact, sans-serif"
                fill="#4D148C"
                letterSpacing="-0.5"
              >
                Fed
              </text>
              {/* Vibrant Orange "Ex" */}
              <text
                x="44"
                y="26"
                fontSize="27"
                fontWeight="900"
                fontFamily="'Fredoka', 'Arial Black', Impact, sans-serif"
                fill="#FF6600"
                letterSpacing="-0.5"
              >
                Ex
              </text>
              {/* Small "Express" sub-label */}
              <text
                x="2"
                y="37"
                fontSize="7"
                fontWeight="800"
                fontFamily="sans-serif"
                fill="#64748B"
                letterSpacing="1.5"
              >
                Express
              </text>
              {/* Tiny Orange Accent Dot */}
              <circle cx="48" cy="35" r="1.5" fill="#FF6600" />
            </g>

            {/* Rear Wheels (cx=58, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[58px_132px]' : ''}>
              <circle cx="58" cy="132" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
              <circle cx="58" cy="132" r="13" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="58" cy="132" r="6" fill="#4D148C" stroke="#310D5C" strokeWidth="1" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={58 + 9 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 9 * Math.sin((deg * Math.PI) / 180)}
                  r="1.5"
                  fill="#64748B"
                />
              ))}
            </g>

            {/* Front Steer Wheel (cx=164, cy=132, r=20) */}
            <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[164px_132px]' : ''}>
              <circle cx="164" cy="132" r="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
              <circle cx="164" cy="132" r="13" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="164" cy="132" r="6" fill="#4D148C" stroke="#310D5C" strokeWidth="1" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={164 + 9 * Math.cos((deg * Math.PI) / 180)}
                  cy={132 + 9 * Math.sin((deg * Math.PI) / 180)}
                  r="1.5"
                  fill="#64748B"
                />
              ))}
            </g>
          </g>
        );

      default:
        return null;
    }
  };

  return (
    <div
      onClick={handleClick}
      title={`Click ${vehicle.name}!`}
      className={`relative w-[220px] h-[160px] select-none cursor-pointer group flex flex-col items-center justify-end ${className}`}
    >
      {/* Inner bounce wrapper leaving track transforms undisturbed */}
      <div
        className={`relative w-full h-full flex flex-col items-center justify-end ${
          isBouncing || celebrating ? 'animate-coupling-bounce origin-bottom' : ''
        }`}
      >
        {/* Playful Floating Vehicle Name Badge */}
        <div className="absolute top-1 z-20 flex justify-center items-center pointer-events-auto">
          <div className="px-3 py-0.5 bg-white/95 rounded-full shadow-md border-2 border-amber-300 text-xs font-bold text-amber-950 font-['Fredoka'] tracking-wide">
            {vehicle.name}
          </div>
        </div>

        {/* Clean, authentic vehicle graphic with NO cart couplers and NO cart chassis */}
        <svg
          viewBox="0 0 220 160"
          className="w-full h-full drop-shadow-md relative z-10 pointer-events-none"
        >
          {renderVehicle()}
        </svg>
      </div>
    </div>
  );
};
