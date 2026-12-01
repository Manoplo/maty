// Módulo 2 de 3.º, «Sumas y restas»: ejercicios, corrección y explicaciones.
import type { SubtractionMethod } from '../lib/account-session'
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'
import { checkAccount, explainAccount, generateAccounts } from './generate-accounts'

type Op = 'sum' | 'subtraction'

export type SumsExercise =
  | { kind: 'column'; op: Op; a: number; b: number }
  /** Qué suma comprueba la resta `a − b`. */
  | { kind: 'proof'; a: number; b: number; options: [number, number][] }
  | { kind: 'estimate'; op: Op; a: number; b: number; options: number[] }
  | { kind: 'mental'; op: Op; a: number; b: number }
  | { kind: 'problem'; template: number; a: number; b: number }

export type SumsAnswer = string[] | number

const SIGN = { sum: '+', subtraction: '−' }
const apply = (op: Op, a: number, b: number) => (op === 'sum' ? a + b : a - b)

export const PROBLEMS: { op: Op; text: (a: string, b: string) => string }[] = [
  { op: 'sum', text: (a, b) => `En la biblioteca hay ${a} cuentos y ${b} libros de ciencias. ¿Cuántos libros hay en total?` },
  { op: 'sum', text: (a, b) => `Por la mañana visitan el acuario ${a} personas y por la tarde, ${b}. ¿Cuántas personas van ese día?` },
  { op: 'sum', text: (a, b) => `Un huerto da ${a} fresas en mayo y ${b} en junio. ¿Cuántas fresas da entre los dos meses?` },
  { op: 'subtraction', text: (a, b) => `En un tren viajan ${a} personas. En la estación se bajan ${b}. ¿Cuántas siguen en el tren?` },
  { op: 'subtraction', text: (a, b) => `Un álbum tiene ${a} huecos y ya hay ${b} cromos pegados. ¿Cuántos faltan?` },
  { op: 'subtraction', text: (a, b) => `La montaña A mide ${a} metros y la montaña B, ${b}. ¿Cuántos metros más mide la A?` },
]

/** Redondeo a la centena. */
export const toHundred = (n: number) => Math.round(n / 100) * 100

/** El resultado aproximado que se pide en una estimación. */
export const estimateOf = ({ op, a, b }: { op: Op; a: number; b: number }) => apply(op, toHundred(a), toHundred(b))

function proof(random: Random): SumsExercise {
  const b = random.int(115, 489)
  const a = b + random.int(115, 489)
  const options: [number, number][] = [
    [a - b, b],
    [a, b],
    [a, a - b],
  ]
  return { kind: 'proof', a, b, options: random.shuffle(options) }
}

function estimate(random: Random): SumsExercise {
  const op = random.pick(['sum', 'subtraction'] as const)
  // Con la resta se separan los números para que la estimación nunca sea cero.
  const a = op === 'sum' ? random.int(110, 489) : random.int(520, 940)
  const b = op === 'sum' ? random.int(110, 489) : random.int(110, 390)
  const right = estimateOf({ op, a, b })
  const near = random.shuffle([-200, -100, 100, 200, 300].map((d) => right + d).filter((n) => n > 0))
  return { kind: 'estimate', op, a, b, options: random.shuffle([right, ...near.slice(0, 3)]) }
}

const MENTAL: ((random: Random) => SumsExercise)[] = [
  // Sumar y restar 9.
  (random) => ({ kind: 'mental', op: 'sum', a: random.int(23, 88), b: 9 }),
  (random) => ({ kind: 'mental', op: 'subtraction', a: random.int(23, 98), b: 9 }),
  // Centenas enteras.
  (random) => ({
    kind: 'mental',
    op: 'sum',
    a: random.int(1, 4) * 100 + random.int(1, 9) * 10,
    b: random.int(1, 5) * 100,
  }),
  // Decenas a una centena entera.
  (random) => ({ kind: 'mental', op: 'subtraction', a: random.int(2, 9) * 100, b: random.int(2, 9) * 10 }),
]

function problem(random: Random, op: Op): SumsExercise {
  const template = random.pick(PROBLEMS.flatMap((p, i) => (p.op === op ? [i] : [])))
  const b = random.int(116, 489)
  const a = op === 'sum' ? random.int(116, 489) : b + random.int(105, 489)
  return { kind: 'problem', template, a, b }
}

/** Cuatro cuentas, la prueba, una estimación, dos de cálculo mental y dos problemas. */
export function sumsSeries(seed: number): SumsExercise[] {
  const random = createRandom(seed)
  const columns = (['sum', 'subtraction'] as const).flatMap((op) =>
    generateAccounts(op, 3, seed)
      .slice(0, 2)
      .map(({ a, b }): SumsExercise => ({ kind: 'column', op, a, b })),
  )
  const mental = random.shuffle(MENTAL).slice(0, 2)
  return random.shuffle([
    ...columns,
    proof(random),
    estimate(random),
    ...mental.map((make) => make(random)),
    problem(random, 'sum'),
    problem(random, 'subtraction'),
  ])
}

export const SUMS_GUIDED: { exercise: SumsExercise; hint: string }[] = [
  {
    exercise: { kind: 'column', op: 'sum', a: 348, b: 276 },
    hint: 'Empieza por las unidades. Si salen 10 o más, escribe la última cifra y llévate 1.',
  },
  {
    exercise: { kind: 'column', op: 'subtraction', a: 532, b: 178 },
    hint: 'Empieza por las unidades. Si arriba hay menos que abajo, toca llevarse.',
  },
]

export function sumsPrompt(e: SumsExercise): string {
  switch (e.kind) {
    case 'column':
      return e.op === 'sum' ? 'Haz la suma' : 'Haz la resta'
    case 'proof':
      return `¿Con qué suma compruebas que ${f(e.a)} − ${f(e.b)} = ${f(e.a - e.b)}?`
    case 'estimate':
      return `¿Cuánto es, aproximadamente, ${f(e.a)} ${SIGN[e.op]} ${f(e.b)}?`
    case 'mental':
      return 'Calcula de cabeza'
    case 'problem':
      return 'Resuelve el problema'
  }
}

export function sumsExpected(e: Exclude<SumsExercise, { kind: 'column' }>): number {
  switch (e.kind) {
    case 'proof':
      return e.options.findIndex(([x, y]) => x === e.a - e.b && y === e.b)
    case 'estimate':
      return estimateOf(e)
    case 'mental':
      return apply(e.op, e.a, e.b)
    case 'problem':
      return apply(PROBLEMS[e.template].op, e.a, e.b)
  }
}

function hint(e: Exclude<SumsExercise, { kind: 'column' }>, answer: number): string {
  switch (e.kind) {
    case 'proof':
      return 'Al resultado se le suma lo que se ha quitado: debe salir el número de partida.'
    case 'estimate':
      return 'Redondea cada número a la centena y después calcula.'
    case 'mental':
      if (e.b === 9) return e.op === 'sum' ? 'Suma 10 y quita 1.' : 'Quita 10 y suma 1.'
      return e.b >= 100 ? 'Cuenta solo las centenas: las demás cifras no cambian.' : 'Piensa en decenas.'
    case 'problem': {
      const other = PROBLEMS[e.template].op === 'sum' ? Math.abs(e.a - e.b) : e.a + e.b
      return answer === other ? '¿Sumar o restar? Piensa si el resultado debe ser mayor o menor.' : 'Casi. Revisa la cuenta.'
    }
  }
}

export function sumsCheck(e: SumsExercise, answer: SumsAnswer): { correct: boolean; hint?: string } {
  if (e.kind === 'column') return checkAccount(e, answer as string[])
  const correct = answer === sumsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer as number) }
}

function explainMental(e: { op: Op; a: number; b: number }): string[] {
  const { op, a, b } = e
  const result = apply(op, a, b)
  if (b === 9) {
    const ten = apply(op, a, 10)
    return op === 'sum'
      ? [`Suma 10: ${a} + 10 = ${ten}.`, `Quita 1: ${ten} − 1 = ${result}.`]
      : [`Quita 10: ${a} − 10 = ${ten}.`, `Suma 1: ${ten} + 1 = ${result}.`]
  }
  if (b >= 100) {
    return [`Son ${Math.floor(a / 100)} centenas más ${b / 100}.`, `${f(a)} + ${f(b)} = ${f(result)}.`]
  }
  return [`En decenas: ${a / 10} − ${b / 10} = ${result / 10} decenas.`, `${f(a)} − ${b} = ${f(result)}.`]
}

/** La solución explicada, frase a frase. */
export function sumsSolve(e: SumsExercise, method: SubtractionMethod): string[] {
  switch (e.kind) {
    case 'column':
      return explainAccount(e, method)
    case 'proof':
      return [
        'La prueba de la resta es una suma: resultado más lo que se quita.',
        `${f(e.a - e.b)} + ${f(e.b)} = ${f(e.a)}.`,
      ]
    case 'estimate':
      return [
        `${f(e.a)} está cerca de ${f(toHundred(e.a))}.`,
        `${f(e.b)} está cerca de ${f(toHundred(e.b))}.`,
        `${f(toHundred(e.a))} ${SIGN[e.op]} ${f(toHundred(e.b))} = ${f(estimateOf(e))}.`,
      ]
    case 'mental':
      return explainMental(e)
    case 'problem': {
      const { op } = PROBLEMS[e.template]
      return [
        op === 'sum' ? 'Se juntan dos cantidades: hay que sumar.' : 'Se quita o se compara: hay que restar.',
        `${f(e.a)} ${SIGN[op]} ${f(e.b)} = ${f(apply(op, e.a, e.b))}.`,
      ]
    }
  }
}
