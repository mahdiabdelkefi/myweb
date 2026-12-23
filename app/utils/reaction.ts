// Logique pure du test de réflexes (sans DOM, donc testable).

export type ReactionLevel = 'eclair' | 'bon' | 'moyen' | 'lent'

// Seuils en millisecondes (choix de départ, faciles à ajuster).
export const REACTION_THRESHOLDS = {
  eclair: 200,
  bon: 250,
  moyen: 350,
} as const

export function classifyReaction(ms: number): ReactionLevel {
  if (!Number.isFinite(ms) || ms < 0) {
    throw new RangeError(`Temps de réaction invalide : ${ms}`)
  }
  if (ms < REACTION_THRESHOLDS.eclair) return 'eclair'
  if (ms < REACTION_THRESHOLDS.bon) return 'bon'
  if (ms < REACTION_THRESHOLDS.moyen) return 'moyen'
  return 'lent'
}

export function averageReaction(times: number[]): number {
  if (times.length === 0) {
    throw new RangeError('Impossible de calculer une moyenne sans essai.')
  }
  const sum = times.reduce((total, t) => total + t, 0)
  return Math.round(sum / times.length)
}
