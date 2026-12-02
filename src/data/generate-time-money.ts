// Módulo 11 de 3.º, «El reloj y el dinero»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'

/** La hora de un reloj de agujas: `hour` de 1 a 12 y `minute` de cinco en cinco. */
export interface Time {
  hour: number
  minute: number
}

export const TIME_UNITS = ['h', 'day', 'week', 'year'] as const
export type TimeUnit = (typeof TIME_UNITS)[number]

/** Cuántas unidades pequeñas caben en cada una, con cómo se escribe cada pareja. */
export const TIME_RATIOS: Record<TimeUnit, { factor: number; one: string; big: string; small: string }> = {
  h: { factor: 60, one: '1 hora', big: 'h', small: 'min' },
  day: { factor: 24, one: '1 día', big: 'días', small: 'h' },
  week: { factor: 7, one: '1 semana', big: 'semanas', small: 'días' },
  year: { factor: 12, one: '1 año', big: 'años', small: 'meses' },
}

/** Monedas de céntimos y de euro, y billetes. */
export const CENT_COINS = [50, 20, 10, 5, 2, 1]
export const EURO_PIECES = [20, 10, 5, 2, 1]

export type TimeMoneyExercise =
  | { kind: 'read-clock'; time: Time; options: string[] }
  | { kind: 'say-time'; time: Time; options: string[] }
  | { kind: 'time-convert'; unit: TimeUnit; amount: number }
  /** Monedas de céntimos; suman menos de un euro. */
  | { kind: 'coins'; pieces: number[] }
  /** Monedas y billetes de euro. */
  | { kind: 'notes'; pieces: number[] }
  /** La vuelta de pagar `pay` algo de `price`; en céntimos si `cents`. */
  | { kind: 'change'; price: number; pay: number; cents: boolean }
  | { kind: 'shopping'; count: number; each: number; pay: number }

export type TimeMoneyAnswer = string | number

const HOUR_NAMES = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once']
const MINUTE_NAMES: Record<number, string> = { 5: 'cinco', 10: 'diez', 15: 'cuarto', 20: 'veinte', 25: 'veinticinco' }

const nextHour = (hour: number) => (hour === 12 ? 1 : hour + 1)
const hourName = (hour: number) => `${hour === 1 ? 'La' : 'Las'} ${HOUR_NAMES[hour % 12]}`

export const digital = ({ hour, minute }: Time) => `${hour}:${String(minute).padStart(2, '0')}`

/** Cómo se dice una hora: «Las tres y cuarto», «Las cuatro menos veinte». */
export function timeWords({ hour, minute }: Time): string {
  if (minute === 0) return `${hourName(hour)} en punto`
  if (minute === 30) return `${hourName(hour)} y media`
  if (minute < 30) return `${hourName(hour)} y ${MINUTE_NAMES[minute]}`
  return `${hourName(nextHour(hour))} menos ${MINUTE_NAMES[60 - minute]}`
}

/** Cada número de la esfera son 5 minutos. */
export const numberOnDial = (minute: number) => (minute === 0 ? 12 : minute / 5)

/** Cuánto suman las piezas. */
export const total = (pieces: number[]) => pieces.reduce((sum, piece) => sum + piece, 0)

/** Horas parecidas que se confunden: las agujas cambiadas, otra hora o otros minutos. */
function lookalikes({ hour, minute }: Time): Time[] {
  return [
    { hour: numberOnDial(minute), minute: (hour % 12) * 5 },
    { hour: nextHour(hour), minute },
    { hour: hour === 1 ? 12 : hour - 1, minute },
    { hour, minute: (minute + 30) % 60 },
    { hour, minute: (minute + 5) % 60 },
  ]
}

/** La correcta y tres parecidas, sin repetir y mezcladas. */
function optionsFor(random: Random, time: Time, show: (time: Time) => string) {
  const right = show(time)
  const wrong = [...new Set(lookalikes(time).map(show))].filter((option) => option !== right)
  return random.shuffle([right, ...random.shuffle(wrong).slice(0, 3)])
}

/** Hay tres tipos de hora: en punto o y media, y cuarto o menos cuarto, y de cinco en cinco. */
const CLASSES = [[0, 30], [15, 45], [5, 10, 20, 25, 35, 40, 50, 55]]

function clockTime(random: Random, kind: number): Time {
  return { hour: random.int(1, 12), minute: random.pick(CLASSES[kind]) }
}

function pieces(random: Random, from: number[], max: number, more: (pieces: number[]) => boolean) {
  for (;;) {
    const picked = Array.from({ length: random.int(3, 5) }, () => random.pick(from)).sort((a, b) => b - a)
    if (total(picked) <= max && more(picked)) return picked
  }
}

function change(random: Random, cents: boolean): TimeMoneyExercise {
  if (cents) return { kind: 'change', price: random.int(1, 19) * 5, pay: 100, cents }
  const pay = random.pick([5, 10, 20])
  return { kind: 'change', price: random.int(Math.floor(pay / 5) + 1, pay - 1), pay, cents }
}

function shopping(random: Random): TimeMoneyExercise {
  const count = random.int(2, 4)
  const each = random.int(2, 6)
  const pay = [10, 20, 50].find((note) => note > count * each) as number
  return { kind: 'shopping', count, each, pay }
}

/** Tres relojes, decir la hora, un cambio de unidad, monedas, billetes, dos vueltas y una compra. */
export function timeMoneySeries(seed: number): TimeMoneyExercise[] {
  const random = createRandom(seed)
  const reads = CLASSES.map((_, kind) => clockTime(random, kind))
  const said = clockTime(random, 2 * random.int(0, 1))
  // La hora que se dice no puede ser una de las que se leen en el reloj.
  while (reads.some((time) => digital(time) === digital(said))) said.hour = nextHour(said.hour)
  return random.shuffle<TimeMoneyExercise>([
    ...reads.map((time): TimeMoneyExercise => ({ kind: 'read-clock', time, options: optionsFor(random, time, digital) })),
    { kind: 'say-time', time: said, options: optionsFor(random, said, timeWords) },
    { kind: 'time-convert', unit: random.pick(TIME_UNITS), amount: random.int(2, 9) },
    { kind: 'coins', pieces: pieces(random, CENT_COINS, 99, (p) => new Set(p).size > 1) },
    { kind: 'notes', pieces: pieces(random, EURO_PIECES, 60, (p) => p.some((n) => n >= 5) && p.some((n) => n <= 2)) },
    change(random, false),
    change(random, true),
    shopping(random),
  ])
}

export const TIME_MONEY_GUIDED: { exercise: TimeMoneyExercise; hint: string }[] = [
  {
    exercise: { kind: 'read-clock', time: { hour: 6, minute: 45 }, options: ['6:45', '9:30', '7:45', '6:15'] },
    hint: 'La corta marca la hora. La larga está en el 9: 9 × 5 = 45 minutos.',
  },
  {
    exercise: { kind: 'change', price: 13, pay: 20, cents: false },
    hint: 'Cuenta hacia arriba desde lo que cuesta hasta lo que pagas. O resta: 20 − 13.',
  },
]

export function timeMoneyPrompt(e: TimeMoneyExercise): string {
  switch (e.kind) {
    case 'read-clock':
      return '¿Qué hora es?'
    case 'say-time':
      return `Son las ${digital(e.time)}: ¿cómo se dice?`
    case 'time-convert':
      return 'Pasa a la unidad pequeña'
    case 'coins':
      return '¿Cuántos céntimos hay?'
    case 'notes':
      return '¿Cuántos euros hay?'
    case 'change':
      return e.cents ? '¿Cuántos céntimos te devuelven?' : '¿Cuántos euros te devuelven?'
    case 'shopping':
      return 'Resuelve el problema'
  }
}

export function timeMoneyExpected(e: TimeMoneyExercise): TimeMoneyAnswer {
  switch (e.kind) {
    case 'read-clock':
      return digital(e.time)
    case 'say-time':
      return timeWords(e.time)
    case 'time-convert':
      return e.amount * TIME_RATIOS[e.unit].factor
    case 'coins':
    case 'notes':
      return total(e.pieces)
    case 'change':
      return e.pay - e.price
    case 'shopping':
      return e.pay - e.count * e.each
  }
}

function hint(e: TimeMoneyExercise): string {
  switch (e.kind) {
    case 'read-clock':
      return 'Primero la aguja corta, que dice la hora. Después la larga: cada número son 5 minutos.'
    case 'say-time':
      return 'Hasta la media hora se dice «y»; después, «menos» y los minutos que faltan para la hora siguiente.'
    case 'time-convert':
      return 'Pasas a una unidad más pequeña, así que el número crece: multiplica.'
    case 'coins':
      return 'Suma las monedas de una en una, empezando por las más grandes.'
    case 'notes':
      return 'Suma los billetes y las monedas de una en una, empezando por los más grandes.'
    case 'change':
      return 'Cuenta hacia arriba desde lo que cuesta hasta lo que pagas, o resta.'
    case 'shopping':
      return 'Primero, lo que cuesta todo junto. Después, la vuelta de lo que pagas.'
  }
}

export function timeMoneyCheck(e: TimeMoneyExercise, answer: TimeMoneyAnswer) {
  const correct = answer === timeMoneyExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function timeMoneySolve(e: TimeMoneyExercise): string[] {
  switch (e.kind) {
    case 'read-clock': {
      const { hour, minute } = e.time
      return [
        `La aguja corta está en el ${hour}.`,
        minute === 0
          ? 'La larga está en el 12: es en punto.'
          : `La larga está en el ${numberOnDial(minute)}: ${numberOnDial(minute)} × 5 = ${minute} minutos.`,
        `Son las ${digital(e.time)}.`,
      ]
    }
    case 'say-time':
      return [
        `${digital(e.time)}: ${timeWords(e.time)}.`,
        e.time.minute > 30
          ? `Faltan ${60 - e.time.minute} minutos para la hora siguiente, por eso se dice «menos».`
          : 'Ha pasado la hora, por eso se dice «y».',
      ]
    case 'time-convert': {
      const { factor, one, small } = TIME_RATIOS[e.unit]
      return [`${one} son ${factor} ${small}.`, `${e.amount} × ${factor} = ${e.amount * factor} ${small}.`]
    }
    case 'coins':
      return [`${e.pieces.join(' + ')} = ${total(e.pieces)} céntimos.`]
    case 'notes':
      return [`${e.pieces.join(' + ')} = ${total(e.pieces)} euros.`]
    case 'change': {
      const unit = e.cents ? 'céntimos' : 'euros'
      return [
        `Desde ${e.price} hasta ${e.pay} hay ${e.pay - e.price} ${unit}.`,
        `${e.pay} − ${e.price} = ${e.pay - e.price}.`,
      ]
    }
    case 'shopping':
      return [
        `${e.count} × ${e.each} = ${e.count * e.each} €.`,
        `${e.pay} − ${e.count * e.each} = ${e.pay - e.count * e.each} €.`,
      ]
  }
}
