// Módulo 7 de 4.º, «Décimas y centésimas»: ejercicios, corrección y explicaciones.
// Los decimales van en centésimas: 3,45 es 345.
import { decimalWords, formatDecimal as d, formatShort as short } from '../lib/format-decimal'
import { createRandom, type Random } from '../lib/random-seed'
import type { Sign } from './generate-numbers'

export type DecimalPlace = 'unidades' | 'décimas' | 'centésimas'

export type FourthDecimalsExercise =
  /** Una cuadrícula de 100 con `hundredths` cuadrados pintados. */
  | { kind: 'grid-read'; hundredths: number; options: number[] }
  | { kind: 'frac-to-dec'; top: number; bottom: 10 | 100; options: number[] }
  | { kind: 'dec-to-frac'; hundredths: number; options: string[] }
  | { kind: 'words'; hundredths: number; options: number[] }
  | { kind: 'place'; hundredths: number; place: DecimalPlace }
  /** Un punto en la recta; `from`, `to` y `step` en centésimas. */
  | { kind: 'line'; hundredths: number; from: number; to: number; step: number; options: number[] }
  | { kind: 'compare'; a: number; b: number; aText: string; bText: string }
  | { kind: 'order'; numbers: number[] }
  | { kind: 'round'; hundredths: number; to: 'unidades' | 'décimas'; options: number[] }
  | { kind: 'add-sub'; op: 'sum' | 'subtraction'; a: number; b: number }

export type FourthDecimalsAnswer = number | string | Sign | number[]

const swap = (c: number) => (c % 10) * 10 + Math.floor(c / 10)

/** La buena y tres de distinto valor, de las que se confunden. */
function choices(random: Random, answer: number, candidates: number[]) {
  const options = [answer]
  for (const c of [...candidates, ...random.shuffle([answer + 100, answer + 10, answer + 1, answer * 10, answer + 200])]) {
    if (c > 0 && c < 10_000 && !options.includes(c) && options.length < 4) options.push(c)
  }
  return random.shuffle(options)
}

function decimal(random: Random, places: 1 | 2, maxWhole = 9) {
  const whole = random.int(0, maxWhole)
  return places === 1 ? whole * 100 + random.int(1, 9) * 10 : whole * 100 + random.int(1, 9) * 10 + random.int(1, 9)
}

function gridRead(random: Random): FourthDecimalsExercise {
  const hundredths = random.int(1, 4) === 1 ? random.int(1, 9) * 10 : random.int(11, 99)
  const answer = hundredths
  return { kind: 'grid-read', hundredths, options: choices(random, answer, [swap(hundredths), hundredths * 10, 100 + hundredths, 100 - hundredths]) }
}

function fracToDec(random: Random): FourthDecimalsExercise {
  const bottom = random.pick([10, 100] as const)
  const top = bottom === 10 ? random.int(1, 9) : random.int(11, 99)
  const answer = bottom === 10 ? top * 10 : top
  const candidates = bottom === 10 ? [top, top * 100, 100 + top * 10] : [top * 10, swap(top), 100 + top]
  return { kind: 'frac-to-dec', top, bottom, options: choices(random, answer, candidates) }
}

function decToFrac(random: Random): FourthDecimalsExercise {
  const hundredths = random.int(1, 3) === 1 ? random.int(1, 9) * 10 : random.int(11, 99)
  const tenths = hundredths % 10 === 0
  const right = tenths ? `${hundredths / 10}/10` : `${hundredths}/100`
  const others = tenths
    ? [`${hundredths / 10}/100`, `${hundredths}/10`, `10/${hundredths / 10}`]
    : [`${hundredths}/10`, `${swap(hundredths)}/100`, `100/${hundredths}`]
  const options = [...new Set([right, ...others, `${hundredths}/1000`])].slice(0, 4)
  return { kind: 'dec-to-frac', hundredths, options: random.shuffle(options) }
}

function words(random: Random): FourthDecimalsExercise {
  const hundredths = decimal(random, random.pick([1, 2] as const), 9)
  return { kind: 'words', hundredths, options: choices(random, hundredths, [hundredths * 10, Math.floor(hundredths / 10), swap(hundredths % 100) + Math.floor(hundredths / 100) * 100]) }
}

function place(random: Random): FourthDecimalsExercise {
  // Cifras distintas y sin ceros: se pregunta por una sola posición.
  const [u, t, h] = random.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])
  return { kind: 'place', hundredths: u * 100 + t * 10 + h, place: random.pick(['unidades', 'décimas', 'centésimas'] as const) }
}

function line(random: Random): FourthDecimalsExercise {
  const whole = random.int(0, 8)
  if (random.int(0, 1)) {
    const hundredths = whole * 100 + random.int(1, 9) * 10
    const options = choices(random, hundredths, [whole * 100 + (10 - (hundredths % 100) / 10) * 10, whole * 100 + (hundredths % 100) / 10, hundredths + 1])
    return { kind: 'line', hundredths, from: whole * 100, to: whole * 100 + 100, step: 10, options }
  }
  const tenths = whole * 100 + random.int(1, 8) * 10
  const hundredths = tenths + random.int(1, 9)
  const options = choices(random, hundredths, [tenths + 10 - (hundredths - tenths), whole * 100 + (hundredths % 10) * 10 + Math.floor((hundredths % 100) / 10), hundredths + 10])
  return { kind: 'line', hundredths, from: tenths, to: tenths + 10, step: 1, options }
}

function compare(random: Random): FourthDecimalsExercise {
  const mode = random.pick(['zero', 'digits', 'length'] as const)
  if (mode === 'zero') {
    const c = decimal(random, 1, 9)
    const texts = random.shuffle([d(c, 1), d(c, 2)])
    return { kind: 'compare', a: c, b: c, aText: texts[0], bText: texts[1] }
  }
  const whole = random.int(0, 9) * 100
  if (mode === 'digits') {
    const tenths = random.int(1, 8)
    const [x, y] = random.shuffle([random.int(1, 9), random.int(1, 9)])
    const a = whole + tenths * 10 + x
    const b = whole + tenths * 10 + (y === x ? (x % 9) + 1 : y)
    return { kind: 'compare', a, b, aText: short(a), bText: short(b) }
  }
  // Un decimal corto con la décima mayor frente a uno largo: 0,5 y 0,49.
  const tenths = random.int(2, 8)
  const long = whole + (tenths - 1) * 10 + random.int(1, 9)
  const shortOne = whole + tenths * 10
  const [a, b] = random.shuffle([long, shortOne])
  return { kind: 'compare', a, b, aText: short(a), bText: short(b) }
}

function order(random: Random): FourthDecimalsExercise {
  const found = new Set<number>()
  const whole = random.int(0, 8) * 100
  while (found.size < 4) found.add(whole + random.int(1, 99))
  return { kind: 'order', numbers: [...found] }
}

function round(random: Random): FourthDecimalsExercise {
  const to = random.pick(['unidades', 'décimas'] as const)
  let hundredths = 0
  const step = to === 'unidades' ? 100 : 10
  while (hundredths % step === 0) hundredths = decimal(random, 2, 8)
  const low = Math.floor(hundredths / step) * step
  const right = Math.round(hundredths / step) * step
  const other = right === low ? low + step : low
  const wrongPlace = to === 'unidades' ? Math.round(hundredths / 10) * 10 : Math.round(hundredths / 100) * 100
  return { kind: 'round', hundredths, to, options: choices(random, right, [other, wrongPlace, low - step, low + 2 * step]) }
}

function addSub(random: Random): FourthDecimalsExercise {
  const op = random.pick(['sum', 'subtraction'] as const)
  let a = decimal(random, random.pick([1, 2] as const), 9)
  let b = decimal(random, random.pick([1, 2] as const), 9)
  if (op === 'subtraction' && a < b) [a, b] = [b, a]
  if (a === b) b = Math.max(1, b - 1)
  // Que al menos una tenga solo décimas: así hay que alinear las comas.
  if (a % 10 !== 0 && b % 10 !== 0) b -= b % 10
  if (b <= 0) b = 30
  return { kind: 'add-sub', op, a, b }
}

const MAKERS = [gridRead, fracToDec, decToFrac, words, place, line, compare, order, round, addSub]

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthDecimalsSeries(seed: number): FourthDecimalsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthDecimalsExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_DECIMALS_GUIDED: { exercise: FourthDecimalsExercise; hint: string }[] = [
  {
    exercise: { kind: 'grid-read', hundredths: 35, options: [35, 53, 350, 305] },
    hint: 'Cada columna entera son 10 centésimas: una décima. Cuenta las columnas llenas y los cuadrados sueltos.',
  },
  {
    exercise: { kind: 'compare', a: 340, b: 340, aText: '3,4', bText: '3,40' },
    hint: 'Un cero a la derecha de los decimales no cambia el valor: 4 décimas son 40 centésimas.',
  },
]

const SIGN = { sum: '+', subtraction: '−' }
const addSubResult = ({ op, a, b }: { op: 'sum' | 'subtraction'; a: number; b: number }) => (op === 'sum' ? a + b : a - b)

export function fourthDecimalsPrompt(e: FourthDecimalsExercise): string {
  switch (e.kind) {
    case 'grid-read':
      return '¿Qué número decimal representa lo pintado?'
    case 'frac-to-dec':
      return '¿Qué decimal es esta fracción?'
    case 'dec-to-frac':
      return `¿Qué fracción es ${short(e.hundredths)}?`
    case 'words':
      return `¿Qué número es «${decimalWords(e.hundredths)}»?`
    case 'place':
      return `¿Qué cifra está en las ${e.place} de ${d(e.hundredths)}?`
    case 'line':
      return '¿Qué número señala la flecha?'
    case 'compare':
      return '¿Qué signo va en medio?'
    case 'order':
      return 'Ordena de menor a mayor'
    case 'round':
      return `Redondea ${d(e.hundredths)} a las ${e.to}`
    case 'add-sub':
      return `Calcula ${short(e.a)} ${SIGN[e.op]} ${short(e.b)}`
  }
}

/** Lo que se escribe como enunciado: la cuenta o el número. */
export function fourthDecimalsStatement(e: FourthDecimalsExercise): string | null {
  switch (e.kind) {
    case 'place':
      return d(e.hundredths)
    case 'add-sub':
      return `${short(e.a)} ${SIGN[e.op]} ${short(e.b)}`
    case 'dec-to-frac':
      return short(e.hundredths)
    default:
      return null
  }
}

export function fourthDecimalsExpected(e: FourthDecimalsExercise): FourthDecimalsAnswer {
  switch (e.kind) {
    case 'grid-read':
    case 'words':
    case 'line':
      return e.hundredths
    case 'frac-to-dec':
      return e.bottom === 10 ? e.top * 10 : e.top
    case 'dec-to-frac':
      return e.hundredths % 10 === 0 ? `${e.hundredths / 10}/10` : `${e.hundredths}/100`
    case 'place':
      return e.place === 'unidades' ? Math.floor(e.hundredths / 100) : e.place === 'décimas' ? Math.floor((e.hundredths % 100) / 10) : e.hundredths % 10
    case 'compare':
      return e.a === e.b ? '=' : e.a > e.b ? '>' : '<'
    case 'order':
      return e.numbers.toSorted((a, b) => a - b)
    case 'round': {
      const step = e.to === 'unidades' ? 100 : 10
      return Math.round(e.hundredths / step) * step
    }
    case 'add-sub':
      return addSubResult(e)
  }
}

function hint(e: FourthDecimalsExercise): string {
  switch (e.kind) {
    case 'grid-read':
      return 'Cada columna llena es una décima; cada cuadrado suelto, una centésima.'
    case 'frac-to-dec':
      return e.bottom === 10 ? 'Una fracción con denominador 10 son décimas: una cifra tras la coma.' : 'Con denominador 100 son centésimas: dos cifras tras la coma.'
    case 'dec-to-frac':
      return 'Una cifra tras la coma son décimas (entre 10); dos cifras son centésimas (entre 100).'
    case 'words':
      return 'Las décimas van en el primer lugar tras la coma; las centésimas, en el segundo.'
    case 'place':
      return 'Tras la coma: primero las décimas y después las centésimas.'
    case 'line':
      return e.step === 10 ? 'Cuenta las rayitas desde el principio: cada una es una décima.' : 'Cuenta las rayitas desde el principio: cada una es una centésima.'
    case 'compare':
      return 'Compara las cifras de izquierda a derecha: unidades, décimas y centésimas. Añade ceros para verlo mejor.'
    case 'order':
      return 'Escribe todos con dos decimales y compara cifra a cifra.'
    case 'round':
      return e.to === 'unidades' ? 'Mira la primera cifra tras la coma: si es 5 o más, sube.' : 'Mira la cifra de las centésimas: si es 5 o más, sube.'
    case 'add-sub':
      return 'Coloca unidades bajo unidades, décimas bajo décimas y la coma bajo la coma.'
  }
}

export function fourthDecimalsCheck(e: FourthDecimalsExercise, answer: FourthDecimalsAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(fourthDecimalsExpected(e))
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthDecimalsSolve(e: FourthDecimalsExercise): string[] {
  switch (e.kind) {
    case 'grid-read': {
      const columns = Math.floor(e.hundredths / 10)
      return [`Hay ${columns} columnas llenas (${columns} décimas) y ${e.hundredths % 10} cuadrados sueltos.`, `Son ${d(e.hundredths)}.`]
    }
    case 'frac-to-dec':
      return [`${e.top}/${e.bottom} se lee con ${e.bottom === 10 ? 'décimas' : 'centésimas'}.`, `Se escribe ${d(fourthDecimalsExpected(e) as number)}.`]
    case 'dec-to-frac':
      return [`${short(e.hundredths)} se lee «${decimalWords(e.hundredths)}».`, `Es la fracción ${fourthDecimalsExpected(e)}.`]
    case 'words':
      return [`«${decimalWords(e.hundredths)}» se escribe ${short(e.hundredths)}.`]
    case 'place':
      return [`En ${d(e.hundredths)}, las ${e.place} son la cifra ${fourthDecimalsExpected(e)}.`]
    case 'line':
      return [`Desde ${short(e.from)} hay ${Math.round((e.hundredths - e.from) / e.step)} rayitas hasta la flecha.`, `Señala ${short(e.hundredths)}.`]
    case 'compare': {
      if (e.a === e.b) return ['Un cero a la derecha de los decimales no cambia el valor.', `${e.aText} = ${e.bText}.`]
      return [`Con dos decimales: ${d(e.a)} y ${d(e.b)}.`, `La primera cifra distinta decide: ${e.aText} ${fourthDecimalsExpected(e)} ${e.bText}.`]
    }
    case 'order':
      return [(fourthDecimalsExpected(e) as number[]).map((n) => d(n)).join(' < ')]
    case 'round':
      return [`Mira la cifra siguiente: ${e.to === 'unidades' ? short(e.hundredths).split(',')[1][0] : String(e.hundredths % 10)}.`, `Se redondea a ${short(fourthDecimalsExpected(e) as number)}.`]
    case 'add-sub':
      return [
        `Escribe los dos con dos decimales y alinea las comas: ${d(e.a)} ${SIGN[e.op]} ${d(e.b)}.`,
        `${d(e.a)} ${SIGN[e.op]} ${d(e.b)} = ${d(addSubResult(e))}.`,
      ]
  }
}
