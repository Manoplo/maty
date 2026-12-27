// Módulo 10 de 4.º, «La medida del tiempo»: ejercicios, corrección y explicaciones.
import { toRoman } from '../lib/roman'
import { createRandom, type Random } from '../lib/random-seed'
import { digital, timeWords, type Time } from './generate-time-money'

export const MONTHS = [
  { name: 'enero', days: 31 },
  { name: 'febrero', days: 28 },
  { name: 'marzo', days: 31 },
  { name: 'abril', days: 30 },
  { name: 'mayo', days: 31 },
  { name: 'junio', days: 30 },
  { name: 'julio', days: 31 },
  { name: 'agosto', days: 31 },
  { name: 'septiembre', days: 30 },
  { name: 'octubre', days: 31 },
  { name: 'noviembre', days: 30 },
  { name: 'diciembre', days: 31 },
]

/** Las unidades de tiempo largas, con cuántas unidades pequeñas son. */
export const LONG_UNITS = [
  { name: 'trimestre', amount: 3, of: 'meses' },
  { name: 'semestre', amount: 6, of: 'meses' },
  { name: 'lustro', amount: 5, of: 'años' },
  { name: 'década', amount: 10, of: 'años' },
  { name: 'siglo', amount: 100, of: 'años' },
  { name: 'milenio', amount: 1000, of: 'años' },
] as const

export const CONVERSIONS = [
  { from: 'días', to: 'horas', factor: 24 },
  { from: 'horas', to: 'minutos', factor: 60 },
  { from: 'minutos', to: 'segundos', factor: 60 },
  { from: 'semanas', to: 'días', factor: 7 },
] as const

export type FourthTimeExercise =
  | { kind: 'read-clock'; time: Time; options: string[] }
  /** Una hora de 24 horas pasada a la de 12 con a. m. o p. m. */
  | { kind: 'am-pm'; hour: number; minute: number; options: string[] }
  | { kind: 'convert'; conversion: number; amount: number }
  | { kind: 'to-simple'; hours: number; minutes: number }
  | { kind: 'to-complex'; total: number; options: string[] }
  | { kind: 'interval'; start: number; duration: number }
  | { kind: 'leap'; year: number }
  | { kind: 'month'; month: number; leapYear: boolean }
  | { kind: 'long-unit'; unit: number; options: number[] }
  | { kind: 'century'; year: number; options: string[] }

export type FourthTimeAnswer = string | number

export const isLeap = (year: number) => year % 4 === 0

/** Minutos desde la medianoche → «17:45». */
export const clockText = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`

export const centuryOf = (year: number) => Math.floor((year - 1) / 100) + 1

const meridiem = (hour: number) => (hour < 12 ? 'a. m.' : 'p. m.')
const twelve = (hour: number) => ((hour + 11) % 12) + 1
const at12 = (hour: number, minute: number) => `${twelve(hour)}:${String(minute).padStart(2, '0')} ${meridiem(hour)}`
const complex = (total: number) => `${Math.floor(total / 60)} h ${total % 60} min`

const unique = (items: string[], count: number) => [...new Set(items)].slice(0, count)

function readClock(random: Random): FourthTimeExercise {
  const time = { hour: random.int(1, 12), minute: random.int(1, 11) * 5 }
  // Los despistes típicos: las agujas cambiadas y la hora de al lado.
  const options = unique(
    [
      digital(time),
      digital({ hour: time.minute / 5 || 12, minute: time.hour === 12 ? 0 : time.hour * 5 }),
      digital({ hour: (time.hour % 12) + 1, minute: time.minute }),
      digital({ hour: time.hour, minute: (time.minute + 30) % 60 }),
      digital({ hour: time.hour, minute: (time.minute + 5) % 60 }),
    ],
    4,
  )
  return { kind: 'read-clock', time, options: random.shuffle(options) }
}

function amPm(random: Random): FourthTimeExercise {
  const hour = random.pick([random.int(1, 11), random.int(13, 23)])
  const minute = random.int(0, 11) * 5
  const other = hour < 12 ? 'p. m.' : 'a. m.'
  const options = unique(
    [
      at12(hour, minute),
      `${twelve(hour)}:${String(minute).padStart(2, '0')} ${other}`,
      `${(twelve(hour) % 12) + 1}:${String(minute).padStart(2, '0')} ${meridiem(hour)}`,
      `${((twelve(hour) + 8) % 12) + 1}:${String(minute).padStart(2, '0')} ${meridiem(hour)}`,
    ],
    4,
  )
  return { kind: 'am-pm', hour, minute, options: random.shuffle(options) }
}

function toComplex(random: Random): FourthTimeExercise {
  const total = random.int(2, 4) * 60 + random.int(1, 11) * 5
  const [h, m] = [Math.floor(total / 60), total % 60]
  const options = unique(
    [complex(total), `${h + 1} h ${m} min`, `${h} h ${(m + 30) % 60} min`, `${m} h ${h} min`, `${h} h ${m + 10} min`],
    4,
  )
  return { kind: 'to-complex', total, options: random.shuffle(options) }
}

function century(random: Random): FourthTimeExercise {
  const year = random.int(1001, 2099)
  const c = centuryOf(year)
  // El error típico es redondear el año a la centena.
  const options = unique([toRoman(c), toRoman(c - 1), toRoman(c + 1), toRoman(c + 2), toRoman(c - 2)], 4)
  return { kind: 'century', year, options: random.shuffle(options) }
}

function longUnit(random: Random): FourthTimeExercise {
  const unit = random.int(0, LONG_UNITS.length - 1)
  const pool = LONG_UNITS[unit].of === 'meses' ? [3, 6, 12, 2] : [5, 10, 100, 1000]
  return { kind: 'long-unit', unit, options: random.shuffle(pool) }
}

const MAKERS: ((random: Random) => FourthTimeExercise)[] = [
  readClock,
  amPm,
  (random) => ({ kind: 'convert', conversion: random.int(0, CONVERSIONS.length - 1), amount: random.int(2, 9) }),
  (random) => ({ kind: 'to-simple', hours: random.int(1, 5), minutes: random.int(1, 11) * 5 }),
  toComplex,
  (random) => ({ kind: 'interval', start: random.int(8, 20) * 60 + random.int(0, 11) * 5, duration: random.int(5, 35) * 5 }),
  (random) => ({ kind: 'leap', year: random.pick([random.int(1925, 2095), random.int(1925, 2095)]) }),
  (random) => ({ kind: 'month', month: random.int(0, 11), leapYear: random.int(0, 1) === 1 }),
  longUnit,
  century,
]

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthTimeSeries(seed: number): FourthTimeExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthTimeExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)) || (exercise.kind === 'leap' && exercise.year % 100 === 0))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_TIME_GUIDED: { exercise: FourthTimeExercise; hint: string }[] = [
  {
    exercise: { kind: 'to-simple', hours: 2, minutes: 30 },
    hint: 'Cada hora son 60 minutos: pasa las horas a minutos y suma los minutos que sobran.',
  },
  {
    exercise: { kind: 'am-pm', hour: 15, minute: 20, options: ['3:20 p. m.', '3:20 a. m.', '4:20 p. m.', '1:20 p. m.'] },
    hint: 'Pasado el mediodía, a las 13:00 le restamos 12 para la hora de 12 horas, y es p. m.',
  },
]

const month = (e: { month: number }) => MONTHS[e.month]
const monthDays = (e: { month: number; leapYear: boolean }) => (e.month === 1 && e.leapYear ? 29 : month(e).days)
const intervalEnd = (e: { start: number; duration: number }) => e.start + e.duration

export function fourthTimePrompt(e: FourthTimeExercise): string {
  switch (e.kind) {
    case 'read-clock':
      return '¿Qué hora marca el reloj?'
    case 'am-pm':
      return `¿Qué hora es en un reloj de 12 horas? ${clockText(e.hour * 60 + e.minute)}`
    case 'convert': {
      const c = CONVERSIONS[e.conversion]
      return `${e.amount} ${c.from} son… ¿cuántos ${c.to}?`
    }
    case 'to-simple':
      return `${e.hours} h ${e.minutes} min son… ¿cuántos minutos?`
    case 'to-complex':
      return `${e.total} minutos son…`
    case 'interval':
      return `Una actividad empieza a las ${clockText(e.start)} y acaba a las ${clockText(intervalEnd(e))}. ¿Cuántos minutos dura?`
    case 'leap':
      return `¿El año ${e.year} es bisiesto?`
    case 'month':
      return e.month === 1
        ? `¿Cuántos días tiene febrero en un año ${e.leapYear ? 'bisiesto' : 'que no es bisiesto'}?`
        : `¿Cuántos días tiene ${month(e).name}?`
    case 'long-unit': {
      const u = LONG_UNITS[e.unit]
      return `¿Cuántos ${u.of} tiene un ${u.name}?`
    }
    case 'century':
      return `El año ${e.year} está en el siglo…`
  }
}

/** Lo que se escribe como enunciado: los números que hay que mirar. */
export function fourthTimeStatement(e: FourthTimeExercise): string | null {
  switch (e.kind) {
    case 'am-pm':
      return clockText(e.hour * 60 + e.minute)
    case 'convert': {
      const c = CONVERSIONS[e.conversion]
      return `${e.amount} ${c.from}`
    }
    case 'to-simple':
      return `${e.hours} h ${e.minutes} min`
    case 'to-complex':
      return `${e.total} min`
    case 'century':
      return String(e.year)
    default:
      return null
  }
}

export function fourthTimeExpected(e: FourthTimeExercise): FourthTimeAnswer {
  switch (e.kind) {
    case 'read-clock':
      return digital(e.time)
    case 'am-pm':
      return at12(e.hour, e.minute)
    case 'convert':
      return e.amount * CONVERSIONS[e.conversion].factor
    case 'to-simple':
      return e.hours * 60 + e.minutes
    case 'to-complex':
      return complex(e.total)
    case 'interval':
      return e.duration
    case 'leap':
      return isLeap(e.year) ? 'sí' : 'no'
    case 'month':
      return monthDays(e)
    case 'long-unit':
      return LONG_UNITS[e.unit].amount
    case 'century':
      return toRoman(centuryOf(e.year))
  }
}

function hint(e: FourthTimeExercise): string {
  switch (e.kind) {
    case 'read-clock':
      return 'La aguja corta marca las horas y la larga, los minutos: cada número de la esfera son 5 minutos.'
    case 'am-pm':
      return 'Hasta las 11:59 es a. m. Desde las 12:00 es p. m. y a las horas se les resta 12.'
    case 'convert':
      return `1 ${CONVERSIONS[e.conversion].from.replace(/s$/, '')} son ${CONVERSIONS[e.conversion].factor} ${CONVERSIONS[e.conversion].to}: multiplica.`
    case 'to-simple':
      return 'Una hora son 60 minutos: multiplica las horas por 60 y suma los minutos.'
    case 'to-complex':
      return 'Divide entre 60: el cociente son las horas y el resto, los minutos.'
    case 'interval':
      return 'Cuenta los minutos hasta la hora en punto, después las horas enteras y al final los minutos que sobran.'
    case 'leap':
      return 'Los años bisiestos son los que se pueden dividir entre 4 exactamente.'
    case 'month':
      return e.month === 1 ? 'Febrero tiene 28 días, y 29 si el año es bisiesto.' : 'Recuerda: «treinta días trae noviembre, con abril, junio y septiembre».'
    case 'long-unit':
      return 'Trimestre: 3 meses. Semestre: 6. Lustro: 5 años. Década: 10. Siglo: 100. Milenio: 1.000.'
    case 'century':
      return 'El siglo I va del año 1 al 100; el II, del 101 al 200… Suma 1 a las centenas del año.'
  }
}

export function fourthTimeCheck(e: FourthTimeExercise, answer: FourthTimeAnswer) {
  const correct = answer === fourthTimeExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthTimeSolve(e: FourthTimeExercise): string[] {
  switch (e.kind) {
    case 'read-clock':
      return [`La aguja corta está en el ${e.time.hour} y la larga marca ${e.time.minute} minutos.`, `Son las ${digital(e.time)}: ${timeWords(e.time).toLowerCase()}.`]
    case 'am-pm':
      return [e.hour >= 12 ? `A partir de las 12:00 es p. m.` : 'Antes de las 12:00 es a. m.', `${clockText(e.hour * 60 + e.minute)} son las ${at12(e.hour, e.minute)}.`]
    case 'convert': {
      const c = CONVERSIONS[e.conversion]
      return [`${e.amount} × ${c.factor} = ${e.amount * c.factor}.`, `${e.amount} ${c.from} son ${e.amount * c.factor} ${c.to}.`]
    }
    case 'to-simple':
      return [`${e.hours} × 60 = ${e.hours * 60}.`, `${e.hours * 60} + ${e.minutes} = ${e.hours * 60 + e.minutes} minutos.`]
    case 'to-complex':
      return [`${e.total} : 60 = ${Math.floor(e.total / 60)}, y sobran ${e.total % 60}.`, `Son ${complex(e.total)}.`]
    case 'interval': {
      const end = intervalEnd(e)
      return [`De ${clockText(e.start)} a ${clockText(end)} pasan ${Math.floor(e.duration / 60)} h ${e.duration % 60} min.`, `En minutos: ${e.duration}.`]
    }
    case 'leap':
      return [isLeap(e.year) ? `${e.year} se divide entre 4 exactamente: es bisiesto.` : `${e.year} no se divide entre 4 exactamente: no es bisiesto.`]
    case 'month':
      return [`${month(e).name[0].toUpperCase()}${month(e).name.slice(1)} tiene ${monthDays(e)} días.`]
    case 'long-unit': {
      const u = LONG_UNITS[e.unit]
      return [`Un ${u.name} tiene ${u.amount.toLocaleString('es-ES')} ${u.of}.`]
    }
    case 'century': {
      const c = centuryOf(e.year)
      return [`El siglo ${toRoman(c)} va del año ${(c - 1) * 100 + 1} al ${c * 100}.`, `El ${e.year} está en el siglo ${toRoman(c)}.`]
    }
  }
}
