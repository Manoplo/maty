// Módulo 8 de 4.º, «Euros y céntimos»: ejercicios, corrección y explicaciones.
// El dinero va en céntimos: 3,45 € es 345. Así coincide con las centésimas de un decimal.
import { formatDecimal as d } from '../lib/format-decimal'
import { createRandom, type Random } from '../lib/random-seed'

/** Monedas y billetes, en céntimos. */
export const PIECES = [5, 10, 20, 50, 100, 200, 500, 1000]

export const THINGS = ['un cuaderno', 'un lápiz', 'una goma', 'un bocadillo', 'una pelota', 'un libro', 'un zumo', 'unas tijeras']

export type FourthMoneyExercise =
  | { kind: 'cents-to-euros'; cents: number; options: number[] }
  | { kind: 'euros-to-cents'; cents: number }
  | { kind: 'read-price'; cents: number; options: number[] }
  | { kind: 'total'; pieces: number[] }
  | { kind: 'change'; paid: number; price: number }
  | { kind: 'buy-sum'; first: number; second: number; a: number; b: number }
  | { kind: 'buy-sub'; money: number; thing: number; price: number }
  /** Cuál de tres montones de monedas suma exactamente `target`. */
  | { kind: 'pay'; target: number; options: number[][]; answer: number }
  | { kind: 'compare'; a: number; b: number; want: 'cheaper' | 'dearer' }
  | { kind: 'fraction'; cents: number; options: string[] }

export type FourthMoneyAnswer = number | string

export const sumOf = (pieces: number[]) => pieces.reduce((total, n) => total + n, 0)
export const money = (cents: number) => `${d(cents)} €`

/** «3 euros con 45 céntimos». */
export function moneyWords(cents: number) {
  const euros = Math.floor(cents / 100)
  const rest = cents % 100
  const e = `${euros} ${euros === 1 ? 'euro' : 'euros'}`
  const c = `${rest} ${rest === 1 ? 'céntimo' : 'céntimos'}`
  return euros === 0 ? c : rest === 0 ? e : `${e} con ${c}`
}

const swap = (c: number) => Math.floor(c / 100) * 100 + (c % 10) * 10 + Math.floor((c % 100) / 10)

function choices(random: Random, answer: number, candidates: number[]) {
  const options = [answer]
  for (const c of [...candidates, ...random.shuffle([answer + 100, answer + 10, answer - 10, answer * 10])]) {
    if (c > 0 && c < 10_000 && !options.includes(c) && options.length < 4) options.push(c)
  }
  return random.shuffle(options)
}

/** Un precio con céntimos de verdad (no acaba en 00). */
const price = (random: Random, min: number, max: number) => {
  let c = 0
  while (c % 100 === 0) c = random.int(min, max)
  return c
}

/** Monedas y billetes al azar que suman justo `target`. */
function split(random: Random, target: number): number[] {
  const pieces: number[] = []
  let left = target
  while (left > 0) {
    const usable = PIECES.filter((p) => p <= left)
    // Se tiende a las piezas grandes, pero no siempre.
    pieces.push(random.int(1, 3) === 1 ? random.pick(usable) : usable.at(-1)!)
    left -= pieces.at(-1)!
  }
  return random.shuffle(pieces)
}

function pay(random: Random): FourthMoneyExercise {
  const target = random.int(7, 79) * 5
  const wrongs = [target + random.pick([5, 10]), target - random.pick([5, 10])].filter((t) => t > 0)
  const lists = [split(random, target), ...wrongs.map((t) => split(random, t))]
  const options = random.shuffle(lists)
  return { kind: 'pay', target, options, answer: options.indexOf(lists[0]) }
}

function things(random: Random) {
  const [first, second] = random.shuffle(THINGS.map((_, i) => i))
  return { first, second }
}

const MAKERS: ((random: Random) => FourthMoneyExercise)[] = [
  (random) => {
    const cents = price(random, 105, 995)
    return { kind: 'cents-to-euros', cents, options: choices(random, cents, [swap(cents), cents * 10, Math.floor(cents / 10)]) }
  },
  (random) => ({ kind: 'euros-to-cents', cents: price(random, 105, 995) }),
  (random) => {
    const cents = price(random, 105, 995)
    return { kind: 'read-price', cents, options: choices(random, cents, [swap(cents), cents * 10, Math.floor(cents / 10)]) }
  },
  (random) => ({ kind: 'total', pieces: split(random, random.int(30, 399) * 5).slice(0, 6) }),
  (random) => {
    const paid = random.pick([500, 1000, 2000])
    return { kind: 'change', paid, price: price(random, Math.floor(paid / 5), paid - 50) }
  },
  (random) => ({ kind: 'buy-sum', ...things(random), a: price(random, 45, 495), b: price(random, 45, 495) }),
  (random) => {
    const money = random.pick([500, 1000, 1500, 2000])
    return { kind: 'buy-sub', money, thing: random.int(0, THINGS.length - 1), price: price(random, 105, money - 105) }
  },
  pay,
  (random) => {
    const a = price(random, 105, 995)
    let b = a
    while (b === a) b = swap(a) === a ? price(random, 105, 995) : swap(a)
    return { kind: 'compare', a, b, want: random.pick(['cheaper', 'dearer'] as const) }
  },
  (random) => {
    const cents = random.pick([5, 10, 20, 25, 30, 40, 50, 60, 75, 80])
    const options = [...new Set([`${cents}/100`, `${cents}/10`, `${Math.max(1, Math.floor(cents / 10))}/100`, `100/${cents}`])]
    return { kind: 'fraction', cents, options: random.shuffle(options) }
  },
]

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthMoneySeries(seed: number): FourthMoneyExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthMoneyExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_MONEY_GUIDED: { exercise: FourthMoneyExercise; hint: string }[] = [
  {
    exercise: { kind: 'cents-to-euros', cents: 345, options: [345, 354, 3450, 34] },
    hint: '100 céntimos son 1 euro. Cuenta cuántos euros enteros hay y lo que sobra son los céntimos.',
  },
  {
    exercise: { kind: 'change', paid: 1000, price: 635 },
    hint: 'Cuenta hacia arriba desde lo que cuesta hasta lo que has pagado, o resta con la coma bajo la coma.',
  },
]

export const thingText = (i: number) => THINGS[i]
const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

/** Los enunciados de los problemas de compras. */
export function fourthMoneyStatement(e: FourthMoneyExercise): string | null {
  switch (e.kind) {
    case 'cents-to-euros':
      return `${e.cents} céntimos`
    case 'euros-to-cents':
      return money(e.cents)
    case 'read-price':
      return money(e.cents)
    case 'change':
      return `Pagas con ${e.paid / 100} € una compra de ${money(e.price)}. ¿Cuánto te devuelven?`
    case 'buy-sum':
      return `${capital(THINGS[e.first])} cuesta ${money(e.a)} y ${THINGS[e.second]} cuesta ${money(e.b)}. ¿Cuánto cuestan los dos?`
    case 'buy-sub':
      return `Tienes ${money(e.money)} y compras ${THINGS[e.thing]} que cuesta ${money(e.price)}. ¿Cuánto dinero te queda?`
    case 'fraction':
      return `${e.cents} céntimos`
    default:
      return null
  }
}

export function fourthMoneyPrompt(e: FourthMoneyExercise): string {
  switch (e.kind) {
    case 'cents-to-euros':
      return '¿Cuántos euros son?'
    case 'euros-to-cents':
      return '¿Cuántos céntimos son?'
    case 'read-price':
      return '¿Cómo se lee este precio?'
    case 'total':
      return '¿Cuánto dinero hay en total?'
    case 'change':
    case 'buy-sum':
    case 'buy-sub':
      return 'Resuelve el problema'
    case 'pay':
      return `¿Con qué monedas y billetes pagas justo ${money(e.target)}?`
    case 'compare':
      return `¿Cuál es el precio más ${e.want === 'cheaper' ? 'barato' : 'caro'}?`
    case 'fraction':
      return '¿Qué fracción de euro son?'
  }
}

export function fourthMoneyExpected(e: FourthMoneyExercise): FourthMoneyAnswer {
  switch (e.kind) {
    case 'cents-to-euros':
    case 'euros-to-cents':
    case 'read-price':
      return e.cents
    case 'total':
      return sumOf(e.pieces)
    case 'change':
      return e.paid - e.price
    case 'buy-sum':
      return e.a + e.b
    case 'buy-sub':
      return e.money - e.price
    case 'pay':
      return e.answer
    case 'compare':
      return e.want === 'cheaper' ? Math.min(e.a, e.b) : Math.max(e.a, e.b)
    case 'fraction':
      return `${e.cents}/100`
  }
}

function hint(e: FourthMoneyExercise): string {
  switch (e.kind) {
    case 'cents-to-euros':
      return '100 céntimos son 1 euro: las centenas son euros y las otras dos cifras, céntimos.'
    case 'euros-to-cents':
      return 'Cada euro son 100 céntimos. Quita la coma y lee todo como céntimos.'
    case 'read-price':
      return 'Antes de la coma, los euros; después, los céntimos.'
    case 'total':
      return 'Suma primero los euros y después los céntimos.'
    case 'change':
      return 'Resta lo que cuesta de lo que pagas, con la coma bajo la coma.'
    case 'buy-sum':
      return 'Hay que juntar los dos precios: se suma.'
    case 'buy-sub':
      return 'Lo que te queda es lo que tenías menos lo que gastas: se resta.'
    case 'pay':
      return 'Suma las monedas de cada montón y mira cuál da justo el precio.'
    case 'compare':
      return 'Compara primero los euros y, si son iguales, los céntimos.'
    case 'fraction':
      return 'Un euro son 100 céntimos: los céntimos van arriba y 100 abajo.'
  }
}

export function fourthMoneyCheck(e: FourthMoneyExercise, answer: FourthMoneyAnswer) {
  const correct = answer === fourthMoneyExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthMoneySolve(e: FourthMoneyExercise): string[] {
  switch (e.kind) {
    case 'cents-to-euros':
      return [`${e.cents} céntimos son ${moneyWords(e.cents)}.`, `Se escribe ${money(e.cents)}.`]
    case 'euros-to-cents':
      return [`${money(e.cents)} son ${moneyWords(e.cents)}.`, `Son ${e.cents} céntimos en total.`]
    case 'read-price':
      return [`${money(e.cents)} se lee «${moneyWords(e.cents)}».`]
    case 'total':
      return [`${e.pieces.map((p) => (p >= 100 ? `${p / 100} €` : `${p} c`)).join(' + ')}.`, `En total: ${money(sumOf(e.pieces))}.`]
    case 'change':
      return [`${money(e.paid)} − ${money(e.price)} = ${money(e.paid - e.price)}.`, `Te devuelven ${moneyWords(e.paid - e.price)}.`]
    case 'buy-sum':
      return ['Se juntan los dos precios: es una suma.', `${money(e.a)} + ${money(e.b)} = ${money(e.a + e.b)}.`]
    case 'buy-sub':
      return ['Se gasta dinero: es una resta.', `${money(e.money)} − ${money(e.price)} = ${money(e.money - e.price)}.`]
    case 'pay':
      return [`Solo un montón suma ${money(e.target)}.`, ...e.options.map((pieces) => `${money(sumOf(pieces))}.`)]
    case 'compare':
      return [`Comparamos ${money(e.a)} y ${money(e.b)}.`, `El más ${e.want === 'cheaper' ? 'barato' : 'caro'} es ${money(fourthMoneyExpected(e) as number)}.`]
    case 'fraction':
      return [`Un euro son 100 céntimos.`, `${e.cents} céntimos son ${e.cents}/100 de euro.`]
  }
}
