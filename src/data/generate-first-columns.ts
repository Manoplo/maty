// Módulo 4 de 1.º, «Sumas y restas hasta 99»: ejercicios, corrección y explicaciones.
import type { SubtractionMethod } from '../lib/account-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'
import { SERIES } from '../lib/module-session.ts'
import { checkAccount, explainAccount } from './generate-accounts.ts'

type Op = 'sum' | 'subtraction'

export type FirstColumnsExercise =
  | { kind: 'column'; op: Op; a: number; b: number }
  | { kind: 'mental'; op: Op; a: number; b: number }
  | { kind: 'complete'; n: number }
  | { kind: 'swap'; a: number; b: number; options: [number, number][] }
  | { kind: 'problem'; op: Op; template: number; a: number; b: number }

export type FirstColumnsAnswer = string[] | number

const SIGN = { sum: '+', subtraction: '−' }
const apply = (op: Op, a: number, b: number) => (op === 'sum' ? a + b : a - b)

/** Una cuenta con o sin llevada; en la resta, con o sin pedir prestado. */
function column(random: Random, op: Op, carry: boolean): FirstColumnsExercise {
  for (;;) {
    const a = random.int(11, 89)
    const b = random.int(0, 3) === 0 ? random.int(2, 9) : random.int(11, 60)
    const [ua, ub] = [a % 10, b % 10]
    if (op === 'sum') {
      if (a + b > 99 || ua + ub >= 10 !== carry || (Math.floor(a / 10) + Math.floor(b / 10) + (carry ? 1 : 0)) > 9) continue
    } else if (b >= a || (ua < ub) !== carry) continue
    return { kind: 'column', op, a: op === 'sum' ? a : Math.max(a, b), b: op === 'sum' ? b : Math.min(a, b) }
  }
}

const TEMPLATES: { op: Op; text: (a: number, b: number) => string }[] = [
  { op: 'sum', text: (a, b) => `Maty tiene ${a} cromos. Le regalan ${b}. ¿Cuántos cromos tiene ahora?` },
  { op: 'sum', text: (a, b) => `En el estanque hay ${a} peces. Llegan ${b} más. ¿Cuántos peces hay?` },
  { op: 'subtraction', text: (a, b) => `Maty tiene ${a} cromos. Regala ${b}. ¿Cuántos cromos le quedan?` },
  { op: 'subtraction', text: (a, b) => `En el estanque hay ${a} peces. Se van ${b}. ¿Cuántos peces quedan?` },
]

export const problemText = (e: Extract<FirstColumnsExercise, { kind: 'problem' }>) => TEMPLATES[e.template].text(e.a, e.b)

function problem(random: Random, op: Op): FirstColumnsExercise {
  const template = random.pick(TEMPLATES.flatMap((t, i) => (t.op === op ? [i] : [])))
  const b = random.int(5, 40)
  const a = op === 'sum' ? random.int(11, 99 - b) : b + random.int(5, 99 - b)
  return { kind: 'problem', op, template, a, b }
}

function swap(random: Random): FirstColumnsExercise {
  const a = random.int(11, 60)
  const b = random.int(2, 9)
  const options: [number, number][] = [[b, a], [b, a + 1], [b + 1, a]]
  return { kind: 'swap', a, b, options: random.shuffle(options) }
}

/** Cuatro cuentas, dos de cálculo mental, completar la decena, la conmutativa y dos problemas. */
export function firstColumnsSeries(seed: number): FirstColumnsExercise[] {
  const random = createRandom(seed)
  const columns = [
    column(random, 'sum', false),
    column(random, 'sum', true),
    column(random, 'subtraction', false),
    column(random, 'subtraction', true),
  ]
  const mental: FirstColumnsExercise[] = [
    { kind: 'mental', op: 'sum', a: random.int(11, 69), b: random.int(1, 3) * 10 },
    { kind: 'mental', op: 'subtraction', a: random.int(41, 99), b: random.int(1, 3) * 10 },
  ]
  let n = 10
  while (n % 10 === 0) n = random.int(11, 97)
  return random.shuffle([
    ...columns,
    ...mental,
    { kind: 'complete', n } as const,
    swap(random),
    problem(random, 'sum'),
    problem(random, 'subtraction'),
  ]).slice(0, SERIES)
}

export const FIRST_COLUMNS_GUIDED: { exercise: FirstColumnsExercise; hint: string }[] = [
  {
    exercise: { kind: 'column', op: 'sum', a: 24, b: 13 },
    hint: 'Empieza por las unidades, a la derecha: 4 + 3. Después, las decenas.',
  },
  {
    exercise: { kind: 'column', op: 'subtraction', a: 47, b: 23 },
    hint: 'Empieza por las unidades: a 7 le quitas 3. Después, las decenas.',
  },
]

const nextTen = (n: number) => Math.ceil(n / 10) * 10

export function firstColumnsPrompt(e: FirstColumnsExercise): string {
  switch (e.kind) {
    case 'column':
      return e.op === 'sum' ? 'Haz la suma' : 'Haz la resta'
    case 'mental':
      return 'Calcula de cabeza'
    case 'complete':
      return `¿Cuánto falta para llegar al ${nextTen(e.n)}?`
    case 'swap':
      return `¿Qué suma da lo mismo que ${e.a} + ${e.b}?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

export function firstColumnsExpected(e: Exclude<FirstColumnsExercise, { kind: 'column' }>): number {
  switch (e.kind) {
    case 'mental':
    case 'problem':
      return apply(e.op, e.a, e.b)
    case 'complete':
      return nextTen(e.n) - e.n
    case 'swap':
      return e.options.findIndex(([x, y]) => x === e.b && y === e.a)
  }
}

function hint(e: Exclude<FirstColumnsExercise, { kind: 'column' }>): string {
  switch (e.kind) {
    case 'mental':
      return e.op === 'sum' ? 'Solo cambian las decenas: suma decenas.' : 'Solo cambian las decenas: quita decenas.'
    case 'complete':
      return `Cuenta desde el ${e.n} hasta el ${nextTen(e.n)}.`
    case 'swap':
      return 'Busca los mismos dos números, cambiados de sitio.'
    case 'problem':
      return TEMPLATES[e.template].op === 'sum' ? 'Llegan más: hay que sumar.' : 'Se van algunos: hay que restar.'
  }
}

export function firstColumnsCheck(e: FirstColumnsExercise, answer: FirstColumnsAnswer) {
  if (e.kind === 'column') return checkAccount(e, answer as string[])
  const correct = answer === firstColumnsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function firstColumnsSolve(e: FirstColumnsExercise, method: SubtractionMethod): string[] {
  switch (e.kind) {
    case 'column':
      return explainAccount(e, method)
    case 'mental':
      return [
        `${Math.floor(e.a / 10)} decenas ${SIGN[e.op]} ${e.b / 10} decenas = ${Math.floor(apply(e.op, e.a, e.b) / 10)} decenas.`,
        `${e.a} ${SIGN[e.op]} ${e.b} = ${apply(e.op, e.a, e.b)}`,
      ]
    case 'complete':
      return [`Del ${e.n} al ${nextTen(e.n)} faltan ${nextTen(e.n) - e.n}.`, `${e.n} + ${nextTen(e.n) - e.n} = ${nextTen(e.n)}`]
    case 'swap':
      return [`${e.a} + ${e.b} = ${e.b} + ${e.a}`, 'Al sumar, se pueden cambiar de sitio.']
    case 'problem': {
      const { op } = TEMPLATES[e.template]
      return [op === 'sum' ? 'Se juntan: hay que sumar.' : 'Se quitan: hay que restar.', `${e.a} ${SIGN[op]} ${e.b} = ${apply(op, e.a, e.b)}`]
    }
  }
}
