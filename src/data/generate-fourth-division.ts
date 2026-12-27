// Módulo 5 de 4.º, «La división»: ejercicios, corrección y explicaciones.
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'
import { checkDivision, explainDivision, solveDivision, type DivisionAnswer } from './divide'

export const TERMS = ['dividendo', 'divisor', 'cociente', 'resto'] as const
export type DivisionTerm = (typeof TERMS)[number]

export type FourthDivisionExercise =
  | { kind: 'box'; a: number; b: number }
  /** Si `a × b = product`, cuánto es `product : a`. */
  | { kind: 'inverse'; a: number; b: number }
  | { kind: 'term'; a: number; b: number; ask: DivisionTerm }
  /** Cuál de tres divisiones es exacta. */
  | { kind: 'exact'; options: [number, number][]; answer: number }
  /** Qué operación comprueba una división. */
  | { kind: 'proof'; a: number; b: number; options: string[]; answer: number }
  | { kind: 'by-tens'; n: number; by: 10 | 100 | 1000 }
  | { kind: 'problem'; template: number; a: number; b: number }

export type FourthDivisionAnswer = DivisionAnswer | number | string

export const PROBLEMS: { ask: 'each' | 'left'; text: (a: string, b: string) => string }[] = [
  { ask: 'each', text: (a, b) => `Se reparten ${a} folios entre ${b} clases por igual. ¿Cuántos folios recibe cada clase?` },
  { ask: 'left', text: (a, b) => `Se meten ${a} lápices en cajas de ${b}. ¿Cuántos lápices quedan sin caja?` },
  { ask: 'each', text: (a, b) => `Un tren lleva ${a} viajeros en ${b} vagones, los mismos en cada uno. ¿Cuántos viajan en cada vagón?` },
]

const quotient = ({ a, b }: { a: number; b: number }) => Math.floor(a / b)
const rest = ({ a, b }: { a: number; b: number }) => a % b

/** Un dividendo con divisor `b` y cociente `q`; con `exact` falso siempre sobra algo. */
const dividend = (random: Random, b: number, q: number, exact: boolean) => b * q + (exact ? 0 : random.int(1, b - 1))

function oneDigit(random: Random): FourthDivisionExercise {
  const b = random.int(2, 9)
  const exact = random.int(1, 4) === 1
  return { kind: 'box', b, a: dividend(random, b, random.int(Math.ceil(100 / b), Math.floor(9990 / b)), exact) }
}

function twoDigits(random: Random): FourthDivisionExercise {
  const b = random.int(11, 35)
  const exact = random.int(1, 3) === 1
  return { kind: 'box', b, a: dividend(random, b, random.int(Math.ceil(100 / b) + 3, Math.floor(9990 / b)), exact) }
}

/** El cociente lleva un cero en medio o al final: dónde más se falla. */
function withZeros(random: Random): FourthDivisionExercise {
  const b = random.int(2, 9)
  const q = random.pick([() => random.int(1, 9) * 100 + random.int(1, 9), () => random.int(1, 9) * 100 + random.int(1, 9) * 10, () => random.int(1, 9) * 100])()
  return { kind: 'box', b, a: dividend(random, b, q, random.int(0, 1) === 0) }
}

/** `n` entre una cifra o dos, con resultados que cambian de cifra. */
function exactPair(random: Random): [number, number] {
  const b = random.int(11, 35)
  return [b * random.int(5, 99), b]
}

function inexactPair(random: Random): [number, number] {
  const b = random.int(11, 35)
  return [dividend(random, b, random.int(5, 99), false), b]
}

function exact(random: Random): FourthDivisionExercise {
  const right = exactPair(random)
  const options = random.shuffle([right, inexactPair(random), inexactPair(random)])
  return { kind: 'exact', options, answer: options.indexOf(right) }
}

function proof(random: Random): FourthDivisionExercise {
  for (;;) {
    const b = random.int(11, 35)
    const a = dividend(random, b, random.int(5, 99), false)
    const [q, r] = [quotient({ a, b }), rest({ a, b })]
    // Con cociente y resto iguales, cambiarlos de sitio no sería un error.
    if (q === r) continue
    const right = `${b} × ${q} + ${r}`
    const options = random.shuffle([right, `${b} × ${r} + ${q}`, `${a} × ${b} + ${r}`])
    return { kind: 'proof', a, b, options, answer: options.indexOf(right) }
  }
}

function byTens(random: Random): FourthDivisionExercise {
  const by = random.pick([10, 100, 1000] as const)
  let q = 0
  // Sin ceros finales: así se ve cuántos se quitan.
  while (q === 0 || q % 10 === 0) q = random.int(2, Math.min(999, Math.floor(99_999 / by)))
  return { kind: 'by-tens', n: q * by, by }
}

function problem(random: Random): FourthDivisionExercise {
  const template = random.int(0, PROBLEMS.length - 1)
  const b = random.int(11, 35)
  const q = random.int(12, 99)
  const a = dividend(random, b, q, PROBLEMS[template].ask === 'each')
  return { kind: 'problem', template, a, b }
}

const MAKERS: ((random: Random) => FourthDivisionExercise)[] = [
  oneDigit,
  twoDigits,
  twoDigits,
  withZeros,
  (random) => ({ kind: 'inverse', a: random.int(6, 9), b: random.int(6, 9) }),
  (random) => {
    const e = random.pick([oneDigit, twoDigits])(random) as { a: number; b: number }
    return { kind: 'term', a: e.a, b: e.b, ask: random.pick(TERMS) }
  },
  exact,
  proof,
  byTens,
  problem,
]

/** Cuatro divisiones en caja, la inversa, los términos, la exacta, la prueba, entre 10, 100 o 1.000 y un problema. */
export function fourthDivisionSeries(seed: number): FourthDivisionExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthDivisionExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_DIVISION_GUIDED: { exercise: FourthDivisionExercise; hint: string }[] = [
  {
    exercise: { kind: 'box', a: 4368, b: 12 },
    hint: 'Empieza por las primeras cifras que formen un número mayor que 12: ¿cuántas veces cabe el 12?',
  },
  {
    exercise: { kind: 'by-tens', n: 4700, by: 100 },
    hint: 'Dividir entre 100 es quitar dos ceros.',
  },
]

export function fourthDivisionPrompt(e: FourthDivisionExercise): string {
  switch (e.kind) {
    case 'box':
      return 'Haz la división'
    case 'inverse':
      return `Sabes que ${e.a} × ${e.b} = ${e.a * e.b}. ¿Cuánto es ${e.a * e.b} : ${e.a}?`
    case 'term':
      return `En esta división, ¿cómo se llama el ${valueOfTerm(e)}?`
    case 'exact':
      return '¿Cuál es una división exacta?'
    case 'proof':
      return `¿Con qué operación compruebas ${e.a} : ${e.b}?`
    case 'by-tens':
      return 'Calcula de cabeza'
    case 'problem':
      return 'Resuelve el problema'
  }
}

const valueOfTerm = (e: { a: number; b: number; ask: DivisionTerm }) =>
  ({ dividendo: e.a, divisor: e.b, cociente: quotient(e), resto: rest(e) })[e.ask]

/** Lo que se escribe como enunciado. */
export function fourthDivisionStatement(e: FourthDivisionExercise): string | null {
  switch (e.kind) {
    case 'term':
      return `${f(e.a)} : ${e.b} = ${f(quotient(e))}, resto ${rest(e)}`
    case 'by-tens':
      return `${f(e.n)} : ${f(e.by)}`
    case 'problem':
      return PROBLEMS[e.template].text(f(e.a), f(e.b))
    default:
      return null
  }
}

export function fourthDivisionExpected(e: FourthDivisionExercise): FourthDivisionAnswer {
  switch (e.kind) {
    case 'box':
      return { quotient: String(quotient(e)), remainder: String(rest(e)) }
    case 'inverse':
      return e.b
    case 'term':
      return e.ask
    case 'exact':
    case 'proof':
      return e.answer
    case 'by-tens':
      return e.n / e.by
    case 'problem':
      return PROBLEMS[e.template].ask === 'each' ? quotient(e) : rest(e)
  }
}

function hint(e: Exclude<FourthDivisionExercise, { kind: 'box' }>): string {
  switch (e.kind) {
    case 'inverse':
      return `La división es la operación contraria de la multiplicación: ${e.a} por cuánto da ${e.a * e.b}.`
    case 'term':
      return 'En a : b = c, el dividendo es a, el divisor es b, el cociente es c y lo que sobra es el resto.'
    case 'exact':
      return 'Una división exacta no deja resto: el divisor cabe justo.'
    case 'proof':
      return 'Divisor por cociente, más el resto, tiene que dar el dividendo.'
    case 'by-tens':
      return `Quita tantos ceros como tiene el ${f(e.by)}.`
    case 'problem':
      return PROBLEMS[e.template].ask === 'each' ? 'Es un reparto: ¿cuánto toca a cada uno?' : 'Lo que sobra es el resto.'
  }
}

export function fourthDivisionCheck(e: FourthDivisionExercise, answer: FourthDivisionAnswer): { correct: boolean; hint?: string } {
  if (e.kind === 'box') return checkDivision({ op: 'division', a: e.a, b: e.b }, answer as DivisionAnswer)
  const correct = answer === fourthDivisionExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthDivisionSolve(e: FourthDivisionExercise): string[] {
  switch (e.kind) {
    case 'box':
      return explainDivision({ op: 'division', a: e.a, b: e.b })
    case 'inverse':
      return [`${e.a} × ${e.b} = ${e.a * e.b}, así que ${e.a * e.b} : ${e.a} = ${e.b}.`]
    case 'term': {
      const { quotient: q, remainder: r } = solveDivision({ op: 'division', a: e.a, b: e.b })
      return [`En ${f(e.a)} : ${e.b} = ${f(q)}, resto ${r}: el ${valueOfTerm(e)} es el ${e.ask}.`]
    }
    case 'exact': {
      const [a, b] = e.options[e.answer]
      return [`${f(a)} : ${b} = ${f(a / b)} y no sobra nada: es exacta.`, 'En las otras sobra algo.']
    }
    case 'proof': {
      const [q, r] = [quotient(e), rest(e)]
      return [`La prueba: divisor por cociente, más el resto.`, `${e.b} × ${q} + ${r} = ${f(e.a)}.`]
    }
    case 'by-tens':
      return [`${f(e.by)} tiene ${String(e.by).length - 1} ceros: se quitan de ${f(e.n)}.`, `${f(e.n)} : ${f(e.by)} = ${f(e.n / e.by)}.`]
    case 'problem':
      return [
        PROBLEMS[e.template].ask === 'each' ? 'Es un reparto: se divide.' : 'Se piden los que sobran: es el resto.',
        `${f(e.a)} : ${e.b} = ${f(quotient(e))}, resto ${rest(e)}.`,
      ]
  }
}
