// Logique pure du jeu « Frappe rim » (sans DOM, donc testable).

// Au-delà de ce seuil (entre 0 et 1), le coup est considéré comme fort.
export const HARD_HIT_THRESHOLD = 0.7

// Vitesse de la souris (en px/ms) qui correspond à une force maximale.
export const SPEED_FULL_SCALE = 2.5

function clamp01(x: number): number {
  return Math.min(1, Math.max(0, x))
}

// Sur tactile ou stylet : la pression réelle du doigt (0 à 1).
export function forceFromPressure(pressure: number): number {
  if (!Number.isFinite(pressure) || pressure < 0) {
    throw new RangeError(`Pression invalide : ${pressure}`)
  }
  return clamp01(pressure)
}

// Sur ordinateur : la force se déduit de la vitesse du geste juste avant le clic.
export function forceFromSpeed(pxPerMs: number): number {
  if (!Number.isFinite(pxPerMs) || pxPerMs < 0) {
    throw new RangeError(`Vitesse invalide : ${pxPerMs}`)
  }
  return clamp01(pxPerMs / SPEED_FULL_SCALE)
}

export function isHardHit(force: number): boolean {
  if (!Number.isFinite(force) || force < 0 || force > 1) {
    throw new RangeError(`Force invalide : ${force}`)
  }
  return force >= HARD_HIT_THRESHOLD
}
