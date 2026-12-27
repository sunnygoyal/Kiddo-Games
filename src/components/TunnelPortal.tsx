import React from 'react';

interface TunnelBackProps {
  side: 'left' | 'right';
  widthPx: number;
  trackY: number;
  screenHeight: number;
  trainScale?: number;
}

/**
 * TunnelBack: Rendered behind the track and behind the train (z-[3]).
 * Displays:
 * 1. The dark rounded stone tunnel interior wall cavity and warm glowing lamp.
 * 2. THE BACK WALL EDGE (the far vertical jamb) of the tunnel opening.
 *    Because this is at z-[3], the track (z-[10]) and train (z-15) roll right in FRONT of it!
 * 3. Exact matching rounded mound shoulder profile matching TunnelFront.
 */
export const TunnelBack: React.FC<TunnelBackProps> = ({
  side,
  widthPx,
  trackY,
  screenHeight,
  trainScale = 1.0,
}) => {
  if (widthPx <= 8) return null;

  // Scale factor based on actual train scale and screen size
  const s = Math.max(0.35, Math.min(1.2, trainScale));

  // The tallest train unit reaches ~280px * s above the wheel rail line.
  // We use generous clearance so the train and ALL carts are 100% fully covered!
  const trainMaxHeight = 280 * s;
  const archClearance = Math.max(32, 42 * s);
  const archHeight = trainMaxHeight + archClearance;

  const archPeakY = trackY - archHeight;
  const archSpringY = trackY - archHeight * 0.62;
  const roofThickness = Math.max(42, 58 * s);
  const crestY = archPeakY - roofThickness;
  const baseY = Math.min(screenHeight, trackY + Math.max(30, 45 * s));

  // Snug rounded arch opening
  const desiredArchW = Math.max(54, Math.min(136, 138 * s + 22));
  const archW = Math.min(desiredArchW, widthPx * 0.76);

  // The back wall edge thickness (far side jamb of the tunnel portal)
  const jambW = Math.max(10, Math.min(18, 14 * s));

  const archRight = side === 'left' ? widthPx - jambW : jambW + archW;
  const archLeft = side === 'left' ? widthPx - jambW - archW : jambW;
  const archCenterX = (archLeft + archRight) / 2;

  // Shoulder control points for smooth convex rounded dome curve
  const leftShoulderCpX = archCenterX + (widthPx - archCenterX) * 0.72;
  const leftShoulderCpY = crestY + 4 * s;
  const leftShoulderEndY = crestY + 48 * s;

  const rightShoulderCpX = archCenterX * 0.28;
  const rightShoulderCpY = crestY + 4 * s;
  const rightShoulderStartY = crestY + 48 * s;

  return (
    <div
      className={`absolute top-0 bottom-0 pointer-events-none z-[3] select-none overflow-hidden ${
        side === 'left' ? 'left-0' : 'right-0'
      }`}
      style={{ width: `${widthPx}px` }}
    >
      <svg
        className="w-full h-full"
        viewBox={`0 0 ${widthPx} ${screenHeight}`}
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient
            id={`stone-darkness-${side}`}
            cx={side === 'left' ? '82%' : '18%'}
            cy="52%"
            r="75%"
          >
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#0F172A" stopOpacity="0.99" />
            <stop offset="100%" stopColor="#020617" stopOpacity="1" />
          </radialGradient>

          <radialGradient id={`interior-lamp-${side}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 
          Rounded interior stone vault:
          Curves softly over the top with a smooth rounded dome shoulder!
        */}
        {side === 'left' ? (
          <path
            d={`M 0 ${baseY}
                L 0 ${crestY + 18 * s}
                Q ${widthPx * 0.35} ${crestY - 6 * s} ${archCenterX} ${crestY}
                Q ${leftShoulderCpX} ${leftShoulderCpY} ${widthPx} ${leftShoulderEndY}
                L ${widthPx} ${baseY} Z`}
            fill={`url(#stone-darkness-${side})`}
          />
        ) : (
          <path
            d={`M ${widthPx} ${baseY}
                L ${widthPx} ${crestY + 18 * s}
                Q ${widthPx * 0.65} ${crestY - 6 * s} ${archCenterX} ${crestY}
                Q ${rightShoulderCpX} ${rightShoulderCpY} 0 ${rightShoulderStartY}
                L 0 ${baseY} Z`}
            fill={`url(#stone-darkness-${side})`}
          />
        )}

        {/* Deep Archway Mouth Cavity */}
        <path
          d={`M ${archLeft - 4} ${baseY}
              L ${archLeft - 4} ${archSpringY}
              Q ${archCenterX} ${archPeakY - 8 * s} ${archRight + 4} ${archSpringY}
              L ${archRight + 4} ${baseY} Z`}
          fill="#020617"
          opacity="0.94"
        />

        {/* Soft curving interior masonry shadows */}
        <path
          d={`M 0 ${crestY + 45 * s} Q ${widthPx * 0.5} ${crestY + 40 * s} ${widthPx} ${crestY + 45 * s}`}
          stroke="#090D16"
          strokeWidth="2"
          fill="none"
          strokeDasharray="14,10"
          opacity="0.7"
        />
        <path
          d={`M 0 ${crestY + 80 * s} Q ${widthPx * 0.5} ${crestY + 75 * s} ${widthPx} ${crestY + 80 * s}`}
          stroke="#090D16"
          strokeWidth="2"
          fill="none"
          strokeDasharray="16,12"
          opacity="0.7"
        />

        {/* Warm Glowing Railway Lantern on the back stone interior */}
        {side === 'left' ? (
          <g>
            <circle
              cx={Math.max(16, archLeft - 18 * s)}
              cy={archSpringY}
              r={Math.round(24 * s)}
              fill={`url(#interior-lamp-${side})`}
            />
            <circle
              cx={Math.max(16, archLeft - 18 * s)}
              cy={archSpringY}
              r={Math.max(2.5, 3.5 * s)}
              fill="#FEF08A"
            />
          </g>
        ) : (
          <g>
            <circle
              cx={Math.min(widthPx - 16, archRight + 18 * s)}
              cy={archSpringY}
              r={Math.round(24 * s)}
              fill={`url(#interior-lamp-${side})`}
            />
            <circle
              cx={Math.min(widthPx - 16, archRight + 18 * s)}
              cy={archSpringY}
              r={Math.max(2.5, 3.5 * s)}
              fill="#FEF08A"
            />
          </g>
        )}

        {/* 
          BACK WALL EDGE (RENDERED BEHIND TRACK & BEHIND TRAIN):
          Smoothly connects to the rounded outer shoulder at top and grounds at bottom.
        */}
        {side === 'left' ? (
          <g>
            <path
              d={`M ${archRight} ${baseY}
                  L ${archRight} ${archSpringY}
                  L ${widthPx} ${leftShoulderEndY}
                  L ${widthPx} ${baseY} Z`}
              fill="#334155"
              stroke="#1E293B"
              strokeWidth="2"
            />
            <line
              x1={archRight}
              y1={archSpringY}
              x2={archRight}
              y2={baseY}
              stroke="#0F172A"
              strokeWidth="2.5"
            />
            {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
              const y = archSpringY + (baseY - archSpringY) * ratio;
              return (
                <line
                  key={`bstone-${idx}`}
                  x1={archRight + 1}
                  y1={y}
                  x2={widthPx - 1}
                  y2={y}
                  stroke="#1E293B"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
              );
            })}
          </g>
        ) : (
          <g>
            <path
              d={`M 0 ${baseY}
                  L 0 ${rightShoulderStartY}
                  L ${archLeft} ${archSpringY}
                  L ${archLeft} ${baseY} Z`}
              fill="#334155"
              stroke="#1E293B"
              strokeWidth="2"
            />
            <line
              x1={archLeft}
              y1={archSpringY}
              x2={archLeft}
              y2={baseY}
              stroke="#0F172A"
              strokeWidth="2.5"
            />
            {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
              const y = archSpringY + (baseY - archSpringY) * ratio;
              return (
                <line
                  key={`rbstone-${idx}`}
                  x1={1}
                  y1={y}
                  x2={archLeft - 1}
                  y2={y}
                  stroke="#1E293B"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};

interface TunnelFrontProps {
  side: 'left' | 'right';
  widthPx: number;
  trackY: number;
  screenHeight: number;
  trainScale?: number;
}

/**
 * TunnelFront: Rendered in front of the train (z-[25]).
 * Displays:
 * - Beautiful, organic rounded dome mound shoulder as requested in screenshot
 * - Continuous stone coping ridge flowing smoothly along the entire top and shoulder
 * - Front stone wall face, arch ring, radial voussoirs, keystone, and wooden nameplate
 * - Back wall edge side remains completely open below archSpringY so track and train roll in front!
 */
export const TunnelFront: React.FC<TunnelFrontProps> = ({
  side,
  widthPx,
  trackY,
  screenHeight,
  trainScale = 1.0,
}) => {
  if (widthPx <= 8) return null;

  // Scale factor based on actual train scale and screen size
  const s = Math.max(0.35, Math.min(1.2, trainScale));

  const trainMaxHeight = 280 * s;
  const archClearance = Math.max(32, 42 * s);
  const archHeight = trainMaxHeight + archClearance;

  const archPeakY = trackY - archHeight;
  const archSpringY = trackY - archHeight * 0.62;
  const roofThickness = Math.max(42, 58 * s);
  const crestY = archPeakY - roofThickness;
  const baseY = Math.min(screenHeight, trackY + Math.max(30, 45 * s));

  // Snug rounded arch opening
  const desiredArchW = Math.max(54, Math.min(136, 138 * s + 22));
  const archW = Math.min(desiredArchW, widthPx * 0.76);

  // The back wall edge thickness
  const jambW = Math.max(10, Math.min(18, 14 * s));

  const archRight = side === 'left' ? widthPx - jambW : jambW + archW;
  const archLeft = side === 'left' ? widthPx - jambW - archW : jambW;
  const archCenterX = (archLeft + archRight) / 2;

  // Shoulder control points for smooth convex rounded dome curve
  const leftShoulderCpX = archCenterX + (widthPx - archCenterX) * 0.72;
  const leftShoulderCpY = crestY + 4 * s;
  const leftShoulderEndY = crestY + 48 * s;

  const rightShoulderCpX = archCenterX * 0.28;
  const rightShoulderCpY = crestY + 4 * s;
  const rightShoulderStartY = crestY + 48 * s;

  // Organic rustic stone palette
  const stoneColors = [
    '#52525B', // zinc stone
    '#64748B', // slate stone
    '#475569', // deep slate
    '#57534E', // warm granite
    '#71717A', // light rock
    '#3F3F46', // dark basalt
    '#78716C', // river stone
  ];

  // Generate organic rounded fieldstones for the front tunnel face
  const stones = React.useMemo(() => {
    const list: Array<{
      x: number;
      y: number;
      w: number;
      h: number;
      color: string;
      r: number;
    }> = [];

    const rowBaseHeights = [18, 20, 22, 22, 24, 24, 26, 26, 28, 30];
    let curY = crestY + 16 * s;

    for (let r = 0; r < rowBaseHeights.length && curY + 14 * s < baseY; r++) {
      const h = Math.round(rowBaseHeights[r] * s);
      let curX = side === 'left' ? 4 : archRight + 12 * s;
      const endX = side === 'left' ? archLeft - 8 * s : widthPx - 4;
      const rowOffset = (r % 2) * (8 * s);
      curX += rowOffset;

      let colIdx = 0;
      while (curX + 14 * s < endX) {
        const w = (18 + ((r * 7 + colIdx * 11) % 18)) * s;
        const color = stoneColors[(r * 3 + colIdx * 2) % stoneColors.length];
        list.push({
          x: curX,
          y: curY,
          w: Math.min(w, endX - curX),
          h: Math.max(10, h - 3),
          color,
          r: Math.max(3, Math.round(5 * s)),
        });
        curX += w + 3.5 * s;
        colIdx++;
      }
      curY += h;
    }
    return list;
  }, [widthPx, crestY, archLeft, archRight, side, s, baseY]);

  return (
    <div
      className={`absolute top-0 bottom-0 pointer-events-none z-[25] select-none overflow-hidden drop-shadow-xl ${
        side === 'left' ? 'left-0' : 'right-0'
      }`}
      style={{ width: `${widthPx}px` }}
    >
      <svg
        className="w-full h-full"
        viewBox={`0 0 ${widthPx} ${screenHeight}`}
        preserveAspectRatio="none"
      >
        <defs>
          {/* Natural Stone Gradient */}
          <linearGradient id={`tunnel-rock-base-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="40%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          {/* Curved Keystone Gradient */}
          <linearGradient id={`keystone-rock-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          {/* Brass Railway Lantern Glow */}
          <radialGradient id={`lantern-warm-glow-${side}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {side === 'left' ? (
          /* ==========================================================
             LEFT STONE TUNNEL: Rounded dome shoulder on the top-right
             ========================================================== */
          <g>
            {/* 1. Main Rounded Stone Tunnel Wall Body */}
            <path
              d={`M 0 ${baseY}
                  L 0 ${crestY + 18 * s}
                  Q ${widthPx * 0.35} ${crestY - 6 * s} ${archCenterX} ${crestY}
                  Q ${leftShoulderCpX} ${leftShoulderCpY} ${widthPx} ${leftShoulderEndY}
                  L ${archRight} ${archSpringY}
                  Q ${archCenterX} ${archPeakY} ${archLeft} ${archSpringY}
                  L ${archLeft} ${baseY} Z`}
              fill={`url(#tunnel-rock-base-${side})`}
              stroke="#1E293B"
              strokeWidth={Math.max(2, 2.5 * s)}
            />

            {/* 2. Organic Rounded Fieldstones on the front wall */}
            {stones.map((st, i) => (
              <g key={`lstone-${i}`}>
                <rect
                  x={st.x}
                  y={st.y}
                  width={st.w}
                  height={st.h}
                  rx={st.r}
                  ry={st.r}
                  fill={st.color}
                  stroke="#1E293B"
                  strokeWidth="1.6"
                />
                <path
                  d={`M ${st.x + 3} ${st.y + 2.5} Q ${st.x + st.w / 2} ${st.y + 1.5} ${st.x + st.w - 3} ${st.y + 2.5}`}
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              </g>
            ))}

            {/* 3. Rounded Stone Arch Ring Framing the Opening (front left jamb down to baseY) */}
            <path
              d={`M ${archLeft - 12 * s} ${baseY}
                  L ${archLeft - 12 * s} ${archSpringY + 4 * s}
                  Q ${archCenterX} ${archPeakY - 14 * s} ${archRight} ${archSpringY}
                  Q ${archCenterX} ${archPeakY} ${archLeft} ${archSpringY}
                  L ${archLeft} ${baseY} Z`}
              fill="#475569"
              stroke="#0F172A"
              strokeWidth={Math.max(2, 2.5 * s)}
            />

            {/* Rounded Voussoir Radial Stones around the arch opening */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const t = i / 7;
              const angle = Math.PI * (1 - t);
              const rInner = (archW / 2);
              const rOuter = (archW / 2) + 12 * s;
              const cx = archCenterX;
              const cy = archSpringY;

              const x1 = cx + Math.cos(angle) * rInner;
              const y1 = cy - Math.sin(angle) * (archSpringY - archPeakY);
              const x2 = cx + Math.cos(angle) * rOuter;
              const y2 = cy - Math.sin(angle) * (archSpringY - archPeakY + 12 * s);

              return (
                <line
                  key={`voussoir-${i}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#0F172A"
                  strokeWidth={Math.max(1.8, 2.2 * s)}
                />
              );
            })}

            {/* 4. Rounded Keystone at Center of Arch */}
            <path
              d={`M ${archCenterX - 9 * s} ${archPeakY + 2 * s}
                  Q ${archCenterX} ${archPeakY + 4 * s} ${archCenterX + 9 * s} ${archPeakY + 2 * s}
                  L ${archCenterX + 12 * s} ${archPeakY - 18 * s}
                  Q ${archCenterX} ${archPeakY - 20 * s} ${archCenterX - 12 * s} ${archPeakY - 18 * s} Z`}
              fill="url(#keystone-rock-left)"
              stroke="#0F172A"
              strokeWidth={Math.max(2, 2.5 * s)}
            />
            <circle cx={archCenterX} cy={archPeakY - 8 * s} r={Math.max(2, 3 * s)} fill="#475569" />

            {/* 5. Rounded Stone Coping Along the Curved Mound Roof & Shoulder */}
            <path
              d={`M 0 ${crestY + 16 * s}
                  Q ${widthPx * 0.35} ${crestY - 7 * s} ${archCenterX} ${crestY - 1 * s}
                  Q ${leftShoulderCpX} ${leftShoulderCpY - 1 * s} ${widthPx} ${leftShoulderEndY}`}
              stroke="#94A3B8"
              strokeWidth={Math.max(4, 7 * s)}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M 0 ${crestY + 16 * s}
                  Q ${widthPx * 0.35} ${crestY - 7 * s} ${archCenterX} ${crestY - 1 * s}
                  Q ${leftShoulderCpX} ${leftShoulderCpY - 1 * s} ${widthPx} ${leftShoulderEndY}`}
              stroke="#334155"
              strokeWidth={Math.max(1.4, 1.8 * s)}
              strokeDasharray={`${Math.round(14 * s)},${Math.round(4 * s)}`}
              strokeLinecap="round"
              fill="none"
            />

            {/* Organic Tufts of Moss and Wildflowers on the curved stone ledge */}
            <path
              d={`M ${14 * s} ${crestY + 10 * s} Q ${18 * s} ${crestY + 4 * s} ${22 * s} ${crestY + 10 * s} Q ${26 * s} ${crestY + 5 * s} ${30 * s} ${crestY + 10 * s}`}
              stroke="#16A34A"
              strokeWidth={Math.max(1.8, 2.5 * s)}
              fill="none"
              strokeLinecap="round"
            />
            <circle cx={22 * s} cy={crestY + 5 * s} r={Math.max(1.5, 2 * s)} fill="#FDE047" />

            {/* 6. Rustic Curved Wooden Tunnel Nameplate */}
            <g transform={`translate(${archCenterX}, ${archPeakY - 26 * s}) scale(${Math.max(0.7, s)})`}>
              <rect
                x="-34"
                y="-7.5"
                width="68"
                height="15"
                rx="7.5"
                fill="#FBBF24"
                stroke="#78350F"
                strokeWidth="1.8"
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fontSize="8"
                fontWeight="900"
                fontFamily="'Fredoka', sans-serif"
                fill="#78350F"
                letterSpacing="0.5"
              >
                WEST TUNNEL
              </text>
            </g>

            {/* 7. Rounded Hanging Brass Railway Lantern with Gooseneck Bracket */}
            <g transform={`translate(${archCenterX}, ${archPeakY - 14 * s}) scale(${Math.max(0.65, s)})`}>
              <path d="M 0 -8 Q 6 -4 0 6" stroke="#1E293B" strokeWidth="2.4" fill="none" />
              <circle cx="0" cy="12" r="22" fill={`url(#lantern-warm-glow-${side})`} />
              <rect x="-5" y="6" width="10" height="12" rx="2.5" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
              <rect x="-3" y="8" width="6" height="8" rx="1.5" fill="#FEF08A" />
              <circle cx="0" cy="12" r="2" fill="#F59E0B" />
              <polygon points="-6,6 6,6 0,2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
            </g>
          </g>
        ) : (
          /* ==========================================================
             RIGHT STONE TUNNEL: Rounded dome shoulder on the top-left
             ========================================================== */
          <g>
            {/* 1. Main Rounded Stone Tunnel Wall Body */}
            <path
              d={`M ${archRight} ${baseY}
                  L ${archRight} ${archSpringY}
                  Q ${archCenterX} ${archPeakY} ${archLeft} ${archSpringY}
                  L 0 ${rightShoulderStartY}
                  Q ${rightShoulderCpX} ${rightShoulderCpY} ${archCenterX} ${crestY}
                  Q ${widthPx * 0.65} ${crestY - 6 * s} ${widthPx} ${crestY + 18 * s}
                  L ${widthPx} ${baseY} Z`}
              fill={`url(#tunnel-rock-base-${side})`}
              stroke="#1E293B"
              strokeWidth={Math.max(2, 2.5 * s)}
            />

            {/* 2. Organic Rounded Fieldstones on the front wall */}
            {stones.map((st, i) => (
              <g key={`rstone-${i}`}>
                <rect
                  x={st.x}
                  y={st.y}
                  width={st.w}
                  height={st.h}
                  rx={st.r}
                  ry={st.r}
                  fill={st.color}
                  stroke="#1E293B"
                  strokeWidth="1.6"
                />
                <path
                  d={`M ${st.x + 3} ${st.y + 2.5} Q ${st.x + st.w / 2} ${st.y + 1.5} ${st.x + st.w - 3} ${st.y + 2.5}`}
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              </g>
            ))}

            {/* 3. Rounded Stone Arch Ring Framing the Opening (front right jamb down to baseY) */}
            <path
              d={`M ${archLeft} ${archSpringY}
                  Q ${archCenterX} ${archPeakY - 14 * s} ${archRight + 12 * s} ${archSpringY + 4 * s}
                  L ${archRight + 12 * s} ${baseY}
                  L ${archRight} ${baseY}
                  L ${archRight} ${archSpringY}
                  Q ${archCenterX} ${archPeakY} ${archLeft} ${archSpringY} Z`}
              fill="#475569"
              stroke="#0F172A"
              strokeWidth={Math.max(2, 2.5 * s)}
            />

            {/* Rounded Voussoir Radial Stones around the arch opening */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const t = i / 7;
              const angle = Math.PI * (1 - t);
              const rInner = (archW / 2);
              const rOuter = (archW / 2) + 12 * s;
              const cx = archCenterX;
              const cy = archSpringY;

              const x1 = cx + Math.cos(angle) * rInner;
              const y1 = cy - Math.sin(angle) * (archSpringY - archPeakY);
              const x2 = cx + Math.cos(angle) * rOuter;
              const y2 = cy - Math.sin(angle) * (archSpringY - archPeakY + 12 * s);

              return (
                <line
                  key={`rvoussoir-${i}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#0F172A"
                  strokeWidth={Math.max(1.8, 2.2 * s)}
                />
              );
            })}

            {/* 4. Rounded Keystone at Center of Arch */}
            <path
              d={`M ${archCenterX - 9 * s} ${archPeakY + 2 * s}
                  Q ${archCenterX} ${archPeakY + 4 * s} ${archCenterX + 9 * s} ${archPeakY + 2 * s}
                  L ${archCenterX + 12 * s} ${archPeakY - 18 * s}
                  Q ${archCenterX} ${archPeakY - 20 * s} ${archCenterX - 12 * s} ${archPeakY - 18 * s} Z`}
              fill="url(#keystone-rock-right)"
              stroke="#0F172A"
              strokeWidth={Math.max(2, 2.5 * s)}
            />
            <circle cx={archCenterX} cy={archPeakY - 8 * s} r={Math.max(2, 3 * s)} fill="#475569" />

            {/* 5. Rounded Stone Coping Along the Curved Mound Roof & Shoulder */}
            <path
              d={`M 0 ${rightShoulderStartY}
                  Q ${rightShoulderCpX} ${rightShoulderCpY - 1 * s} ${archCenterX} ${crestY - 1 * s}
                  Q ${widthPx * 0.65} ${crestY - 7 * s} ${widthPx} ${crestY + 16 * s}`}
              stroke="#94A3B8"
              strokeWidth={Math.max(4, 7 * s)}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M 0 ${rightShoulderStartY}
                  Q ${rightShoulderCpX} ${rightShoulderCpY - 1 * s} ${archCenterX} ${crestY - 1 * s}
                  Q ${widthPx * 0.65} ${crestY - 7 * s} ${widthPx} ${crestY + 16 * s}`}
              stroke="#334155"
              strokeWidth={Math.max(1.4, 1.8 * s)}
              strokeDasharray={`${Math.round(14 * s)},${Math.round(4 * s)}`}
              strokeLinecap="round"
              fill="none"
            />

            {/* Organic Tufts of Moss and Wildflowers on the curved stone ledge */}
            <path
              d={`M ${widthPx - 26 * s} ${crestY + 10 * s} Q ${widthPx - 22 * s} ${crestY + 4 * s} ${widthPx - 18 * s} ${crestY + 10 * s} Q ${widthPx - 14 * s} ${crestY + 5 * s} ${widthPx - 10 * s} ${crestY + 10 * s}`}
              stroke="#16A34A"
              strokeWidth={Math.max(1.8, 2.5 * s)}
              fill="none"
              strokeLinecap="round"
            />
            <circle cx={widthPx - 18 * s} cy={crestY + 5 * s} r={Math.max(1.5, 2 * s)} fill="#FDE047" />

            {/* 6. Rustic Curved Wooden Tunnel Nameplate */}
            <g transform={`translate(${archCenterX}, ${archPeakY - 26 * s}) scale(${Math.max(0.7, s)})`}>
              <rect
                x="-34"
                y="-7.5"
                width="68"
                height="15"
                rx="7.5"
                fill="#FBBF24"
                stroke="#78350F"
                strokeWidth="1.8"
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fontSize="8"
                fontWeight="900"
                fontFamily="'Fredoka', sans-serif"
                fill="#78350F"
                letterSpacing="0.5"
              >
                EAST TUNNEL
              </text>
            </g>

            {/* 7. Rounded Hanging Brass Railway Lantern */}
            <g transform={`translate(${archCenterX}, ${archPeakY - 14 * s}) scale(${Math.max(0.65, s)})`}>
              <path d="M 0 -8 Q -6 -4 0 6" stroke="#1E293B" strokeWidth="2.4" fill="none" />
              <circle cx="0" cy="12" r="22" fill={`url(#lantern-warm-glow-${side})`} />
              <rect x="-5" y="6" width="10" height="12" rx="2.5" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
              <rect x="-3" y="8" width="6" height="8" rx="1.5" fill="#FEF08A" />
              <circle cx="0" cy="12" r="2" fill="#F59E0B" />
              <polygon points="-6,6 6,6 0,2" fill="#B45309" stroke="#78350F" strokeWidth="1" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
