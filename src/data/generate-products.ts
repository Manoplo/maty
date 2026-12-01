// Módulo 5 de 3.º, «Multiplicar números grandes»: ejercicios, corrección y explicaciones.
import { formatNumber as f } from '../lib/format-number'
import { createRandom, type Random } from '../lib/random-seed'
import { checkAccount, explainAccount, generateAccounts } from './generate-accounts'

export interface Option {
  text: string
  value: number
}

export type ProductsExercise =
  | { kind: 'column'; op: 'multiplication'; a: number; b: number }
  /** Por 10, 100 o 1.000. */
  | { kind: 'zeros'; a: number; b: 10 | 100 | 1000 }
  /** Qué expresión vale lo mismo que `expression`. */
  | { kind: 'property'; expression: string; value: number; options: Option[]; why: string }
  | { kind: 'problem'; template: number; a: number; b: number }

export type ProductsAnswer = string[] | number

export const PRODUCT_PROBLEMS: ((a: number, b: number) => string)[] = [
  (a, b) => `En cada caja hay ${a} botellas. ¿Cuántas botellas hay en ${b} cajas?`,
  (a, b) => `Un autobús lleva ${a} personas. ¿Cuántas personas llevan ${b} autobuses llenos?`,
  (a, b) => `Un libro cuesta ${a} euros. ¿Cuánto cuestan ${b} libros iguales?`,
]

/** Dos cifras distintas y sin ceros, para que cambiarlas de orden dé otro número. */
function mixedDigits(random: Random) {
  const [tens, units] = random.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])
  return tens * 10 + units
}

function distributive(random: Random): ProductsExercise {
  const a = random.int(3, 9)
  const tens = random.int(1, 4) * 10
  const units = random.int(2, 9)
  const b = tens + units
  return {
    kind: 'property',
    expression: `${a} × ${b}`,
    value: a * b,
    options: random.shuffle([
      { text: `${a} × ${tens} + ${a} × ${units}`, value: a * tens + a * units },
      { text: `${a} × ${tens} + ${units}`, value: a * tens + units },
      { text: `${a} × ${tens} × ${units}`, value: a * tens * units },
    ]),
    why: `Se parte el ${b} en ${tens} + ${units} y el ${a} multiplica a las dos partes.`,
  }
}

function commutative(random: Random): ProductsExercise {
  const a = random.int(3, 9)
  const b = mixedDigits(random)
  const turned = (b % 10) * 10 + Math.floor(b / 10)
  return {
    kind: 'property',
    expression: `${a} × ${b}`,
    value: a * b,
    options: random.shuffle([
      { text: `${b} × ${a}`, value: b * a },
      { text: `${a} + ${b}`, value: a + b },
      { text: `${a} × ${turned}`, value: a * turned },
    ]),
    why: 'El orden de los factores no cambia el resultado.',
  }
}

function associative(random: Random): ProductsExercise {
  const [a, b, c] = random.shuffle([2, 3, 4, 5])
  return {
    kind: 'property',
    expression: `(${a} × ${b}) × ${c}`,
    value: a * b * c,
    options: random.shuffle([
      { text: `${a} × (${b} × ${c})`, value: a * b * c },
      { text: `${a} + (${b} × ${c})`, value: a + b * c },
      { text: `(${a} × ${b}) + ${c}`, value: a * b + c },
    ]),
    why: 'Con tres factores da igual cuáles se multipliquen primero.',
  }
}

function zeros(random: Random, b: 10 | 100 | 1000): ProductsExercise {
  // El resultado no pasa de cuatro cifras.
  const a = b === 10 ? random.int(12, 999) : b === 100 ? random.int(3, 99) : random.int(2, 9)
  return { kind: 'zeros', a, b }
}

/** Tres cuentas por una cifra, dos por dos, dos por la unidad seguida de ceros, dos propiedades y un problema. */
export function productsSeries(seed: number): ProductsExercise[] {
  const random = createRandom(seed)
  const small = new Map<string, ProductsExercise>()
  while (small.size < 3) {
    const a = random.int(12, 999)
    const b = random.int(2, 9)
    small.set(`${a} ${b}`, { kind: 'column', op: 'multiplication', a, b })
  }
  const large = generateAccounts('multiplication', 4, seed)
    .slice(0, 2)
    .map(({ a, b }): ProductsExercise => ({ kind: 'column', op: 'multiplication', a, b }))
  return random.shuffle<ProductsExercise>([
    ...small.values(),
    ...large,
    ...random.shuffle([10, 100, 1000] as const).slice(0, 2).map((b) => zeros(random, b)),
    distributive(random),
    random.pick([commutative, associative])(random),
    {
      kind: 'problem',
      template: random.int(0, PRODUCT_PROBLEMS.length - 1),
      a: random.int(12, 98),
      b: random.int(3, 9),
    },
  ])
}

export const PRODUCTS_GUIDED: { exercise: ProductsExercise; hint: string }[] = [
  {
    exercise: { kind: 'column', op: 'multiplication', a: 132, b: 4 },
    hint: 'Multiplica por 4 cada cifra, empezando por las unidades. Si pasas de 9, llévate.',
  },
  {
    exercise: { kind: 'zeros', a: 45, b: 10 },
    hint: 'Al multiplicar por 10, las cifras pasan un lugar a la izquierda y queda un 0 al final.',
  },
]

export function productsPrompt(e: ProductsExercise): string {
  switch (e.kind) {
    case 'column':
      return 'Haz la multiplicación'
    case 'zeros':
      return '¿Cuánto es?'
    case 'property':
      return `¿Qué vale lo mismo que ${e.expression}?`
    case 'problem':
      return 'Resuelve el problema'
  }
}

/** En las propiedades, la posición de la opción correcta. */
export function productsExpected(e: Exclude<ProductsExercise, { kind: 'column' }>): number {
  return e.kind === 'property' ? e.options.findIndex((o) => o.value === e.value) : e.a * e.b
}

function hint(e: Exclude<ProductsExercise, { kind: 'column' }>): string {
  switch (e.kind) {
    case 'zeros':
      return `Al multiplicar por ${f(e.b)} se añaden sus ceros al final.`
    case 'property':
      return 'Calcula cada una y compara con el resultado que buscas.'
    case 'problem':
      return 'Hay varios grupos iguales: se multiplica. Revisa las llevadas.'
  }
}

export function productsCheck(e: ProductsExercise, answer: ProductsAnswer): { correct: boolean; hint?: string } {
  if (e.kind === 'column') return checkAccount(e, answer as string[])
  const correct = answer === productsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function productsSolve(e: ProductsExercise): string[] {
  switch (e.kind) {
    case 'column':
      return explainAccount(e, 'add-to-subtrahend')
    case 'zeros': {
      const count = String(e.b).length - 1
      return [
        `Por ${f(e.b)} se añaden ${count} ${count === 1 ? 'cero' : 'ceros'}.`,
        `${f(e.a)} × ${f(e.b)} = ${f(e.a * e.b)}.`,
      ]
    }
    case 'property':
      return [e.why, `${e.expression} = ${e.options[productsExpected(e)].text} = ${f(e.value)}.`]
    case 'problem':
      return [`Son ${e.b} grupos de ${e.a}.`, `${e.a} × ${e.b} = ${f(e.a * e.b)}.`]
  }
}
