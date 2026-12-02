// Módulo 9 de 3.º, «Medir longitudes»: ejercicios, corrección y explicaciones.
import { formatNumber } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'

export const UNITS = ['km', 'm', 'cm', 'mm'] as const
export type Unit = (typeof UNITS)[number]

export const UNIT_NAMES: Record<Unit, string> = {
  km: 'kilómetros',
  m: 'metros',
  cm: 'centímetros',
  mm: 'milímetros',
}

/** Cuántas veces cabe la unidad pequeña en la grande, para cada paso de la escalera. */
const STEPS: { big: Unit; small: Unit; factor: number }[] = [
  { big: 'km', small: 'm', factor: 1000 },
  { big: 'm', small: 'cm', factor: 100 },
  { big: 'cm', small: 'mm', factor: 10 },
]

/** Cosas que se miden con una unidad que no admite duda. */
const THINGS: Record<Unit, string[]> = {
  mm: ['El grosor de una moneda', 'El largo de una hormiga', 'El grosor de una hoja de papel'],
  cm: ['El largo de un lápiz', 'El ancho de tu mano', 'El largo de una goma de borrar'],
  m: ['El largo de la clase', 'El largo de una piscina', 'El largo de un campo de fútbol'],
  km: ['La distancia entre dos ciudades', 'El largo de un río', 'El recorrido de una carrera ciclista'],
}

export type Sign = '<' | '=' | '>'

export interface Length {
  value: number
  unit: Unit
}

export const PROBLEMS = {
  tape: (m: number, cm: number) => `Una cinta mide ${m} m. Se cortan ${cm} cm. ¿Cuántos centímetros quedan?`,
  walk: (km: number, m: number) =>
    `Una excursión camina ${km} km por la mañana y ${formatNumber(m)} m por la tarde. ¿Cuántos metros son en total?`,
}

export type LengthsExercise =
  | { kind: 'measure'; cm: number }
  | { kind: 'unit'; thing: string; answer: Unit }
  /** Pasar `amount` de la unidad `from` a la unidad `to`, que es la de al lado. */
  | { kind: 'convert'; from: Unit; to: Unit; amount: number }
  | { kind: 'compare'; a: Length; b: Length }
  | { kind: 'compound'; m: number; cm: number }
  | { kind: 'problem'; template: keyof typeof PROBLEMS; a: number; b: number }

export type LengthsAnswer = string | number

const rank = (unit: Unit) => UNITS.indexOf(unit)

/** Cuántas unidades pequeñas caben en una grande. */
export function ratio(big: Unit, small: Unit) {
  return STEPS.slice(rank(big), rank(small)).reduce((total, step) => total * step.factor, 1)
}

/** `amount` en la unidad `to`; es exacto si ya se pasa a una unidad más pequeña. */
export const convertTo = (amount: number, from: Unit, to: Unit) =>
  rank(from) <= rank(to) ? amount * ratio(from, to) : amount / ratio(to, from)

const inCm = ({ value, unit }: Length) => convertTo(value, unit, 'cm')

/** A un paso de distancia, de grande a pequeña. */
function convertDown(random: Random, step: (typeof STEPS)[number]): LengthsExercise {
  const max = step.small === 'm' ? 9 : step.small === 'cm' ? 95 : 99
  return { kind: 'convert', from: step.big, to: step.small, amount: random.int(2, max) }
}

/** De pequeña a grande, con una cantidad que se reparte exacta. */
function convertUp(random: Random, step: (typeof STEPS)[number]): LengthsExercise {
  return { kind: 'convert', from: step.small, to: step.big, amount: random.int(2, 9) * step.factor }
}

function compare(random: Random): LengthsExercise {
  const meters = random.int(2, 5)
  const outcome = random.int(0, 2)
  const cm = outcome === 1 ? meters * 100 : meters * 100 + (outcome === 0 ? -1 : 1) * random.int(1, 9) * 10
  return { kind: 'compare', a: { value: meters, unit: 'm' }, b: { value: cm, unit: 'cm' } }
}

function problem(random: Random): LengthsExercise {
  return random.int(0, 1)
    ? { kind: 'problem', template: 'tape', a: random.int(2, 5), b: random.int(2, 19) * 5 }
    : { kind: 'problem', template: 'walk', a: random.int(1, 3), b: random.int(1, 9) * 100 }
}

/** Dos medidas, dos unidades, dos cambios a una unidad menor, uno a una mayor, comparar, un compuesto y un problema. */
export function lengthsSeries(seed: number): LengthsExercise[] {
  const random = createRandom(seed)
  const [downA, downB] = random.shuffle(STEPS)
  const [unitA, unitB] = random.shuffle(UNITS)
  const [lengthA, lengthB] = random.shuffle(Array.from({ length: 13 }, (_, i) => i + 3))
  return random.shuffle<LengthsExercise>([
    { kind: 'measure', cm: lengthA },
    { kind: 'measure', cm: lengthB },
    { kind: 'unit', thing: random.pick(THINGS[unitA]), answer: unitA },
    { kind: 'unit', thing: random.pick(THINGS[unitB]), answer: unitB },
    convertDown(random, downA),
    convertDown(random, downB),
    convertUp(random, random.pick(STEPS)),
    compare(random),
    { kind: 'compound', m: random.int(1, 9), cm: random.int(2, 19) * 5 },
    problem(random),
  ])
}

export const LENGTHS_GUIDED: { exercise: LengthsExercise; hint: string }[] = [
  {
    exercise: { kind: 'measure', cm: 9 },
    hint: 'El objeto empieza en el cero. Mira qué número de la regla queda justo donde acaba.',
  },
  {
    exercise: { kind: 'convert', from: 'm', to: 'cm', amount: 4 },
    hint: 'Un metro son 100 centímetros. Pasas a una unidad más pequeña, así que multiplicas.',
  },
]

export function lengthsPrompt(e: LengthsExercise): string {
  switch (e.kind) {
    case 'measure':
      return '¿Cuánto mide, en centímetros?'
    case 'unit':
      return `${e.thing}: ¿con qué unidad se mide?`
    case 'convert':
      return `Pasa a ${UNIT_NAMES[e.to]}`
    case 'compare':
      return 'Compara las dos longitudes'
    case 'compound':
      return `¿Cuántos centímetros son ${e.m} m y ${e.cm} cm?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

export function lengthsExpected(e: LengthsExercise): LengthsAnswer {
  switch (e.kind) {
    case 'measure':
      return e.cm
    case 'unit':
      return e.answer
    case 'convert':
      return convertTo(e.amount, e.from, e.to)
    case 'compare':
      return inCm(e.a) < inCm(e.b) ? '<' : inCm(e.a) > inCm(e.b) ? '>' : '='
    case 'compound':
      return e.m * 100 + e.cm
    case 'problem':
      return e.template === 'tape' ? e.a * 100 - e.b : e.a * 1000 + e.b
  }
}

function hint(e: LengthsExercise): string {
  switch (e.kind) {
    case 'measure':
      return 'Mira el número de la regla donde acaba el objeto, empezando a contar desde el cero.'
    case 'unit':
      return 'Piensa en lo grande que es: milímetros para lo diminuto, kilómetros para los viajes.'
    case 'convert':
      return rank(e.from) < rank(e.to)
        ? 'Vas a una unidad más pequeña, así que el número tiene que hacerse más grande: multiplica.'
        : 'Vas a una unidad más grande, así que el número tiene que hacerse más pequeño: divide.'
    case 'compare':
      return 'No se pueden comparar así. Pasa las dos a centímetros y compara los números.'
    case 'compound':
      return 'Pasa los metros a centímetros y suma los centímetros que ya tenías.'
    case 'problem':
      return 'Primero pasa todo a la misma unidad y después resta o suma.'
  }
}

export function lengthsCheck(e: LengthsExercise, answer: LengthsAnswer) {
  const correct = answer === lengthsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

const length = ({ value, unit }: Length) => `${formatNumber(value)} ${unit}`

/** La solución explicada, frase a frase. */
export function lengthsSolve(e: LengthsExercise): string[] {
  switch (e.kind) {
    case 'measure':
      return [`El objeto acaba en el ${e.cm}: mide ${e.cm} cm.`]
    case 'unit':
      return [`Lo normal es medirlo en ${UNIT_NAMES[e.answer]} (${e.answer}).`]
    case 'convert': {
      const total = formatNumber(Number(lengthsExpected(e)))
      const step = formatNumber(rank(e.from) < rank(e.to) ? ratio(e.from, e.to) : ratio(e.to, e.from))
      return rank(e.from) < rank(e.to)
        ? [`1 ${e.from} son ${step} ${e.to}.`, `${e.amount} × ${step} = ${total} ${e.to}.`]
        : [`${step} ${e.from} son 1 ${e.to}.`, `${formatNumber(e.amount)} : ${step} = ${total} ${e.to}.`]
    }
    case 'compare': {
      const sign = lengthsExpected(e)
      return [`${length(e.a)} son ${inCm(e.a)} cm.`, `${inCm(e.a)} ${sign} ${inCm(e.b)}, así que ${length(e.a)} ${sign} ${length(e.b)}.`]
    }
    case 'compound':
      return [`${e.m} m son ${e.m * 100} cm.`, `${e.m * 100} + ${e.cm} = ${e.m * 100 + e.cm} cm.`]
    case 'problem':
      return e.template === 'tape'
        ? [`${e.a} m son ${e.a * 100} cm.`, `${e.a * 100} − ${e.b} = ${lengthsExpected(e)} cm.`]
        : [`${e.a} km son ${formatNumber(e.a * 1000)} m.`, `${formatNumber(e.a * 1000)} + ${formatNumber(e.b)} = ${formatNumber(Number(lengthsExpected(e)))} m.`]
  }
}
