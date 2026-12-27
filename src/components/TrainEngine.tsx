import React from 'react';

interface TrainEngineProps {
  isMoving?: boolean;
  isNightMode?: boolean;
  onWhistleClick?: () => void;
  className?: string;
}

export const TrainEngine: React.FC<TrainEngineProps> = ({
  isMoving = false,
  isNightMode = false,
  onWhistleClick,
  className = '',
}) => {
  return (
    <div
      onClick={onWhistleClick}
      title="Click to blow whistle!"
      className={`relative w-[220px] h-[160px] select-none cursor-pointer group ${className}`}
    >
      {/* Precision Anchor at the Smokestack Chimney Rim for Smoke Particles */}
      <div
        id="smokestack-tip"
        className="absolute top-[13.8%] left-[75.5%] w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />

      <svg
        viewBox="0 0 220 160"
        className="w-full h-full drop-shadow-xl"
      >
        {/* Rear Coupler Loop (connecting to 1st cart on the left) */}
        <rect x="0" y="110" width="16" height="8" rx="3" fill="#334155" />
        <circle cx="8" cy="114" r="3" fill="#0F172A" />

        {/* Engine Cabin (Back / Left side) */}
        <rect x="14" y="38" width="68" height="82" rx="6" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
        {/* Cab Curved Roof */}
        <path d="M 10 38 Q 48 30 86 38" stroke="#7F1D1D" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Cab Window */}
        <rect x="26" y="48" width="44" height="34" rx="6" fill="#FEF08A" stroke="#B45309" strokeWidth="2" />
        {/* Window reflection */}
        <path d="M 32 76 L 62 52" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <path d="M 40 78 L 66 58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

        {/* Boiler (Middle to Right) */}
        <rect x="80" y="52" width="102" height="68" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
        {/* Brass Boiler Bands */}
        <line x1="112" y1="52" x2="112" y2="120" stroke="#FBBF24" strokeWidth="3.5" />
        <line x1="146" y1="52" x2="146" y2="120" stroke="#FBBF24" strokeWidth="3.5" />

        {/* Brass Bell / Steam Dome */}
        <path d="M 118 52 C 118 40, 134 40, 134 52 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
        <circle cx="126" cy="42" r="3" fill="#FDE68A" />

        {/* Smokestack / Chimney (Near Front / Right) */}
        <path
          d="M 158 52 L 156 22 L 176 22 L 174 52 Z"
          fill="#1E293B"
          stroke="#0F172A"
          strokeWidth="2.5"
        />
        {/* Smokestack Crown Rim at cx=166, cy=22 */}
        <ellipse cx="166" cy="22" rx="13" ry="5" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />

        {/* Front Boiler Cap (Right end) */}
        <path d="M 180 52 C 196 52, 196 120, 180 120 Z" fill="#991B1B" stroke="#7F1D1D" strokeWidth="2" />

        {/* Glowing Headlight (Far right) */}
        <rect x="188" y="70" width="16" height="20" rx="4" fill="#334155" stroke="#1E293B" strokeWidth="1.5" />
        <ellipse cx="204" cy="80" rx="4" ry="9" fill="#FEF08A" />
        <polygon points="208,72 230,64 230,96 208,88" fill="#FEF08A" opacity={isNightMode ? 0.75 : 0.35} />
        {isNightMode && (
          <polygon points="208,68 280,48 280,112 208,92" fill="#FEF08A" opacity="0.35" />
        )}

        {/* Front Cowcatcher / Grate */}
        <polygon points="182,118 214,136 182,136" fill="#334155" stroke="#0F172A" strokeWidth="2" />
        <line x1="188" y1="122" x2="188" y2="136" stroke="#94A3B8" strokeWidth="2" />
        <line x1="196" y1="126" x2="196" y2="136" stroke="#94A3B8" strokeWidth="2" />
        <line x1="204" y1="130" x2="204" y2="136" stroke="#94A3B8" strokeWidth="2" />

        {/* Underbody Chassis Base */}
        <rect x="10" y="118" width="180" height="12" rx="3" fill="#1E293B" />

        {/* Red Large Wheels (Left, Middle, Right) with bottom at 134 + 18 = 152 */}
        {/* Wheel 1 (Rear) */}
        <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[44px_134px]' : ''}>
          <circle cx="44" cy="134" r="18" fill="#DC2626" stroke="#1E293B" strokeWidth="3" />
          <circle cx="44" cy="134" r="13" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="44" y1="116" x2="44" y2="152" stroke="#FEF08A" strokeWidth="2" />
          <line x1="26" y1="134" x2="62" y2="134" stroke="#FEF08A" strokeWidth="2" />
          <line x1="31" y1="121" x2="57" y2="147" stroke="#FEF08A" strokeWidth="2" />
          <line x1="31" y1="147" x2="57" y2="121" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="44" cy="134" r="5" fill="#1E293B" />
        </g>

        {/* Wheel 2 (Middle) */}
        <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[106px_134px]' : ''}>
          <circle cx="106" cy="134" r="18" fill="#DC2626" stroke="#1E293B" strokeWidth="3" />
          <circle cx="106" cy="134" r="13" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="106" y1="116" x2="106" y2="152" stroke="#FEF08A" strokeWidth="2" />
          <line x1="88" y1="134" x2="124" y2="134" stroke="#FEF08A" strokeWidth="2" />
          <line x1="93" y1="121" x2="119" y2="147" stroke="#FEF08A" strokeWidth="2" />
          <line x1="93" y1="147" x2="119" y2="121" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="106" cy="134" r="5" fill="#1E293B" />
        </g>

        {/* Wheel 3 (Front) */}
        <g className={isMoving ? 'animate-[spin_1.4s_linear_infinite] origin-[166px_134px]' : ''}>
          <circle cx="166" cy="134" r="18" fill="#DC2626" stroke="#1E293B" strokeWidth="3" />
          <circle cx="166" cy="134" r="13" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="166" y1="116" x2="166" y2="152" stroke="#FEF08A" strokeWidth="2" />
          <line x1="148" y1="134" x2="184" y2="134" stroke="#FEF08A" strokeWidth="2" />
          <line x1="153" y1="121" x2="179" y2="147" stroke="#FEF08A" strokeWidth="2" />
          <line x1="153" y1="147" x2="179" y2="121" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="166" cy="134" r="5" fill="#1E293B" />
        </g>

        {/* Drive Connecting Rod */}
        <rect
          x="44"
          y="130"
          width="122"
          height="7"
          rx="3.5"
          fill="#94A3B8"
          stroke="#475569"
          strokeWidth="1.5"
          className={isMoving ? 'animate-[pulse_0.4s_ease-in-out_infinite]' : ''}
        />
        <circle cx="44" cy="133.5" r="3" fill="#0F172A" />
        <circle cx="106" cy="133.5" r="3" fill="#0F172A" />
        <circle cx="166" cy="133.5" r="3" fill="#0F172A" />
      </svg>
    </div>
  );
};
