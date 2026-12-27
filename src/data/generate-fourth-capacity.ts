// Módulo 12 de 4.º, «Capacidad y masa»: ejercicios, corrección y explicaciones.
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'

type UnitInfo = { abbr: string; name: string; prefix: string }

const prefixes = ['kilo: mil', 'hecto: cien', 'deca: diez', 'la unidad', 'deci: la décima parte', 'centi: la centésima parte', 'mili: la milésima parte']

const unitsOf = (abbrs: string[], names: string[]): UnitInfo[] =>
  abbrs.map((abbr, i) => ({ abbr, name: names[i], prefix: prefixes[i] }))

/** Capacidad y masa, de la unidad mayor a la menor: cada una vale 10 de la siguiente. */
export const MEASURES = [
  {
    noun: 'capacidad',
    base: 'litro',
    units: unitsOf(['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'], ['kilolitro', 'hectolitro', 'decalitro', 'litro', 'decilitro', 'centilitro', 'mililitro']),
  },
  {
    noun: 'masa',
    base: 'gramo',
    units: unitsOf(['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['kilogramo', 'hectogramo', 'decagramo', 'gramo', 'decigramo', 'centigramo', 'miligramo']),
  },
] as const

export const CHOICES = [
  [
    { text: 'una cucharada de jarabe', unit: 'ml' },
    { text: 'una botella de agua', unit: 'l' },
    { text: 'el depósito de gasolina de un coche', unit: 'l' },
    { text: 'el agua de una piscina', unit: 'kl' },
  ],
  [
    { text: 'una persona', unit: 'kg' },
    { text: 'una manzana', unit: 'g' },
    { text: 'una pastilla', unit: 'mg' },
    { text: 'una sandía', unit: 'kg' },
  ],
] as const

const OPTIONS = [
  ['ml', 'cl', 'l', 'kl'],
  ['mg', 'g', 'hg', 'kg'],
]

export type FourthCapacityExercise =
  | { kind: 'name'; m: number; unit: number; options: string[] }
  | { kind: 'equals'; m: number; big: number; small: number }
  | { kind: 'convert-down'; m: number; from: number; to: number; amount: number }
  | { kind: 'convert-up'; m: number; from: number; to: number; amount: number }
  | { kind: 'to-simple'; m: number; big: number; small: number; a: number; b: number }
  | { kind: 'to-complex'; m: number; big: number; small: number; total: number; options: string[] }
  | { kind: 'add-sub'; m: number; op: 'sum' | 'subtraction'; unit: number; a: number; b: number }
  | { kind: 'choose'; m: number; item: number }
  | { kind: 'compare'; m: number; first: { amount: number; unit: number }; second: { amount: number; unit: number } }
  | { kind: 'problem'; m: number; template: number; big: number; small: number }

export type FourthCapacityAnswer = string | number

export const PROBLEMS = [
  [
    (a: string, b: string) => `Una jarra tiene ${a} l de agua. Se sirven ${b} ml. ¿Cuántos mililitros quedan?`,
    (a: string, b: string) => `Una garrafa tiene ${a} l y otra, ${b} ml. ¿Cuántos mililitros hay entre las dos?`,
  ],
  [
    (a: string, b: string) => `Una bolsa de harina pesa ${a} kg. Se sacan ${b} g. ¿Cuántos gramos quedan?`,
    (a: string, b: string) => `Una caja pesa ${a} kg y su contenido, ${b} g más. ¿Cuántos gramos pesa todo?`,
  ],
]

const units = (m: number) => MEASURES[m].units
const abbr = (m: number, i: number) => units(m)[i].abbr
const steps = (from: number, to: number) => Math.abs(to - from)
const factor = (from: number, to: number) => 10 ** steps(from, to)
const text = (m: number, amount: number, i: number) => `${f(amount)} ${abbr(m, i)}`
/** El valor de una medida en la unidad más pequeña. */
const small = ({ amount, unit }: { amount: number; unit: number }) => amount * 10 ** (6 - unit)

function pair(random: Random, max = 3): [number, number] {
  const big = random.int(0, 5)
  return [big, Math.min(6, big + random.int(1, max))]
}

function toComplex(random: Random, m: number): FourthCapacityExercise {
  const [big, little] = pair(random, 3)
  const k = factor(big, little)
  const total = random.int(2, 9) * k + random.int(1, k - 1)
  const [a, b] = [Math.floor(total / k), total % k]
  const show = (x: number, y: number) => `${f(x)} ${abbr(m, big)} ${f(y)} ${abbr(m, little)}`
  const options = [...new Set([show(a, b), show(b, a), show(a + 1, b), show(a, Math.floor(b / 10) || b + 1)])]
  while (options.length < 4) options.push(show(a + options.length + 1, b))
  return { kind: 'to-complex', m, big, small: little, total, options: random.shuffle(options.slice(0, 4)) }
}

function compare(random: Random, m: number): FourthCapacityExercise {
  const [big, little] = pair(random, 2)
  const amount = random.int(2, 9)
  const k = factor(big, little)
  const other = amount * k + random.pick([-1, 1]) * random.int(1, Math.max(1, k - 1))
  const pairs = [
    { first: { amount, unit: big }, second: { amount: other, unit: little } },
    { first: { amount: other, unit: little }, second: { amount, unit: big } },
  ]
  return { kind: 'compare', m, ...random.pick(pairs) }
}

const MAKERS: ((random: Random, m: number) => FourthCapacityExercise)[] = [
  (random, m) => {
    const index = random.int(0, 6)
    const others = random.shuffle(units(m).map((u) => u.name).filter((n) => n !== units(m)[index].name)).slice(0, 3)
    return { kind: 'name', m, unit: index, options: random.shuffle([units(m)[index].name, ...others]) }
  },
  (random, m) => {
    const [big, little] = pair(random)
    return { kind: 'equals', m, big, small: little }
  },
  (random, m) => {
    const [from, to] = pair(random, 4)
    return { kind: 'convert-down', m, from, to, amount: random.int(2, 9) }
  },
  (random, m) => {
    const [to, from] = pair(random)
    return { kind: 'convert-up', m, from, to, amount: random.int(2, 9) }
  },
  (random, m) => {
    const [big, little] = pair(random, 3)
    return { kind: 'to-simple', m, big, small: little, a: random.int(2, 9), b: random.int(1, factor(big, little) - 1) }
  },
  toComplex,
  (random, m) => {
    const op = random.pick(['sum', 'subtraction'] as const)
    let a = random.int(1100, 4900)
    let b = random.int(1100, 4900)
    if (op === 'subtraction' && a < b) [a, b] = [b, a]
    if (a === b) b -= 100
    return { kind: 'add-sub', m, op, unit: random.pick([3, 4, 5, 6]), a, b }
  },
  (random, m) => ({ kind: 'choose', m, item: random.int(0, CHOICES[m].length - 1) }),
  compare,
  (random, m) => ({ kind: 'problem', m, template: random.int(0, 1), big: random.int(2, 9), small: random.int(11, 98) * 10 }),
]

/** Un ejercicio de cada uno de los diez tipos, cinco de capacidad y cinco de masa. */
export function fourthCapacitySeries(seed: number): FourthCapacityExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  const magnitudes = random.shuffle([0, 0, 0, 0, 0, 1, 1, 1, 1, 1])
  return random.shuffle(
    MAKERS.map((make, i) => {
      let exercise: FourthCapacityExercise
      do exercise = make(random, magnitudes[i])
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_CAPACITY_GUIDED: { exercise: FourthCapacityExercise; hint: string }[] = [
  {
    exercise: { kind: 'convert-down', m: 0, from: 3, to: 6, amount: 4 },
    hint: 'De litros a mililitros hay tres pasos y cada uno multiplica por 10: cada litro son 1.000 mililitros.',
  },
  {
    exercise: { kind: 'to-simple', m: 1, big: 0, small: 3, a: 2, b: 350 },
    hint: 'Pasa los kilogramos a gramos (cada kilogramo son 1.000) y suma los gramos que ya hay.',
  },
]

const sign = { sum: '+', subtraction: '−' }
const name = (m: number, i: number) => units(m)[i].name

export function fourthCapacityPrompt(e: FourthCapacityExercise): string {
  const { m } = e
  switch (e.kind) {
    case 'name':
      return `¿Qué significa ${abbr(m, e.unit)}?`
    case 'equals':
      return `¿Cuántos ${name(m, e.small)}s hay en 1 ${name(m, e.big)}?`
    case 'convert-down':
    case 'convert-up':
      return `Pasa ${text(m, e.kind === 'convert-up' ? e.amount * factor(e.from, e.to) : e.amount, e.from)} a ${abbr(m, e.to)}`
    case 'to-simple':
      return `Pasa ${e.a} ${abbr(m, e.big)} ${e.b} ${abbr(m, e.small)} a ${abbr(m, e.small)}`
    case 'to-complex':
      return `Escribe ${text(m, e.total, e.small)} en ${abbr(m, e.big)} y ${abbr(m, e.small)}`
    case 'add-sub':
      return `Calcula ${text(m, e.a, e.unit)} ${sign[e.op]} ${text(m, e.b, e.unit)}`
    case 'choose':
      return `¿Con qué unidad de ${MEASURES[m].noun} medirías ${CHOICES[m][e.item].text}?`
    case 'compare':
      return '¿Cuál es mayor?'
    case 'problem':
      return 'Resuelve el problema'
  }
}

/** Lo que se escribe como enunciado: la medida o el problema. */
export function fourthCapacityStatement(e: FourthCapacityExercise): string | null {
  const { m } = e
  switch (e.kind) {
    case 'name':
      return abbr(m, e.unit)
    case 'convert-down':
      return `${e.amount} ${abbr(m, e.from)} = ▢ ${abbr(m, e.to)}`
    case 'convert-up':
      return `${f(e.amount * factor(e.from, e.to))} ${abbr(m, e.from)} = ▢ ${abbr(m, e.to)}`
    case 'to-simple':
      return `${e.a} ${abbr(m, e.big)} ${e.b} ${abbr(m, e.small)} = ▢ ${abbr(m, e.small)}`
    case 'to-complex':
      return text(m, e.total, e.small)
    case 'add-sub':
      return `${text(m, e.a, e.unit)} ${sign[e.op]} ${text(m, e.b, e.unit)}`
    case 'problem':
      return PROBLEMS[m][e.template](String(e.big), f(e.small))
    default:
      return null
  }
}

export const choiceOptions = (m: number) => OPTIONS[m]

export function fourthCapacityExpected(e: FourthCapacityExercise): FourthCapacityAnswer {
  const { m } = e
  switch (e.kind) {
    case 'name':
      return name(m, e.unit)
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
      return `${f(Math.floor(e.total / k))} ${abbr(m, e.big)} ${f(e.total % k)} ${abbr(m, e.small)}`
    }
    case 'add-sub':
      return e.op === 'sum' ? e.a + e.b : e.a - e.b
    case 'choose':
      return CHOICES[m][e.item].unit
    case 'compare':
      return small(e.first) > small(e.second) ? text(m, e.first.amount, e.first.unit) : text(m, e.second.amount, e.second.unit)
    case 'problem':
      return e.template === 0 ? e.big * 1000 - e.small : e.big * 1000 + e.small
  }
}

function hint(e: FourthCapacityExercise): string {
  switch (e.kind) {
    case 'name':
      return 'Los prefijos: kilo (mil), hecto (cien), deca (diez), deci, centi y mili (las partes de la unidad).'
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
      return e.m === 0 ? 'Mililitros para cantidades pequeñas, litros para botellas y depósitos.' : 'Miligramos para lo más ligero, gramos para una manzana y kilogramos para personas y bolsas.'
    case 'compare':
      return 'Pasa las dos a la misma unidad y compara los números.'
    case 'problem':
      return 'Primero pasa la unidad grande a la pequeña y después calcula.'
  }
}

export function fourthCapacityCheck(e: FourthCapacityExercise, answer: FourthCapacityAnswer) {
  const correct = answer === fourthCapacityExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthCapacitySolve(e: FourthCapacityExercise): string[] {
  const { m } = e
  switch (e.kind) {
    case 'name':
      return [`${abbr(m, e.unit)} es ${name(m, e.unit)} (${units(m)[e.unit].prefix}).`]
    case 'equals':
      return [`Entre ${abbr(m, e.big)} y ${abbr(m, e.small)} hay ${steps(e.big, e.small)} pasos de ×10.`, `1 ${abbr(m, e.big)} = ${f(factor(e.big, e.small))} ${abbr(m, e.small)}.`]
    case 'convert-down':
      return [`De ${abbr(m, e.from)} a ${abbr(m, e.to)} hay ${steps(e.from, e.to)} pasos: se multiplica por ${f(factor(e.from, e.to))}.`, `${e.amount} × ${f(factor(e.from, e.to))} = ${f(e.amount * factor(e.from, e.to))} ${abbr(m, e.to)}.`]
    case 'convert-up':
      return [`De ${abbr(m, e.from)} a ${abbr(m, e.to)} hay ${steps(e.from, e.to)} pasos: se divide entre ${f(factor(e.from, e.to))}.`, `${f(e.amount * factor(e.from, e.to))} : ${f(factor(e.from, e.to))} = ${e.amount} ${abbr(m, e.to)}.`]
    case 'to-simple': {
      const k = factor(e.big, e.small)
      return [`${e.a} ${abbr(m, e.big)} × ${f(k)} = ${f(e.a * k)} ${abbr(m, e.small)}.`, `${f(e.a * k)} + ${e.b} = ${f(e.a * k + e.b)} ${abbr(m, e.small)}.`]
    }
    case 'to-complex': {
      const k = factor(e.big, e.small)
      return [`${f(e.total)} : ${f(k)} = ${f(Math.floor(e.total / k))}, y sobran ${f(e.total % k)}.`, `Son ${fourthCapacityExpected(e)}.`]
    }
    case 'add-sub':
      return [`${f(e.a)} ${sign[e.op]} ${f(e.b)} = ${f(fourthCapacityExpected(e) as number)} ${abbr(m, e.unit)}.`]
    case 'choose':
      return [`Para ${CHOICES[m][e.item].text} se usa ${CHOICES[m][e.item].unit}.`]
    case 'compare':
      return [`En ${abbr(m, 6)}: ${f(small(e.first))} y ${f(small(e.second))}.`, `Es mayor ${fourthCapacityExpected(e)}.`]
    case 'problem':
      return [`${e.big} ${abbr(m, 3)} = ${f(e.big * 1000)} ${abbr(m, 6)}.`, `${f(e.big * 1000)} ${e.template === 0 ? '−' : '+'} ${f(e.small)} = ${f(fourthCapacityExpected(e) as number)} ${abbr(m, 6)}.`]
  }
}
