// Módulo 2 de 4.º, «Sumas y restas grandes»: ejercicios, corrección y explicaciones.
import type { SubtractionMethod } from '../lib/account-session'
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'
import { checkAccount, explainAccount, hasCarry, resultDigits } from './generate-accounts'

type Op = 'sum' | 'subtraction'
type Shape = 'a-(b+c)' | '(a+b)-c' | 'a+(b-c)' | 'a-(b-c)'

export type FourthSumsExercise =
  | { kind: 'column'; op: Op; a: number; b: number }
  /** Qué suma comprueba la resta `a − b`. */
  | { kind: 'proof'; a: number; b: number; options: [number, number][] }
  | { kind: 'estimate'; op: Op; a: number; b: number; options: number[] }
  | { kind: 'paren'; shape: Shape; a: number; b: number; c: number }
  | { kind: 'mental'; op: Op; a: number; b: number }
  | { kind: 'problem'; template: number; a: number; b: number; c: number }

export type FourthSumsAnswer = string[] | number

const SIGN = { sum: '+', subtraction: '−' }
const apply = (op: Op, a: number, b: number) => (op === 'sum' ? a + b : a - b)

/** Problemas de dos operaciones: `a`, `b` y `c` se combinan según `ops`. */
export const PROBLEMS: { ops: [Op, Op]; text: (a: string, b: string, c: string) => string }[] = [
  {
    ops: ['sum', 'subtraction'],
    text: (a, b, c) => `Una tienda tiene ${a} cuadernos. Recibe ${b} más y vende ${c}. ¿Cuántos cuadernos le quedan?`,
  },
  {
    ops: ['sum', 'subtraction'],
    text: (a, b, c) => `Ana ahorra ${a} céntimos y su hermano, ${b}. Compran un regalo de ${c} céntimos. ¿Cuánto les sobra?`,
  },
  {
    ops: ['subtraction', 'subtraction'],
    text: (a, b, c) => `Un depósito tiene ${a} litros. Por la mañana se gastan ${b} y por la tarde, ${c}. ¿Cuántos litros quedan?`,
  },
  {
    ops: ['subtraction', 'sum'],
    text: (a, b, c) => `Un autobús sale con ${a} personas. En la primera parada bajan ${b} y suben ${c}. ¿Cuántas personas hay ahora?`,
  },
]

/** El resultado de un problema de dos operaciones. */
export const problemResult = ({ template, a, b, c }: { template: number; a: number; b: number; c: number }) => {
  const [first, second] = PROBLEMS[template].ops
  return apply(second, apply(first, a, b), c)
}

const SHAPE_TEXT: Record<Shape, (a: string, b: string, c: string) => string> = {
  'a-(b+c)': (a, b, c) => `${a} − (${b} + ${c})`,
  '(a+b)-c': (a, b, c) => `(${a} + ${b}) − ${c}`,
  'a+(b-c)': (a, b, c) => `${a} + (${b} − ${c})`,
  'a-(b-c)': (a, b, c) => `${a} − (${b} − ${c})`,
}

export const parenText = (e: { shape: Shape; a: number; b: number; c: number }) =>
  SHAPE_TEXT[e.shape](f(e.a), f(e.b), f(e.c))

export const parenResult = ({ shape, a, b, c }: { shape: Shape; a: number; b: number; c: number }) => {
  switch (shape) {
    case 'a-(b+c)':
      return a - (b + c)
    case '(a+b)-c':
      return a + b - c
    case 'a+(b-c)':
      return a + (b - c)
    case 'a-(b-c)':
      return a - (b - c)
  }
}

/** Redondeo al millar. */
export const toThousand = (n: number) => Math.round(n / 1000) * 1000

export const estimateOf = ({ op, a, b }: { op: Op; a: number; b: number }) => apply(op, toThousand(a), toThousand(b))

/** Cuentas de cuatro y cinco cifras con llevadas; la suma no pasa de 99.999. */
function account(random: Random, op: Op) {
  for (;;) {
    let a = random.int(1000, 99_999)
    let b = random.int(1000, 99_999)
    if (op === 'subtraction' && a < b) [a, b] = [b, a]
    const fits = op === 'sum' ? a + b <= 99_999 : a > b && a >= 10_000
    if (fits && hasCarry({ op, a, b })) return { kind: 'column', op, a, b } as const
  }
}

function proof(random: Random): FourthSumsExercise {
  const b = random.int(1115, 48_999)
  const a = b + random.int(1115, 48_999)
  const options: [number, number][] = [
    [a - b, b],
    [a, b],
    [a, a - b],
  ]
  return { kind: 'proof', a, b, options: random.shuffle(options) }
}

function estimate(random: Random): FourthSumsExercise {
  const op = random.pick(['sum', 'subtraction'] as const)
  // Con la resta se separan los números para que la estimación nunca sea cero.
  const a = op === 'sum' ? random.int(11_100, 48_999) : random.int(52_000, 94_000)
  const b = op === 'sum' ? random.int(11_100, 48_999) : random.int(11_100, 39_000)
  const right = estimateOf({ op, a, b })
  const near = random.shuffle([-40_000, -30_000, -20_000, -10_000, 10_000, 20_000, 30_000, 40_000].map((d) => right + d).filter((n) => n > 0 && n <= 99_000))
  return { kind: 'estimate', op, a, b, options: random.shuffle([right, ...near.slice(0, 3)]) }
}

function paren(random: Random): FourthSumsExercise {
  const shape = random.pick(Object.keys(SHAPE_TEXT) as Shape[])
  const c = random.int(2, 9) * 100
  const b = random.int(2, 9) * 100 + c * (shape.endsWith('(b-c)') ? 1 : 0)
  const a = random.int(30, 90) * 100
  return { kind: 'paren', shape, a, b, c }
}

const MENTAL: ((random: Random) => FourthSumsExercise)[] = [
  // Restar decenas, centenas y millares enteros.
  (random) => ({ kind: 'mental', op: 'subtraction', a: random.int(2000, 9999), b: random.int(1, 9) * 10 }),
  (random) => ({ kind: 'mental', op: 'subtraction', a: random.int(2000, 9999), b: random.int(1, 9) * 100 }),
  (random) => ({ kind: 'mental', op: 'subtraction', a: random.int(21_000, 99_999), b: random.int(1, 9) * 1000 }),
  // Sumar centenas y millares enteros.
  (random) => ({ kind: 'mental', op: 'sum', a: random.int(1000, 8999), b: random.int(1, 9) * 100 }),
  (random) => ({ kind: 'mental', op: 'sum', a: random.int(10_000, 89_999), b: random.int(1, 9) * 1000 }),
]

function problem(random: Random): FourthSumsExercise {
  const template = random.int(0, PROBLEMS.length - 1)
  const [first, second] = PROBLEMS[template].ops
  const b = random.int(11, 45) * 100
  const a = first === 'sum' ? random.int(11, 45) * 100 : random.int(70, 95) * 100
  const c = second === 'sum' ? random.int(11, 45) * 100 : random.int(2, 9) * 100 + random.int(0, 9) * 10
  return { kind: 'problem', template, a, b, c }
}

/** Cuatro cuentas, la prueba, una estimación, un paréntesis, una de cabeza y dos problemas. */
export function fourthSumsSeries(seed: number): FourthSumsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  const unique = (make: () => FourthSumsExercise) => {
    let exercise: FourthSumsExercise
    do exercise = make()
    while (seen.has(JSON.stringify(exercise)))
    seen.add(JSON.stringify(exercise))
    return exercise
  }
  return random.shuffle([
    unique(() => account(random, 'sum')),
    unique(() => account(random, 'sum')),
    unique(() => account(random, 'subtraction')),
    unique(() => account(random, 'subtraction')),
    unique(() => proof(random)),
    unique(() => estimate(random)),
    unique(() => paren(random)),
    unique(() => random.pick(MENTAL)(random)),
    unique(() => problem(random)),
    unique(() => problem(random)),
  ])
}

export const FOURTH_SUMS_GUIDED: { exercise: FourthSumsExercise; hint: string }[] = [
  {
    exercise: { kind: 'column', op: 'sum', a: 27_485, b: 38_746 },
    hint: 'Empieza por las unidades. Si salen 10 o más, escribe la última cifra y llévate 1.',
  },
  {
    exercise: { kind: 'column', op: 'subtraction', a: 52_314, b: 28_769 },
    hint: 'Empieza por las unidades. Si arriba hay menos que abajo, toca llevarse.',
  },
]

export function fourthSumsPrompt(e: FourthSumsExercise): string {
  switch (e.kind) {
    case 'column':
      return e.op === 'sum' ? 'Haz la suma' : 'Haz la resta'
    case 'proof':
      return `¿Con qué suma compruebas que ${f(e.a)} − ${f(e.b)} = ${f(e.a - e.b)}?`
    case 'estimate':
      return `¿Cuánto es, aproximadamente, ${f(e.a)} ${SIGN[e.op]} ${f(e.b)}?`
    case 'paren':
      return 'Calcula, empezando por el paréntesis'
    case 'mental':
      return 'Calcula de cabeza'
    case 'problem':
      return 'Resuelve el problema'
  }
}

/** Lo que se escribe como enunciado: la cuenta de cabeza, el paréntesis o el problema. */
export function fourthSumsStatement(e: FourthSumsExercise): string | null {
  switch (e.kind) {
    case 'mental':
      return `${f(e.a)} ${SIGN[e.op]} ${f(e.b)}`
    case 'paren':
      return parenText(e)
    case 'problem':
      return PROBLEMS[e.template].text(f(e.a), f(e.b), f(e.c))
    default:
      return null
  }
}

export function fourthSumsExpected(e: FourthSumsExercise): FourthSumsAnswer {
  switch (e.kind) {
    case 'column':
      return resultDigits(e)
    case 'proof':
      return e.options.findIndex(([x, y]) => x === e.a - e.b && y === e.b)
    case 'estimate':
      return estimateOf(e)
    case 'paren':
      return parenResult(e)
    case 'mental':
      return apply(e.op, e.a, e.b)
    case 'problem':
      return problemResult(e)
  }
}

function hint(e: Exclude<FourthSumsExercise, { kind: 'column' }>, answer: number): string {
  switch (e.kind) {
    case 'proof':
      return 'Al resultado se le suma lo que se ha quitado: debe salir el número de partida.'
    case 'estimate':
      return 'Redondea cada número al millar y después calcula.'
    case 'paren':
      return 'Primero haz lo que está entre paréntesis y después lo demás.'
    case 'mental':
      return e.b >= 1000
        ? 'Cuenta solo los millares: las demás cifras no cambian.'
        : e.b >= 100
          ? 'Cuenta solo las centenas: las demás cifras no cambian.'
          : 'Piensa en decenas: las demás cifras no cambian.'
    case 'problem':
      return answer > problemResult(e) ? 'Mira qué pasa en cada paso: ¿suben o bajan?' : 'Casi. Revisa las dos cuentas.'
  }
}

export function fourthSumsCheck(e: FourthSumsExercise, answer: FourthSumsAnswer): { correct: boolean; hint?: string } {
  if (e.kind === 'column') return checkAccount(e, answer as string[])
  const correct = answer === fourthSumsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer as number) }
}

const UNIT = (b: number) => (b >= 1000 ? 'millares' : b >= 100 ? 'centenas' : 'decenas')
const SCALE = (b: number) => (b >= 1000 ? 1000 : b >= 100 ? 100 : 10)

function explainMental({ op, a, b }: { op: Op; a: number; b: number }): string[] {
  return [
    `${op === 'sum' ? 'Sumar' : 'Restar'} ${f(b)} es ${op === 'sum' ? 'sumar' : 'restar'} ${b / SCALE(b)} ${UNIT(b)}.`,
    `${f(a)} ${SIGN[op]} ${f(b)} = ${f(apply(op, a, b))}.`,
  ]
}

function explainParen(e: { shape: Shape; a: number; b: number; c: number }): string[] {
  const { shape, a, b, c } = e
  const inside = shape.endsWith('(b+c)') ? b + c : shape.endsWith('(b-c)') ? b - c : a + b
  const text = shape.startsWith('(') ? `${f(a)} + ${f(b)} = ${f(inside)}` : `${shape.endsWith('(b+c)') ? `${f(b)} + ${f(c)}` : `${f(b)} − ${f(c)}`} = ${f(inside)}`
  return [`Primero el paréntesis: ${text}.`, `Después: ${parenText(e)} = ${f(parenResult(e))}.`]
}

/** La solución explicada, frase a frase. */
export function fourthSumsSolve(e: FourthSumsExercise, method: SubtractionMethod): string[] {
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
        `${f(e.a)} está cerca de ${f(toThousand(e.a))}.`,
        `${f(e.b)} está cerca de ${f(toThousand(e.b))}.`,
        `${f(toThousand(e.a))} ${SIGN[e.op]} ${f(toThousand(e.b))} = ${f(estimateOf(e))}.`,
      ]
    case 'paren':
      return explainParen(e)
    case 'mental':
      return explainMental(e)
    case 'problem': {
      const [first, second] = PROBLEMS[e.template].ops
      const middle = apply(first, e.a, e.b)
      return [
        `Primero: ${f(e.a)} ${SIGN[first]} ${f(e.b)} = ${f(middle)}.`,
        `Después: ${f(middle)} ${SIGN[second]} ${f(e.c)} = ${f(problemResult(e))}.`,
      ]
    }
  }
}
