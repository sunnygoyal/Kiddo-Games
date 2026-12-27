/**
 * Smoke Particles Layer
 * Pure standard JavaScript
 */

export function renderSmokeLayer(smokes = []) {
  const puffs = smokes
    .map(
      (smoke) => `
        <div
          class="absolute rounded-full bg-white/80 blur-[2px] transition-all duration-300 ease-out flex items-center justify-center shadow-inner"
          style="left: ${smoke.x}px; top: ${smoke.y}px; width: ${50 * smoke.scale}px; height: ${50 * smoke.scale}px; opacity: ${smoke.opacity}; transform: translate(-50%, -50%);"
        >
          <!-- Inner cloud puff shade -->
          <div
            class="w-3/4 h-3/4 rounded-full bg-slate-100/90"
            style="filter: blur(1px);"
          ></div>
        </div>
      `
    )
    .join('');

  return `
    <div id="smoke-particles-layer" class="absolute inset-0 pointer-events-none overflow-hidden z-20">
      ${puffs}
    </div>
  `;
}
