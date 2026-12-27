// Módulo 14 de 3.º, «Gráficos y azar»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'

export const THEMES = [
  { title: 'La fruta favorita', labels: ['Manzana', 'Plátano', 'Fresa', 'Pera'] },
  { title: 'El deporte favorito', labels: ['Fútbol', 'Baile', 'Judo', 'Tenis'] },
  { title: 'La mascota favorita', labels: ['Perro', 'Gato', 'Pez', 'Tortuga'] },
]

/** Los votos de una encuesta, uno por cada opción del tema. */
export interface Survey {
  theme: number
  values: number[]
  /** Un tema propio, para las encuestas que no son de los temas de 3.º. */
  custom?: { title: string; labels: string[] }
}

export const labelsOf = (survey: Survey) => (survey.custom ?? THEMES[survey.theme]).labels
export const titleOf = (survey: Survey) => (survey.custom ?? THEMES[survey.theme]).title
const totalOf = ({ values }: Survey) => values.reduce((sum, n) => sum + n, 0)

export const BALL_NAMES = { red: 'rojo', blue: 'azul', yellow: 'amarillo' } as const
export type Ball = keyof typeof BALL_NAMES
export const BALLS = Object.keys(BALL_NAMES) as Ball[]

export const CHANCES = ['seguro', 'posible', 'imposible'] as const
export type Chance = (typeof CHANCES)[number]

export const SENTENCES: { text: string; chance: Chance; why: string }[] = [
  { text: 'Después del lunes viene el martes.', chance: 'seguro', why: 'Siempre pasa.' },
  { text: 'Mañana lloverá.', chance: 'posible', why: 'Puede pasar o no.' },
  { text: 'Un perro pondrá un huevo.', chance: 'imposible', why: 'No puede pasar nunca.' },
  { text: 'Al tirar un dado saldrá un 4.', chance: 'posible', why: 'Puede salir ese número u otro.' },
  { text: 'Al tirar un dado saldrá un 9.', chance: 'imposible', why: 'Un dado solo llega hasta el 6.' },
  { text: 'Al tirar un dado saldrá un número menor que 7.', chance: 'seguro', why: 'Todos sus números son menores que 7.' },
  { text: 'Al lanzar una moneda saldrá cara.', chance: 'posible', why: 'Puede salir cara o cruz.' },
  { text: 'Una piedra soltada caerá al suelo.', chance: 'seguro', why: 'Siempre cae.' },
]

export type ChartsExercise =
  | { kind: 'table-read'; survey: Survey; pick: number }
  /** Cada dibujo vale `key` votos. */
  | { kind: 'pictogram-read'; survey: Survey; key: number; pick: number }
  | { kind: 'bar-read'; survey: Survey; pick: number }
  | { kind: 'bar-most'; survey: Survey; which: 'most' | 'least' }
  /** `first` tiene más votos que `second`. */
  | { kind: 'bar-difference'; survey: Survey; first: number; second: number }
  | { kind: 'total'; survey: Survey }
  | { kind: 'chance'; balls: Ball[]; color: Ball }
  | { kind: 'likely'; balls: Ball[] }
  | { kind: 'sentence'; sentence: number }

export type ChartsAnswer = string | number

/** Cuatro cantidades distintas, para que siempre haya un más y un menos. */
function survey(random: Random, min: number, max: number): Survey {
  const all = Array.from({ length: max - min + 1 }, (_, i) => min + i)
  return { theme: random.int(0, THEMES.length - 1), values: random.shuffle(all).slice(0, 4) }
}

function pictogram(random: Random): ChartsExercise {
  const key = random.pick([2, 5, 10])
  const icons = survey(random, 1, 6)
  return {
    kind: 'pictogram-read',
    survey: { ...icons, values: icons.values.map((n) => n * key) },
    key,
    pick: random.int(0, 3),
  }
}

function difference(random: Random): ChartsExercise {
  const data = survey(random, 1, 10)
  const [a, b] = random.shuffle([0, 1, 2, 3])
  const [first, second] = data.values[a] > data.values[b] ? [a, b] : [b, a]
  return { kind: 'bar-difference', survey: data, first, second }
}

const repeat = (ball: Ball, times: number) => Array<Ball>(times).fill(ball)

/** Una bolsa con la que sacar el color preguntado es seguro, posible o imposible. */
function bag(random: Random, chance: Chance): ChartsExercise {
  const [color, other, third] = random.shuffle(BALLS)
  if (chance === 'seguro') return { kind: 'chance', color, balls: repeat(color, random.int(4, 7)) }
  const others = [...repeat(other, random.int(2, 4)), ...repeat(third, random.int(0, 2))]
  const balls = chance === 'posible' ? [...others, ...repeat(color, random.int(1, 3))] : others
  return { kind: 'chance', color, balls: random.shuffle(balls) }
}

/** Dos o tres colores, y uno con claramente más bolas. */
function likely(random: Random): ChartsExercise {
  const [most, other, third] = random.shuffle(BALLS)
  const few = random.int(1, 3)
  const balls = [
    ...repeat(most, few + random.int(2, 4)),
    ...repeat(other, few),
    ...repeat(third, random.int(0, 1)),
  ]
  return { kind: 'likely', balls: random.shuffle(balls) }
}

/** Tabla, pictograma, tres de barras, un total, dos bolsas, el color más probable y una frase. */
export function chartsSeries(seed: number): ChartsExercise[] {
  const random = createRandom(seed)
  return random.shuffle<ChartsExercise>([
    { kind: 'table-read', survey: survey(random, 5, 30), pick: random.int(0, 3) },
    pictogram(random),
    { kind: 'bar-read', survey: survey(random, 1, 10), pick: random.int(0, 3) },
    { kind: 'bar-most', survey: survey(random, 1, 10), which: random.pick(['most', 'least'] as const) },
    difference(random),
    { kind: 'total', survey: survey(random, 3, 15) },
    bag(random, random.pick(['seguro', 'imposible'] as const)),
    bag(random, 'posible'),
    likely(random),
    { kind: 'sentence', sentence: random.int(0, SENTENCES.length - 1) },
  ])
}

export const CHARTS_GUIDED: { exercise: ChartsExercise; hint: string }[] = [
  {
    exercise: { kind: 'bar-read', survey: { theme: 0, values: [4, 7, 2, 9] }, pick: 1 },
    hint: 'Busca la barra de Plátano y sigue la raya de su punta hasta los números de la izquierda.',
  },
  {
    exercise: { kind: 'chance', balls: ['red', 'red', 'red', 'red', 'red'], color: 'red' },
    hint: 'Mira todas las bolas de la bolsa. ¿Puede salir una de otro color?',
  },
]

export const countBalls = (balls: Ball[], color: Ball) => balls.filter((b) => b === color).length

function chanceOf(balls: Ball[], color: Ball): Chance {
  const count = countBalls(balls, color)
  if (count === 0) return 'imposible'
  return count === balls.length ? 'seguro' : 'posible'
}

const mostCommon = (balls: Ball[]) => BALLS.reduce((best, b) => (countBalls(balls, b) > countBalls(balls, best) ? b : best))

function extreme({ values }: Survey, which: 'most' | 'least') {
  return values.indexOf((which === 'most' ? Math.max : Math.min)(...values))
}

export function chartsExpected(e: ChartsExercise): ChartsAnswer {
  switch (e.kind) {
    case 'table-read':
    case 'pictogram-read':
    case 'bar-read':
      return e.survey.values[e.pick]
    case 'bar-most':
      return labelsOf(e.survey)[extreme(e.survey, e.which)]
    case 'bar-difference':
      return e.survey.values[e.first] - e.survey.values[e.second]
    case 'total':
      return totalOf(e.survey)
    case 'chance':
      return chanceOf(e.balls, e.color)
    case 'likely':
      return mostCommon(e.balls)
    case 'sentence':
      return SENTENCES[e.sentence].chance
  }
}

export function chartsPrompt(e: ChartsExercise): string {
  switch (e.kind) {
    case 'table-read':
    case 'pictogram-read':
    case 'bar-read':
      return `¿Cuántos votos tiene «${labelsOf(e.survey)[e.pick]}»?`
    case 'bar-most':
      return `¿Cuál tiene ${e.which === 'most' ? 'más' : 'menos'} votos?`
    case 'bar-difference':
      return `¿Cuántos votos más tiene «${labelsOf(e.survey)[e.first]}» que «${labelsOf(e.survey)[e.second]}»?`
    case 'total':
      return '¿Cuántos votos hay en total?'
    case 'chance':
      return `Sacar sin mirar una bola de color ${BALL_NAMES[e.color]} es…`
    case 'likely':
      return 'Si sacas una bola sin mirar, ¿qué color es más probable?'
    case 'sentence':
      return '¿Es seguro, posible o imposible?'
  }
}

const CHANCE_HINT =
  'Seguro es que pasa siempre. Imposible, que no puede pasar nunca. Posible, que puede pasar o no.'

function hint(e: ChartsExercise, answer: ChartsAnswer): string {
  switch (e.kind) {
    case 'table-read':
      return 'Busca el nombre en la tabla y lee el número que está en su misma fila.'
    case 'pictogram-read':
      return answer === e.survey.values[e.pick] / e.key
        ? `Esos son los dibujos. Cada dibujo vale ${e.key} votos.`
        : `Cuenta los dibujos de su fila y recuerda que cada uno vale ${e.key}.`
    case 'bar-read':
      return 'Sigue la raya de la punta de la barra hasta los números de la izquierda.'
    case 'bar-most':
      return `Compara la altura de las barras: busca la más ${e.which === 'most' ? 'alta' : 'baja'}.`
    case 'bar-difference':
      return Number(answer) === e.survey.values[e.first] + e.survey.values[e.second]
        ? '«Cuántos más» pide la diferencia: se resta.'
        : 'Lee las dos barras y resta la pequeña a la grande.'
    case 'total':
      return 'Suma los votos de todas las filas, sin saltarte ninguna.'
    case 'chance':
    case 'sentence':
      return CHANCE_HINT
    case 'likely':
      return 'Cuenta las bolas de cada color: sale más fácilmente el que más tiene.'
  }
}

export function chartsCheck(e: ChartsExercise, answer: ChartsAnswer) {
  const correct = answer === chartsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

/** La solución explicada, frase a frase. */
export function chartsSolve(e: ChartsExercise): string[] {
  switch (e.kind) {
    case 'table-read':
    case 'bar-read':
      return [`«${labelsOf(e.survey)[e.pick]}» tiene ${e.survey.values[e.pick]} votos.`]
    case 'pictogram-read': {
      const icons = e.survey.values[e.pick] / e.key
      return [`Hay ${icons} ${icons === 1 ? 'dibujo' : 'dibujos'} y cada uno vale ${e.key}: ${icons} × ${e.key} = ${e.survey.values[e.pick]}.`]
    }
    case 'bar-most':
      return [`La barra más ${e.which === 'most' ? 'alta' : 'baja'} es la de «${chartsExpected(e)}».`]
    case 'bar-difference':
      return [`${e.survey.values[e.first]} − ${e.survey.values[e.second]} = ${chartsExpected(e)}.`]
    case 'total':
      return [`${e.survey.values.join(' + ')} = ${totalOf(e.survey)} votos.`]
    case 'chance': {
      const count = countBalls(e.balls, e.color)
      return [`De las ${e.balls.length} bolas, ${count} son de color ${BALL_NAMES[e.color]}: es ${chartsExpected(e)}.`]
    }
    case 'likely': {
      const color = mostCommon(e.balls)
      return [`El color ${BALL_NAMES[color]} es el que más bolas tiene: ${countBalls(e.balls, color)}.`]
    }
    case 'sentence': {
      const { why, chance } = SENTENCES[e.sentence]
      return [`${why} Es ${chance}.`]
    }
  }
}
