import { describe, expect, it } from 'vitest'
import { LEVELS, OPERATIONS, suggestedLevel, type Level, type Operation } from '../lib/account-session'
import {
  columnsOf,
  explainAccount,
  generateAccounts,
  hasCarry,
  marksFor,
  resultDigits,
  resultOf,
  wrongColumns,
  type Account,
} from './generate-accounts'

const SEEDS = Array.from({ length: 200 }, (_, i) => i * 104_729)
const all = (op: Operation, level: Level) => SEEDS.flatMap((seed) => generateAccounts(op, level, seed))
const digits = (n: number) => String(n).length

describe('generateAccounts', () => {
  it('repite la misma serie con la misma semilla', () => {
    expect(generateAccounts('sum', 3, 5)).toEqual(generateAccounts('sum', 3, 5))
    expect(generateAccounts('sum', 3, 5)).not.toEqual(generateAccounts('sum', 3, 6))
  })

  it.each(OPERATIONS.flatMap((op) => LEVELS.map((level) => [op, level] as const)))(
    '%s, nivel %i: 10 cuentas distintas, enteras y sin resultado negativo',
    (op, level) => {
      for (const seed of SEEDS) {
        const series = generateAccounts(op, level, seed)
        expect(new Set(series.map((c) => `${c.a} ${c.b}`)).size).toBe(10)
        for (const c of series) {
          expect(Number.isInteger(c.a) && Number.isInteger(c.b) && c.a > 0 && c.b > 0).toBe(true)
          expect(resultOf(c)).toBeGreaterThan(0)
        }
      }
    },
  )

  it('nivel 1: no pasa de 20', () => {
    for (const c of all('sum', 1)) expect(c.a + c.b).toBeLessThanOrEqual(20)
    for (const c of all('subtraction', 1)) expect(c.a).toBeLessThanOrEqual(20)
  })

  it('nivel 2: dos cifras sin llevadas', () => {
    for (const c of [...all('sum', 2), ...all('subtraction', 2)]) {
      expect([digits(c.a), digits(c.b)]).toEqual([2, 2])
      expect(hasCarry(c)).toBe(false)
      expect(resultOf(c)).toBeLessThan(100)
    }
  })

  it('nivel 3: de dos a cuatro cifras, siempre con llevadas', () => {
    const accounts = [...all('sum', 3), ...all('subtraction', 3)]
    for (const c of accounts) {
      expect(hasCarry(c)).toBe(true)
      for (const n of [c.a, c.b]) expect([2, 3, 4]).toContain(digits(n))
      expect(resultOf(c)).toBeLessThanOrEqual(9999)
    }
    expect(new Set(accounts.map((c) => digits(c.a)))).toEqual(new Set([2, 3, 4]))
  })

  it('nivel 4: números grandes con llevadas', () => {
    for (const c of [...all('sum', 4), ...all('subtraction', 4)]) {
      expect(hasCarry(c)).toBe(true)
      expect(digits(c.a) + digits(c.b)).toBeGreaterThanOrEqual(9)
      expect(Math.max(c.a, c.b, resultOf(c))).toBeLessThanOrEqual(999_999)
    }
  })

  it('sugiere el nivel del curso sin pasarse del último', () => {
    expect([1, 2, 3, 4, 5, 6].map(suggestedLevel)).toEqual([1, 2, 3, 4, 4, 4])
  })
})

const sum: Account = { op: 'sum', a: 478, b: 56 }
const sub: Account = { op: 'subtraction', a: 402, b: 175 }

describe('corrección', () => {
  it('reparte el resultado en columnas desde las unidades', () => {
    expect(columnsOf(sum)).toBe(4)
    expect(resultDigits(sum)).toEqual(['4', '3', '5', ''])
  })

  it('acepta el resultado, con o sin cero a la izquierda', () => {
    expect(wrongColumns(sum, ['4', '3', '5', ''])).toEqual([])
    expect(wrongColumns(sum, ['4', '3', '5', '0'])).toEqual([])
  })

  it('señala las columnas mal y los huecos', () => {
    expect(wrongColumns(sum, ['4', '2', '5', '1'])).toEqual([1, 3])
    expect(wrongColumns(sum, ['4', '', '5', ''])).toEqual([1])
  })

  it('exige los ceros que forman parte del resultado', () => {
    const round: Account = { op: 'sum', a: 95, b: 5 }
    expect(wrongColumns(round, ['', '', '1'])).toEqual([0, 1])
  })

  it('explica todas las cuentas y su resultado coincide', () => {
    for (const op of OPERATIONS) {
      for (const level of LEVELS) {
        for (const c of all(op, level)) {
          for (const method of ['add-to-subtrahend', 'borrow'] as const) {
            const text = explainAccount(c, method).join(' ')
            expect(text).not.toMatch(/undefined|NaN|-\d/)
            expect(marksFor(c, method)).toHaveLength(columnsOf(c))
          }
        }
      }
    }
  })

  /** La cifra que la explicación manda escribir en cada columna reconstruye el resultado. */
  it.each(['add-to-subtrahend', 'borrow'] as const)('la resta por %s llega al resultado', (method) => {
    for (const c of [...all('subtraction', 3), ...all('subtraction', 4)]) {
      const written = explainAccount(c, method).map((line) => line.match(/(?:van|=) (\d+)\.(?: Llévate 1\.)?$/)![1])
      expect(Number(written.reverse().join(''))).toBe(resultOf(c))
    }
  })
})

describe('anotaciones', () => {
  it('suma: la llevada va en la columna que la recibe', () => {
    expect(marksFor(sum, 'add-to-subtrahend')).toEqual(['', '1', '1', ''])
  })

  it('resta del colegio: se suma 1 abajo', () => {
    expect(marksFor(sub, 'add-to-subtrahend')).toEqual(['', '1', '1'])
    expect(explainAccount(sub, 'add-to-subtrahend')[0]).toBe(
      'Unidades: 5 es mayor que 2, así que usamos 12. De 5 a 12 van 7. Llévate 1.',
    )
  })

  it('resta desagrupando: pasa por un cero', () => {
    expect(marksFor(sub, 'borrow')).toEqual(['12', '9', '3'])
    expect(explainAccount(sub, 'borrow')[1]).toBe(
      'Decenas: Había 0 y hay que prestar 1. Pide 1 a las centenas: ahora son 9. 9 − 7 = 2.',
    )
  })
})
