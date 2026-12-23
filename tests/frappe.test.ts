import { describe, it, expect } from 'vitest'
import {
  forceFromPressure,
  forceFromSpeed,
  isHardHit,
  HARD_HIT_THRESHOLD,
  SPEED_FULL_SCALE,
} from '../app/utils/frappe'

describe('forceFromPressure', () => {
  it('garde la pression telle quelle dans [0, 1]', () => {
    expect(forceFromPressure(0.5)).toBe(0.5)
    expect(forceFromPressure(0)).toBe(0)
    expect(forceFromPressure(1)).toBe(1)
  })

  it('ramène une valeur au-dessus de 1 à 1', () => {
    expect(forceFromPressure(1.4)).toBe(1)
  })

  it('refuse les valeurs invalides', () => {
    expect(() => forceFromPressure(-0.1)).toThrow(RangeError)
    expect(() => forceFromPressure(Number.NaN)).toThrow(RangeError)
  })
})

describe('forceFromSpeed', () => {
  it('convertit la vitesse en force proportionnelle', () => {
    expect(forceFromSpeed(SPEED_FULL_SCALE / 2)).toBeCloseTo(0.5)
  })

  it('plafonne la force à 1 pour les gestes très rapides', () => {
    expect(forceFromSpeed(10)).toBe(1)
  })

  it('vaut 0 pour une souris immobile', () => {
    expect(forceFromSpeed(0)).toBe(0)
  })

  it('refuse une vitesse négative ou invalide', () => {
    expect(() => forceFromSpeed(-1)).toThrow(RangeError)
    expect(() => forceFromSpeed(Number.POSITIVE_INFINITY)).toThrow(RangeError)
  })
})

describe('isHardHit', () => {
  it('considère un coup fort à partir du seuil (inclus)', () => {
    expect(isHardHit(HARD_HIT_THRESHOLD - 0.01)).toBe(false)
    expect(isHardHit(HARD_HIT_THRESHOLD)).toBe(true)
    expect(isHardHit(1)).toBe(true)
  })

  it('refuse une force hors de [0, 1]', () => {
    expect(() => isHardHit(1.2)).toThrow(RangeError)
    expect(() => isHardHit(-0.2)).toThrow(RangeError)
  })
})
