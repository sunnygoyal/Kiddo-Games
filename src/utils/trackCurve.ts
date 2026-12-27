/**
 * Shared Track Curve definition.
 * Both the background track SVG and the moving train cars use this function
 * to ensure continuous, pixel-perfect alignment and realistic slope angles.
 */

/**
 * Constant speed definition in pixels-per-second requested by user.
 */
export const TRAIN_SPEED_PX_PER_SEC = 300;

/**
 * Returns the track rail Y position (in percentage 0-100) for a given X percentage.
 * Dips gently in the left-center, then rises smoothly toward the right.
 */
export function getTrackYPercent(xPercent: number): number {
  const t = xPercent / 100;

  // Continuous curve across and slightly beyond screen bounds:
  const dip = Math.sin(t * Math.PI * 1.5) * 5.2;
  const rise = Math.cos(t * Math.PI * 2) * -2.4;
  
  return 76.5 + dip + rise;
}

/**
 * Calculates the track slope angle in degrees at a given X percentage.
 * Positive = tilted downwards to right, Negative = tilted upwards to right.
 */
export function getTrackAngleDeg(xPercent: number, containerWidth = 1200, containerHeight = 800): number {
  const delta = 0.5; // step for numerical derivative
  const x1 = xPercent - delta;
  const x2 = xPercent + delta;

  const y1Percent = getTrackYPercent(x1);
  const y2Percent = getTrackYPercent(x2);

  const px1 = (x1 / 100) * containerWidth;
  const px2 = (x2 / 100) * containerWidth;
  const py1 = (y1Percent / 100) * containerHeight;
  const py2 = (y2Percent / 100) * containerHeight;

  const dx = px2 - px1;
  const dy = py2 - py1;

  const rad = Math.atan2(dy, dx);
  return (rad * 180) / Math.PI;
}

/**
 * Calculates span parameters for the stone tunnels at both ends of the page.
 * When track length is decreased, the stone tunnels extend inward from the edges of the page.
 */
export function getTrackSpanInfo(width: number, trackLengthPercent = 100) {
  const clampedPercent = Math.min(100, Math.max(40, trackLengthPercent));
  const tunnelWidthPx = (width * (100 - clampedPercent)) / 200;
  const leftEntranceX = tunnelWidthPx;
  const rightEntranceX = width - tunnelWidthPx;
  const openTrackWidth = Math.max(1, rightEntranceX - leftEntranceX);
  return {
    clampedPercent,
    tunnelWidthPx,
    leftEntranceX,
    rightEntranceX,
    openTrackWidth,
  };
}

/**
 * Calculates Y in pixels for given X in pixels along the natural landscape curve across the whole page.
 */
export function getTrackYPx(
  xPx: number,
  width: number,
  height: number,
  _trackLengthPercent = 100
): number {
  const xPercent = (xPx / width) * 100;
  return (getTrackYPercent(xPercent) / 100) * height;
}

/**
 * Calculates slope angle in degrees for given X in pixels along the natural landscape curve across the whole page.
 */
export function getTrackAnglePx(
  xPx: number,
  width: number,
  height: number,
  _trackLengthPercent = 100
): number {
  const xPercent = (xPx / width) * 100;
  return getTrackAngleDeg(xPercent, width, height);
}
