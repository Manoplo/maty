import { describe, expect, it } from 'vitest'
import { adultQuestion } from './adult-question'

describe('adultQuestion', () => {
  it('pide dos factores de dos cifras sin decenas redondas', () => {
    for (let seed = 0; seed < 500; seed++) {
      const { a, b, answer } = adultQuestion(seed)
      expect(a).toBeGreaterThanOrEqual(33)
      expect(a).toBeLessThanOrEqual(89)
      expect(b).toBeGreaterThanOrEqual(13)
      expect(b).toBeLessThanOrEqual(39)
      expect(a % 10).toBeGreaterThanOrEqual(3)
      expect(b % 10).toBeGreaterThanOrEqual(3)
      expect(answer).toBe(a * b)
    }
  })
})
