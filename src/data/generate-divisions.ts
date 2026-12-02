// Módulo 7 de 3.º, «Practicar la división»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import { checkDivision, explainDivision, type DivisionAnswer } from './divide'

export type DivisionsExercise =
  | { kind: 'box'; a: number; b: number }
  /** Cuál de tres divisiones es exacta. */
  | { kind: 'which-exact'; options: [number, number][]; answer: number }
  /** Qué operación comprueba una división. */
  | { kind: 'proof'; a: number; b: number; options: string[]; answer: number }
  /** Calcular el dividendo a partir de lo demás. */
  | { kind: 'dividend'; b: number; quotient: number; remainder: number }
  | { kind: 'half'; n: number }
  | { kind: 'problem'; template: number; a: number; b: number }

export type DivisionsAnswer = DivisionAnswer | number

export const DIVISION_PROBLEMS: { ask: 'each' | 'left'; text: (a: number, b: number) => string }[] = [
  {
    ask: 'each',
    text: (a, b) => `Se reparten ${a} cromos entre ${b} personas por igual. ¿Cuántos recibe cada una?`,
  },
  {
    ask: 'left',
    text: (a, b) => `Se reparten ${a} cromos entre ${b} personas por igual. ¿Cuántos sobran?`,
  },
  { ask: 'left', text: (a, b) => `Con ${a} flores se hacen ramos de ${b}. ¿Cuántas flores quedan sueltas?` },
]

/** Una división entre una cifra con el dividendo de dos o tres cifras. */
function division(random: Random, exact: boolean, digits = random.int(2, 3)): [number, number] {
  const b = random.int(2, 9)
  const [min, max] = [10 ** (digits - 1), 10 ** digits - 1]
  const q = random.int(Math.ceil((min + b) / b), Math.floor((max - b) / b))
  return [b * q + (exact ? 0 : random.int(1, b - 1)), b]
}

function whichExact(random: Random): DivisionsExercise {
  const right = division(random, true, 2)
  const options = random.shuffle([right, division(random, false, 2), division(random, false, 2)])
  return { kind: 'which-exact', options, answer: options.indexOf(right) }
}

function proof(random: Random): DivisionsExercise {
  for (;;) {
    const [a, b] = division(random, false, 2)
    const q = Math.floor(a / b)
    const r = a % b
    // Con cociente y resto iguales, cambiarlos de sitio no sería un error.
    if (q === r) continue
    const right = `${b} × ${q} + ${r}`
    const options = random.shuffle([right, `${b} × ${r} + ${q}`, `${a} × ${b} + ${r}`])
    return { kind: 'proof', a, b, options, answer: options.indexOf(right) }
  }
}

/** Cinco divisiones en caja, y una de exacta, prueba, dividendo, mitad y problema. */
export function divisionsSeries(seed: number): DivisionsExercise[] {
  const random = createRandom(seed)
  const boxes = new Map<string, DivisionsExercise>()
  while (boxes.size < 5) {
    // Dos exactas y tres con resto.
    const [a, b] = division(random, boxes.size < 2)
    boxes.set(`${a} ${b}`, { kind: 'box', a, b })
  }
  const divisor = random.int(3, 9)
  const [a, b] = division(random, false, 2)
  return random.shuffle<DivisionsExercise>([
    ...boxes.values(),
    whichExact(random),
    proof(random),
    {
      kind: 'dividend',
      b: divisor,
      quotient: random.int(3, 12),
      remainder: random.int(1, divisor - 1),
    },
    { kind: 'half', n: random.int(6, 499) * 2 },
    { kind: 'problem', template: random.int(0, DIVISION_PROBLEMS.length - 1), a, b },
  ])
}

export const DIVISIONS_GUIDED: { exercise: DivisionsExercise; hint: string }[] = [
  {
    exercise: { kind: 'box', a: 38, b: 5 },
    hint: 'Busca en la tabla del 5 el resultado que más se acerque a 38 sin pasarse. Lo que falte es el resto.',
  },
  { exercise: { kind: 'half', n: 46 }, hint: 'La mitad es repartir en 2 partes iguales.' },
]

export function divisionsPrompt(e: DivisionsExercise): string {
  switch (e.kind) {
    case 'box':
      return 'Escribe el cociente y el resto'
    case 'which-exact':
      return '¿Qué división es exacta?'
    case 'proof':
      return `¿Cómo compruebas que ${e.a} : ${e.b} da ${Math.floor(e.a / e.b)} y sobran ${e.a % e.b}?`
    case 'dividend':
      return '¿Cuál es el dividendo?'
    case 'half':
      return `¿Cuál es la mitad de ${e.n}?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

export function divisionsExpected(e: Exclude<DivisionsExercise, { kind: 'box' }>): number {
  switch (e.kind) {
    case 'which-exact':
    case 'proof':
      return e.answer
    case 'dividend':
      return e.b * e.quotient + e.remainder
    case 'half':
      return e.n / 2
    case 'problem':
      return DIVISION_PROBLEMS[e.template].ask === 'each' ? Math.floor(e.a / e.b) : e.a % e.b
  }
}

function hint(e: Exclude<DivisionsExercise, { kind: 'box' }>): string {
  switch (e.kind) {
    case 'which-exact':
      return 'Es exacta la que no deja resto: está en la tabla del divisor.'
    case 'proof':
      return 'Divisor por cociente, y al final se suma lo que sobra.'
    case 'dividend':
      return 'Multiplica el divisor por el cociente y suma el resto.'
    case 'half':
      return 'Reparte en 2 partes iguales: primero las decenas y después las unidades.'
    case 'problem':
      return DIVISION_PROBLEMS[e.template].ask === 'each'
        ? 'Lo que recibe cada una es el cociente.'
        : 'Lo que sobra es el resto.'
  }
}

export function divisionsCheck(e: DivisionsExercise, answer: DivisionsAnswer): { correct: boolean; hint?: string } {
  if (e.kind === 'box') return checkDivision({ op: 'division', a: e.a, b: e.b }, answer as DivisionAnswer)
  const correct = answer === divisionsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function divisionsSolve(e: DivisionsExercise): string[] {
  switch (e.kind) {
    case 'box':
      return explainDivision({ op: 'division', a: e.a, b: e.b })
    case 'which-exact': {
      const [a, b] = e.options[e.answer]
      return [`${b} × ${a / b} = ${a}, sin que sobre nada.`, `Por eso ${a} : ${b} es exacta.`]
    }
    case 'proof':
      return [
        'La prueba: divisor × cociente + resto = dividendo.',
        `${e.options[e.answer]} = ${e.a}.`,
      ]
    case 'dividend':
      return [`${e.b} × ${e.quotient} + ${e.remainder} = ${divisionsExpected(e)}.`]
    case 'half':
      return [`${e.n} : 2 = ${e.n / 2}.`, `Compruébalo: ${e.n / 2} + ${e.n / 2} = ${e.n}.`]
    case 'problem': {
      const q = Math.floor(e.a / e.b)
      const r = e.a % e.b
      return [
        `${e.a} : ${e.b} da ${q} y sobran ${r}.`,
        DIVISION_PROBLEMS[e.template].ask === 'each' ? `La respuesta es el cociente: ${q}.` : `La respuesta es el resto: ${r}.`,
      ]
    }
  }
}
