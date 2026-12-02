import { describe, expect, it } from 'vitest'
import { OPERATION_LEVELS } from '../lib/account-session'
import { checkDivision, divisionSteps, explainDivision, solveDivision, wrongParts } from './divide'
import { generateAccounts, type Account } from './generate-accounts'

const account = (a: number, b: number): Account => ({ op: 'division', a, b })

describe('divide', () => {
  it('los pasos llegan al cociente y al resto en todas las cuentas', () => {
    for (const level of OPERATION_LEVELS.division) {
      for (let seed = 0; seed < 300; seed++) {
        for (const c of generateAccounts('division', level, seed)) {
          const { quotient, remainder } = solveDivision(c)
          const steps = divisionSteps(c)
          expect(c.b * quotient + remainder).toBe(c.a)
          expect(remainder).toBeLessThan(c.b)
          expect(Number(steps.map((s) => s.digit).join(''))).toBe(quotient)
          expect(steps.every((s) => s.digit <= 9 && s.rest < c.b)).toBe(true)
          expect(steps.at(-1)!.rest).toBe(remainder)
        }
      }
    }
  })

  it('explica una división de un paso', () => {
    expect(explainDivision(account(47, 5))).toEqual([
      '47 entre 5. 5 × 9 = 45, y de 45 a 47 van 2.',
      'Cociente 9 y resto 2. Comprueba: 5 × 9 + 2 = 47.',
    ])
  })

  it('baja cifras y escribe los ceros del cociente', () => {
    expect(explainDivision(account(824, 4))).toEqual([
      '8 entre 4. 4 × 2 = 8, y de 8 a 8 van 0.',
      'Baja el 2: 2 entre 4. 4 × 0 = 0, y de 0 a 2 van 2.',
      'Baja el 4: 24 entre 4. 4 × 6 = 24, y de 24 a 24 van 0.',
      'Cociente 206 y resto 0. Comprueba: 4 × 206 = 824.',
    ])
  })

  it('exige cociente y resto', () => {
    expect(wrongParts(account(47, 5), { quotient: '9', remainder: '2' })).toEqual([])
    expect(wrongParts(account(45, 5), { quotient: '09', remainder: '0' })).toEqual([])
    expect(wrongParts(account(45, 5), { quotient: '9', remainder: '' })).toEqual(['remainder'])
    expect(wrongParts(account(47, 5), { quotient: '8', remainder: '7' })).toEqual(['quotient', 'remainder'])
  })
})

describe('checkDivision', () => {
  it('da por buena la división completa', () => {
    expect(checkDivision(account(47, 5), { quotient: '9', remainder: '2' })).toEqual({ correct: true })
  })

  it('avisa de un resto que no puede ser', () => {
    expect(checkDivision(account(47, 5), { quotient: '8', remainder: '7' }).hint).toBe(
      'El resto tiene que ser menor que 5.',
    )
  })

  it('señala la parte mal', () => {
    expect(checkDivision(account(47, 5), { quotient: '9', remainder: '3' }).hint).toBe('Casi. Revisa el resto.')
    expect(checkDivision(account(47, 5), { quotient: '7', remainder: '3' }).hint).toBe(
      'Casi. Revisa el cociente y el resto.',
    )
  })
})
