import React from 'react';
import { getTrackYPx, getTrackAnglePx } from '../utils/trackCurve';

interface TrackLayerProps {
  trackLengthPercent?: number;
  className?: string;
}

export const TrackLayer: React.FC<TrackLayerProps> = ({
  trackLengthPercent = 100,
  className = '',
}) => {
  // Generate 56 wooden ties along the curve and through tunnel mouths
  const tieCount = 56;
  const ties = React.useMemo(() => {
    return Array.from({ length: tieCount }).map((_, i) => {
      const xPct = (i / (tieCount - 1)) * 104 - 2; // span -2% to 102%
      const x = (xPct / 100) * 1440;
      const y = getTrackYPx(x, 1440, 900, trackLengthPercent);
      const angle = getTrackAnglePx(x, 1440, 900, trackLengthPercent);
      return { x, y, angle };
    });
  }, [trackLengthPercent]);

  // Generate rail path points
  const railSteps = 90;
  const { topRailPath, bottomRailPath, ballastPath } = React.useMemo(() => {
    const generateRailPath = (yOffset: number) => {
      let d = '';
      for (let i = 0; i <= railSteps; i++) {
        const xPct = (i / railSteps) * 104 - 2;
        const x = (xPct / 100) * 1440;
        const y = getTrackYPx(x, 1440, 900, trackLengthPercent) + yOffset;
        if (i === 0) d += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
        else d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d;
    };

    let top = '';
    let bottom = '';
    for (let i = 0; i <= railSteps; i++) {
      const xPct = (i / railSteps) * 104 - 2;
      const x = (xPct / 100) * 1440;
      const y = getTrackYPx(x, 1440, 900, trackLengthPercent);
      const yTop = y - 24;
      const yBottom = y + 26;
      if (i === 0) {
        top += `M ${x.toFixed(1)} ${yTop.toFixed(1)}`;
        bottom = `L ${x.toFixed(1)} ${yBottom.toFixed(1)}` + bottom;
      } else {
        top += ` L ${x.toFixed(1)} ${yTop.toFixed(1)}`;
        bottom = ` L ${x.toFixed(1)} ${yBottom.toFixed(1)}` + bottom;
      }
    }

    return {
      topRailPath: generateRailPath(-10),
      bottomRailPath: generateRailPath(10),
      ballastPath: top + ' ' + bottom + ' Z',
    };
  }, [trackLengthPercent]);

  return (
    <svg
      className={`select-none pointer-events-none ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 1440 900"
    >
      {/* Ballast Gravel Bedding */}
      <path d={ballastPath} fill="#78716C" opacity="0.95" />
      <path d={ballastPath} stroke="#57534E" strokeWidth="2" fill="none" opacity="0.4" />

      {/* Wooden Railroad Ties, rotated precisely perpendicular to track slope */}
      {ties.map((tie, i) => (
        <g
          key={i}
          transform={`translate(${tie.x}, ${tie.y}) rotate(${tie.angle})`}
        >
          <rect
            x="-6.5"
            y="-21"
            width="13"
            height="42"
            rx="2.5"
            fill="#78350F"
            stroke="#451A03"
            strokeWidth="1.2"
          />
          {/* Wooden grain highlights */}
          <line x1="-4" y1="-12" x2="4" y2="-12" stroke="#92400E" strokeWidth="1" />
          <line x1="-4" y1="12" x2="4" y2="12" stroke="#92400E" strokeWidth="1" />
          {/* Steel Tie Plates & Spikes */}
          <rect x="-5" y="-12" width="10" height="4" fill="#334155" />
          <rect x="-5" y="8" width="10" height="4" fill="#334155" />
        </g>
      ))}

      {/* Bottom Rail (with 3D thickness and top shine) */}
      <path d={bottomRailPath} stroke="#1E293B" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d={bottomRailPath} stroke="#94A3B8" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={bottomRailPath} stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.8" />

      {/* Top Rail */}
      <path d={topRailPath} stroke="#1E293B" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d={topRailPath} stroke="#94A3B8" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={topRailPath} stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
};
