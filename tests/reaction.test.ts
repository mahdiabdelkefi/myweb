import { describe, it, expect } from 'vitest'
import { classifyReaction, averageReaction, REACTION_THRESHOLDS } from '../app/utils/reaction'

describe('classifyReaction', () => {
  it('classe les temps selon les seuils', () => {
    expect(classifyReaction(150)).toBe('eclair')
    expect(classifyReaction(220)).toBe('bon')
    expect(classifyReaction(300)).toBe('moyen')
    expect(classifyReaction(500)).toBe('lent')
  })

  it('traite les bornes : la borne haute de chaque niveau est exclue', () => {
    expect(classifyReaction(REACTION_THRESHOLDS.eclair - 1)).toBe('eclair')
    expect(classifyReaction(REACTION_THRESHOLDS.eclair)).toBe('bon')
    expect(classifyReaction(REACTION_THRESHOLDS.bon)).toBe('moyen')
    expect(classifyReaction(REACTION_THRESHOLDS.moyen)).toBe('lent')
  })

  it('refuse les valeurs invalides', () => {
    expect(() => classifyReaction(-1)).toThrow(RangeError)
    expect(() => classifyReaction(Number.NaN)).toThrow(RangeError)
    expect(() => classifyReaction(Number.POSITIVE_INFINITY)).toThrow(RangeError)
  })
})

describe('averageReaction', () => {
  it('calcule la moyenne arrondie à la milliseconde', () => {
    expect(averageReaction([200, 300])).toBe(250)
    expect(averageReaction([100, 200, 200])).toBe(167)
  })

  it('refuse une liste vide', () => {
    expect(() => averageReaction([])).toThrow(RangeError)
  })
})
