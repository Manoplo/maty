// Módulo 11 de 4.º, «Medir longitudes»: ejercicios, corrección y explicaciones.
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'

/** De la más grande a la más pequeña: cada una vale 10 de la siguiente. */
export const LENGTH_UNITS = [
  { abbr: 'km', name: 'kilómetro', prefix: 'kilo: mil' },
  { abbr: 'hm', name: 'hectómetro', prefix: 'hecto: cien' },
  { abbr: 'dam', name: 'decámetro', prefix: 'deca: diez' },
  { abbr: 'm', name: 'metro', prefix: 'la unidad' },
  { abbr: 'dm', name: 'decímetro', prefix: 'deci: la décima parte' },
  { abbr: 'cm', name: 'centímetro', prefix: 'centi: la centésima parte' },
  { abbr: 'mm', name: 'milímetro', prefix: 'mili: la milésima parte' },
] as const

const unit = (i: number) => LENGTH_UNITS[i].abbr
const steps = (from: number, to: number) => Math.abs(to - from)
const factor = (from: number, to: number) => 10 ** steps(from, to)

export const CHOICES: { text: string; unit: 'km' | 'm' | 'cm' | 'mm' }[] = [
  { text: 'el grosor de una moneda', unit: 'mm' },
  { text: 'el ancho de una uña', unit: 'mm' },
  { text: 'el largo de un lápiz', unit: 'cm' },
  { text: 'el ancho de un libro', unit: 'cm' },
  { text: 'la altura de una puerta', unit: 'm' },
  { text: 'el largo de un patio', unit: 'm' },
  { text: 'la distancia entre dos ciudades', unit: 'km' },
  { text: 'un paseo por el campo', unit: 'km' },
]

export type FourthLengthsExercise =
  | { kind: 'name'; unit: number; options: string[] }
  /** `1 big = ? small`. */
  | { kind: 'equals'; big: number; small: number }
  | { kind: 'convert-down'; from: number; to: number; amount: number }
  | { kind: 'convert-up'; from: number; to: number; amount: number }
  | { kind: 'to-simple'; big: number; small: number; a: number; b: number }
  | { kind: 'to-complex'; big: number; small: number; total: number; options: string[] }
  | { kind: 'add-sub'; op: 'sum' | 'subtraction'; unit: number; a: number; b: number }
  | { kind: 'choose'; item: number; options: string[] }
  /** Cuál de las dos medidas es mayor. */
  | { kind: 'compare'; first: { amount: number; unit: number }; second: { amount: number; unit: number } }
  | { kind: 'problem'; template: number; km: number; meters: number }

export type FourthLengthsAnswer = string | number

export const PROBLEMS: ((km: string, m: string) => string)[] = [
  (km, m) => `Una carrera mide ${km} km. Ana ya ha recorrido ${m} m. ¿Cuántos metros le faltan?`,
  (km, m) => `Un camino tiene ${km} km y otro, ${m} m. ¿Cuántos metros hay entre los dos?`,
]

/** Un par de unidades separadas entre 1 y `max` pasos, de mayor a menor. */
function pair(random: Random, max = 3): [number, number] {
  const big = random.int(0, 5)
  return [big, Math.min(6, big + random.int(1, max))]
}

function name(random: Random): FourthLengthsExercise {
  const index = random.int(0, 6)
  const others = random.shuffle(LENGTH_UNITS.map((u) => u.name).filter((n) => n !== LENGTH_UNITS[index].name)).slice(0, 3)
  return { kind: 'name', unit: index, options: random.shuffle([LENGTH_UNITS[index].name, ...others]) }
}

function toComplex(random: Random): FourthLengthsExercise {
  const [big, small] = pair(random, 3)
  const k = factor(big, small)
  const total = random.int(2, 9) * k + random.int(1, k - 1)
  const [a, b] = [Math.floor(total / k), total % k]
  const text = (x: number, y: number) => `${f(x)} ${unit(big)} ${f(y)} ${unit(small)}`
  const options = [...new Set([text(a, b), text(b, a), text(a + 1, b), text(a, Math.floor(b / 10) || b + 1)])]
  while (options.length < 4) options.push(text(a + options.length + 1, b))
  return { kind: 'to-complex', big, small, total, options: random.shuffle(options.slice(0, 4)) }
}

function addSub(random: Random): FourthLengthsExercise {
  const op = random.pick(['sum', 'subtraction'] as const)
  const index = random.pick([3, 4, 5, 6])
  let a = random.int(1100, 4900)
  let b = random.int(1100, 4900)
  if (op === 'subtraction' && a < b) [a, b] = [b, a]
  if (a === b) b -= 100
  return { kind: 'add-sub', op, unit: index, a, b }
}

function choose(random: Random): FourthLengthsExercise {
  const item = random.int(0, CHOICES.length - 1)
  return { kind: 'choose', item, options: ['km', 'm', 'cm', 'mm'] }
}

function compare(random: Random): FourthLengthsExercise {
  const [big, small] = pair(random, 2)
  const amount = random.int(2, 9)
  const k = factor(big, small)
  // El número pequeño es mayor que el grande, pero la unidad grande gana.
  const other = amount * k + random.pick([-1, 1]) * random.int(1, Math.max(1, k - 1))
  const pairs = [
    { first: { amount, unit: big }, second: { amount: other, unit: small } },
    { first: { amount: other, unit: small }, second: { amount, unit: big } },
  ]
  return { kind: 'compare', ...random.pick(pairs) }
}

const MAKERS: ((random: Random) => FourthLengthsExercise)[] = [
  name,
  (random) => {
    const [big, small] = pair(random)
    return { kind: 'equals', big, small }
  },
  (random) => {
    const [from, to] = pair(random, 4)
    return { kind: 'convert-down', from, to, amount: random.int(2, 9) }
  },
  (random) => {
    const [to, from] = pair(random)
    return { kind: 'convert-up', from, to, amount: random.int(2, 9) }
  },
  (random) => {
    const [big, small] = pair(random, 3)
    const k = factor(big, small)
    return { kind: 'to-simple', big, small, a: random.int(2, 9), b: random.int(1, k - 1) }
  },
  toComplex,
  addSub,
  choose,
  compare,
  (random) => ({ kind: 'problem', template: random.int(0, PROBLEMS.length - 1), km: random.int(2, 9), meters: random.int(11, 98) * 10 }),
]

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthLengthsSeries(seed: number): FourthLengthsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthLengthsExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_LENGTHS_GUIDED: { exercise: FourthLengthsExercise; hint: string }[] = [
  {
    exercise: { kind: 'convert-down', from: 0, to: 3, amount: 4 },
    hint: 'De kilómetros a metros hay tres pasos y cada uno multiplica por 10: son 1.000 metros en cada kilómetro.',
  },
  {
    exercise: { kind: 'to-simple', big: 3, small: 5, a: 3, b: 25 },
    hint: 'Pasa los metros a centímetros (cada metro son 100) y suma los centímetros que ya hay.',
  },
]

const text = (amount: number, index: number) => `${f(amount)} ${unit(index)}`
const sign = { sum: '+', subtraction: '−' }
/** El valor de una medida en milímetros. */
const mm = ({ amount, unit: index }: { amount: number; unit: number }) => amount * 10 ** (6 - index)

export function fourthLengthsPrompt(e: FourthLengthsExercise): string {
  switch (e.kind) {
    case 'name':
      return `¿Qué significa ${unit(e.unit)}?`
    case 'equals':
      return `¿Cuántos ${LENGTH_UNITS[e.small].name === 'metro' ? 'metros' : `${LENGTH_UNITS[e.small].name}s`} hay en 1 ${LENGTH_UNITS[e.big].name}?`
    case 'convert-down':
    case 'convert-up':
      return `Pasa ${text(e.amount * (e.kind === 'convert-up' ? factor(e.from, e.to) : 1), e.from)} a ${unit(e.to)}`
    case 'to-simple':
      return `Pasa ${e.a} ${unit(e.big)} ${e.b} ${unit(e.small)} a ${unit(e.small)}`
    case 'to-complex':
      return `Escribe ${text(e.total, e.small)} en ${unit(e.big)} y ${unit(e.small)}`
    case 'add-sub':
      return `Calcula ${text(e.a, e.unit)} ${sign[e.op]} ${text(e.b, e.unit)}`
    case 'choose':
      return `¿Con qué unidad medirías ${CHOICES[e.item].text}?`
    case 'compare':
      return '¿Cuál es mayor?'
    case 'problem':
      return 'Resuelve el problema'
  }
}

/** Lo que se escribe como enunciado: la medida o el problema. */
export function fourthLengthsStatement(e: FourthLengthsExercise): string | null {
  switch (e.kind) {
    case 'name':
      return unit(e.unit)
    case 'convert-down':
      return `${e.amount} ${unit(e.from)} = ▢ ${unit(e.to)}`
    case 'convert-up':
      return `${f(e.amount * factor(e.from, e.to))} ${unit(e.from)} = ▢ ${unit(e.to)}`
    case 'to-simple':
      return `${e.a} ${unit(e.big)} ${e.b} ${unit(e.small)} = ▢ ${unit(e.small)}`
    case 'to-complex':
      return text(e.total, e.small)
    case 'add-sub':
      return `${text(e.a, e.unit)} ${sign[e.op]} ${text(e.b, e.unit)}`
    case 'problem':
      return PROBLEMS[e.template](String(e.km), f(e.meters))
    default:
      return null
  }
}

export function fourthLengthsExpected(e: FourthLengthsExercise): FourthLengthsAnswer {
  switch (e.kind) {
    case 'name':
      return LENGTH_UNITS[e.unit].name
    case 'equals':
      return factor(e.big, e.small)
    case 'convert-down':
      return e.amount * factor(e.from, e.to)
    case 'convert-up':
      return e.amount
    case 'to-simple':
      return e.a * factor(e.big, e.small) + e.b
    case 'to-complex': {
      const k = factor(e.big, e.small)
      return `${f(Math.floor(e.total / k))} ${unit(e.big)} ${f(e.total % k)} ${unit(e.small)}`
    }
    case 'add-sub':
      return e.op === 'sum' ? e.a + e.b : e.a - e.b
    case 'choose':
      return CHOICES[e.item].unit
    case 'compare':
      return mm(e.first) > mm(e.second) ? text(e.first.amount, e.first.unit) : text(e.second.amount, e.second.unit)
    case 'problem':
      return e.template === 0 ? e.km * 1000 - e.meters : e.km * 1000 + e.meters
  }
}

function hint(e: FourthLengthsExercise): string {
  switch (e.kind) {
    case 'name':
      return 'Los prefijos: kilo (mil), hecto (cien), deca (diez), deci, centi y mili (las partes de un metro).'
    case 'equals':
      return 'Cada unidad vale 10 de la siguiente. Cuenta los pasos que hay entre las dos.'
    case 'convert-down':
      return 'Para pasar a una unidad más pequeña se multiplica por 10 en cada paso.'
    case 'convert-up':
      return 'Para pasar a una unidad más grande se divide entre 10 en cada paso.'
    case 'to-simple':
      return 'Pasa la unidad grande a la pequeña y suma lo que ya hay.'
    case 'to-complex':
      return 'Divide entre lo que vale la unidad grande: el cociente son las unidades grandes y el resto, las pequeñas.'
    case 'add-sub':
      return 'Las dos medidas están en la misma unidad: se suman o se restan los números.'
    case 'choose':
      return 'Milímetros para lo muy pequeño, centímetros para lo de la mesa, metros para lo de una habitación y kilómetros para las distancias largas.'
    case 'compare':
      return 'Pasa las dos a la misma unidad y compara los números.'
    case 'problem':
      return 'Primero pasa los kilómetros a metros y después calcula.'
  }
}

export function fourthLengthsCheck(e: FourthLengthsExercise, answer: FourthLengthsAnswer) {
  const correct = answer === fourthLengthsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthLengthsSolve(e: FourthLengthsExercise): string[] {
  switch (e.kind) {
    case 'name':
      return [`${unit(e.unit)} es ${LENGTH_UNITS[e.unit].name} (${LENGTH_UNITS[e.unit].prefix}).`]
    case 'equals':
      return [`Entre ${unit(e.big)} y ${unit(e.small)} hay ${steps(e.big, e.small)} pasos de ×10.`, `1 ${unit(e.big)} = ${f(factor(e.big, e.small))} ${unit(e.small)}.`]
    case 'convert-down':
      return [`De ${unit(e.from)} a ${unit(e.to)} hay ${steps(e.from, e.to)} pasos: se multiplica por ${f(factor(e.from, e.to))}.`, `${e.amount} × ${f(factor(e.from, e.to))} = ${f(e.amount * factor(e.from, e.to))} ${unit(e.to)}.`]
    case 'convert-up':
      return [`De ${unit(e.from)} a ${unit(e.to)} hay ${steps(e.from, e.to)} pasos: se divide entre ${f(factor(e.from, e.to))}.`, `${f(e.amount * factor(e.from, e.to))} : ${f(factor(e.from, e.to))} = ${e.amount} ${unit(e.to)}.`]
    case 'to-simple': {
      const k = factor(e.big, e.small)
      return [`${e.a} ${unit(e.big)} × ${f(k)} = ${f(e.a * k)} ${unit(e.small)}.`, `${f(e.a * k)} + ${e.b} = ${f(e.a * k + e.b)} ${unit(e.small)}.`]
    }
    case 'to-complex': {
      const k = factor(e.big, e.small)
      return [`${f(e.total)} : ${f(k)} = ${f(Math.floor(e.total / k))}, y sobran ${f(e.total % k)}.`, `Son ${fourthLengthsExpected(e)}.`]
    }
    case 'add-sub':
      return [`${f(e.a)} ${sign[e.op]} ${f(e.b)} = ${f(fourthLengthsExpected(e) as number)} ${unit(e.unit)}.`]
    case 'choose':
      return [`Para ${CHOICES[e.item].text} se usa ${CHOICES[e.item].unit}.`]
    case 'compare':
      return [`En milímetros: ${f(mm(e.first))} y ${f(mm(e.second))}.`, `Es mayor ${fourthLengthsExpected(e)}.`]
    case 'problem':
      return [`${e.km} km = ${f(e.km * 1000)} m.`, `${f(e.km * 1000)} ${e.template === 0 ? '−' : '+'} ${f(e.meters)} = ${f(fourthLengthsExpected(e) as number)} m.`]
  }
}
