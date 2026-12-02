// Módulo 10 de 3.º, «Capacidad y peso»: ejercicios, corrección y explicaciones.
import { formatNumber } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'

export const MEASURES = ['ml', 'l', 'g', 'kg'] as const
export type Measure = (typeof MEASURES)[number]

export const MEASURE_NAMES: Record<Measure, string> = {
  ml: 'mililitros',
  l: 'litros',
  g: 'gramos',
  kg: 'kilogramos',
}

/** Las dos parejas de unidades: en las dos, la grande son 1.000 de la pequeña. */
const PAIRS: { big: Measure; small: Measure }[] = [
  { big: 'l', small: 'ml' },
  { big: 'kg', small: 'g' },
]
const FACTOR = 1000

/** Cosas que se miden con una unidad que no admite duda. */
const THINGS: Record<Measure, string[]> = {
  ml: ['Una cucharada de jarabe', 'Un vasito de medicina', 'Un chorrito de limón'],
  l: ['Una bañera', 'Un cubo de agua', 'El depósito de un coche'],
  g: ['Una galleta', 'Una moneda', 'Un lápiz'],
  kg: ['Una sandía', 'Un saco de patatas', 'Una persona mayor'],
}

export type Sign = '<' | '=' | '>'

export interface Amount {
  value: number
  unit: Measure
}

export const PROBLEMS = {
  jug: (l: number, ml: number) => `Una jarra tiene ${l} l. Se sirven ${ml} ml. ¿Cuántos mililitros quedan?`,
  bag: (kg: number, g: number) =>
    `En una bolsa hay ${kg} kg de naranjas y ${formatNumber(g)} g de manzanas. ¿Cuántos gramos hay en total?`,
}

export type CapacityExercise =
  /** Una jarra graduada de 1 l con el nivel en `ml`. */
  | { kind: 'jug'; ml: number }
  | { kind: 'unit'; thing: string; answer: Measure }
  | { kind: 'convert'; from: Measure; to: Measure; amount: number }
  | { kind: 'compare'; a: Amount; b: Amount }
  /** Por ejemplo, 2 l y 300 ml: `big` litros o kilos y `small` mililitros o gramos. */
  | { kind: 'compound'; pair: 'capacity' | 'weight'; big: number; small: number }
  | { kind: 'problem'; template: keyof typeof PROBLEMS; a: number; b: number }

export type CapacityAnswer = string | number

const isBig = (unit: Measure) => unit === 'l' || unit === 'kg'
const pairOf = (kind: 'capacity' | 'weight') => PAIRS[kind === 'capacity' ? 0 : 1]

/** `amount` en la unidad pequeña de su pareja. */
const inSmall = ({ value, unit }: Amount) => (isBig(unit) ? value * FACTOR : value)

export function convertTo(amount: number, from: Measure, to: Measure) {
  if (from === to) return amount
  return isBig(from) ? amount * FACTOR : amount / FACTOR
}

/** Sin 0, 500 ni 1.000, que ya están escritos en la jarra. */
const LEVELS = [100, 200, 300, 400, 600, 700, 800, 900]

function compare(random: Random): CapacityExercise {
  const pair = random.pick(PAIRS)
  const big = random.int(1, 4)
  const outcome = random.int(0, 2)
  const small = outcome === 1 ? big * FACTOR : big * FACTOR + (outcome === 0 ? -1 : 1) * random.int(1, 9) * 100
  return { kind: 'compare', a: { value: big, unit: pair.big }, b: { value: small, unit: pair.small } }
}

function problem(random: Random): CapacityExercise {
  return random.int(0, 1)
    ? { kind: 'problem', template: 'jug', a: random.int(1, 3), b: random.int(2, 18) * 50 }
    : { kind: 'problem', template: 'bag', a: random.int(1, 3), b: random.int(2, 18) * 50 }
}

/** Dos jarras, dos unidades, dos cambios a una unidad menor, uno a una mayor, comparar, un compuesto y un problema. */
export function capacitySeries(seed: number): CapacityExercise[] {
  const random = createRandom(seed)
  const [downA, downB] = random.shuffle(PAIRS)
  const [unitA, unitB] = random.shuffle(MEASURES)
  const [levelA, levelB] = random.shuffle(LEVELS)
  const up = random.pick(PAIRS)
  return random.shuffle<CapacityExercise>([
    { kind: 'jug', ml: levelA },
    { kind: 'jug', ml: levelB },
    { kind: 'unit', thing: random.pick(THINGS[unitA]), answer: unitA },
    { kind: 'unit', thing: random.pick(THINGS[unitB]), answer: unitB },
    { kind: 'convert', from: downA.big, to: downA.small, amount: random.int(2, 9) },
    { kind: 'convert', from: downB.big, to: downB.small, amount: random.int(2, 9) },
    { kind: 'convert', from: up.small, to: up.big, amount: random.int(2, 9) * FACTOR },
    compare(random),
    {
      kind: 'compound',
      pair: random.pick(['capacity', 'weight'] as const),
      big: random.int(1, 9),
      small: random.int(1, 19) * 50,
    },
    problem(random),
  ])
}

export const CAPACITY_GUIDED: { exercise: CapacityExercise; hint: string }[] = [
  {
    exercise: { kind: 'jug', ml: 700 },
    hint: 'Cada rayita son 100 ml. Cuenta las rayitas desde el 0, o desde el 500.',
  },
  {
    exercise: { kind: 'convert', from: 'kg', to: 'g', amount: 3 },
    hint: 'Un kilogramo son 1.000 gramos. Pasas a una unidad más pequeña, así que multiplicas.',
  },
]

export function capacityPrompt(e: CapacityExercise): string {
  switch (e.kind) {
    case 'jug':
      return '¿Cuántos mililitros hay en la jarra?'
    case 'unit':
      return `${e.thing}: ¿con qué unidad se mide?`
    case 'convert':
      return `Pasa a ${MEASURE_NAMES[e.to]}`
    case 'compare':
      return 'Compara las dos cantidades'
    case 'compound': {
      const { small } = pairOf(e.pair)
      return `¿Cuántos ${MEASURE_NAMES[small]} son?`
    }
    case 'problem':
      return 'Resuelve el problema'
  }
}

export function capacityExpected(e: CapacityExercise): CapacityAnswer {
  switch (e.kind) {
    case 'jug':
      return e.ml
    case 'unit':
      return e.answer
    case 'convert':
      return convertTo(e.amount, e.from, e.to)
    case 'compare':
      return inSmall(e.a) < inSmall(e.b) ? '<' : inSmall(e.a) > inSmall(e.b) ? '>' : '='
    case 'compound':
      return e.big * FACTOR + e.small
    case 'problem':
      return e.a * FACTOR + (e.template === 'jug' ? -e.b : e.b)
  }
}

function hint(e: CapacityExercise): string {
  switch (e.kind) {
    case 'jug':
      return 'Cada rayita de la jarra son 100 ml. Cuenta desde el 0 o desde el 500.'
    case 'unit':
      return 'Piensa en lo grande o pesado que es: mililitros y gramos para lo pequeño, litros y kilogramos para lo grande.'
    case 'convert':
      return isBig(e.from)
        ? 'Vas a una unidad más pequeña, así que el número tiene que hacerse más grande: multiplica por 1.000.'
        : 'Vas a una unidad más grande, así que el número tiene que hacerse más pequeño: divide entre 1.000.'
    case 'compare':
      return 'Pasa las dos cantidades a la unidad pequeña y compara los números.'
    case 'compound':
      return 'Pasa los litros o kilogramos a la unidad pequeña y suma lo que ya tenías.'
    case 'problem':
      return 'Primero pasa todo a la misma unidad y después resta o suma.'
  }
}

export function capacityCheck(e: CapacityExercise, answer: CapacityAnswer) {
  const correct = answer === capacityExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

const amount = ({ value, unit }: Amount) => `${formatNumber(value)} ${unit}`

/** La solución explicada, frase a frase. */
export function capacitySolve(e: CapacityExercise): string[] {
  const total = formatNumber(Number(capacityExpected(e)))
  switch (e.kind) {
    case 'jug':
      return [`El nivel llega a la rayita ${e.ml / 100}, y cada rayita son 100 ml: ${e.ml} ml.`]
    case 'unit':
      return [`Lo normal es medirlo en ${MEASURE_NAMES[e.answer]} (${e.answer}).`]
    case 'convert':
      return isBig(e.from)
        ? [`1 ${e.from} son 1.000 ${e.to}.`, `${e.amount} × 1.000 = ${total} ${e.to}.`]
        : [`1.000 ${e.from} son 1 ${e.to}.`, `${formatNumber(e.amount)} : 1.000 = ${total} ${e.to}.`]
    case 'compare': {
      const sign = capacityExpected(e)
      const small = formatNumber(inSmall(e.a))
      return [
        `${amount(e.a)} son ${small} ${pairOfUnit(e.a.unit)}.`,
        `${small} ${sign} ${formatNumber(inSmall(e.b))}, así que ${amount(e.a)} ${sign} ${amount(e.b)}.`,
      ]
    }
    case 'compound': {
      const { big, small } = pairOf(e.pair)
      return [
        `${e.big} ${big} son ${formatNumber(e.big * FACTOR)} ${small}.`,
        `${formatNumber(e.big * FACTOR)} + ${e.small} = ${total} ${small}.`,
      ]
    }
    case 'problem':
      return e.template === 'jug'
        ? [`${e.a} l son ${formatNumber(e.a * FACTOR)} ml.`, `${formatNumber(e.a * FACTOR)} − ${e.b} = ${total} ml.`]
        : [`${e.a} kg son ${formatNumber(e.a * FACTOR)} g.`, `${formatNumber(e.a * FACTOR)} + ${e.b} = ${total} g.`]
  }
}

const pairOfUnit = (unit: Measure) => (unit === 'l' || unit === 'ml' ? 'ml' : 'g')
