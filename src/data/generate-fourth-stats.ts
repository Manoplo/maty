// Módulo 4 de 4.º, «Tablas y gráficos»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import { labelsOf, type Survey } from './generate-charts'

export const FREQUENCY_THEMES = [
  { title: 'El juego favorito del recreo', labels: ['Comba', 'Fútbol', 'Pillar', 'Canicas'] },
  { title: 'El deporte favorito', labels: ['Natación', 'Baloncesto', 'Ciclismo', 'Gimnasia'] },
  { title: 'La fruta de la merienda', labels: ['Uva', 'Naranja', 'Sandía', 'Kiwi'] },
  { title: 'La excursión preferida', labels: ['Granja', 'Museo', 'Parque', 'Playa'] },
]

export interface DoubleTableData {
  title: string
  rows: string[]
  columns: string[]
  values: number[][]
}

const DOUBLE_THEMES = [
  { title: 'Páginas leídas', rows: ['Ana', 'Luis', 'Marta'], columns: ['Lunes', 'Martes', 'Miércoles'], unit: 'páginas' },
  { title: 'Goles marcados', rows: ['Rojos', 'Azules', 'Verdes'], columns: ['Partido 1', 'Partido 2', 'Partido 3'], unit: 'goles' },
  { title: 'Cromos pegados', rows: ['Nora', 'Pablo', 'Sara'], columns: ['Mayo', 'Junio', 'Julio'], unit: 'cromos' },
]

export const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']

export const DATA_TYPES = ['cualitativo', 'cuantitativo'] as const
export type DataType = (typeof DATA_TYPES)[number]

export const DATA_EXAMPLES: { text: string; type: DataType }[] = [
  { text: 'El color del pelo', type: 'cualitativo' },
  { text: 'La altura de una persona', type: 'cuantitativo' },
  { text: 'El sabor de un helado', type: 'cualitativo' },
  { text: 'El número de hermanos', type: 'cuantitativo' },
  { text: 'La mascota favorita', type: 'cualitativo' },
  { text: 'Los goles de un partido', type: 'cuantitativo' },
  { text: 'El deporte que practicas', type: 'cualitativo' },
  { text: 'La temperatura de hoy', type: 'cuantitativo' },
  { text: 'El nombre de un libro', type: 'cualitativo' },
  { text: 'Los litros de lluvia de un día', type: 'cuantitativo' },
]

export type FourthStatsExercise =
  /** Las marcas del recuento de una opción. */
  | { kind: 'tally'; survey: Survey; pick: number }
  | { kind: 'frequency-total'; survey: Survey }
  | { kind: 'bar-read'; survey: Survey; pick: number }
  | { kind: 'bar-difference'; survey: Survey; first: number; second: number }
  | { kind: 'pictogram-read'; survey: Survey; key: number; pick: number }
  | { kind: 'double-read'; theme: number; values: number[][]; row: number; column: number }
  | { kind: 'double-total'; theme: number; values: number[][]; along: 'row' | 'column'; index: number }
  | { kind: 'data-type'; example: number }
  | { kind: 'record'; temperatures: number[]; want: 'hot' | 'cold' }

export type FourthStatsAnswer = number | string

const unique = (random: Random, count: number, min: number, max: number) =>
  random.shuffle(Array.from({ length: max - min + 1 }, (_, i) => min + i)).slice(0, count)

function survey(random: Random, min: number, max: number, step = 1): Survey {
  const theme = random.int(0, FREQUENCY_THEMES.length - 1)
  const values = unique(random, 4, min / step, max / step).map((n) => n * step)
  return { theme, values, custom: FREQUENCY_THEMES[theme] }
}

export const doubleTheme = (theme: number) => ({ ...DOUBLE_THEMES[theme] })

export const doubleData = (e: { theme: number; values: number[][] }): DoubleTableData => ({
  title: DOUBLE_THEMES[e.theme].title,
  rows: DOUBLE_THEMES[e.theme].rows,
  columns: DOUBLE_THEMES[e.theme].columns,
  values: e.values,
})

const grid = (random: Random) => Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => random.int(2, 15)))

const GENERATORS: { [K in FourthStatsExercise['kind']]: (random: Random) => Extract<FourthStatsExercise, { kind: K }> } = {
  tally: (random) => ({ kind: 'tally', survey: survey(random, 3, 13), pick: random.int(0, 3) }),
  'frequency-total': (random) => ({ kind: 'frequency-total', survey: survey(random, 3, 13) }),
  'bar-read': (random) => ({ kind: 'bar-read', survey: survey(random, 2, 20, 2), pick: random.int(0, 3) }),
  'bar-difference': (random) => {
    const data = survey(random, 2, 20, 2)
    const [a, b] = random.shuffle([0, 1, 2, 3])
    const [first, second] = data.values[a] > data.values[b] ? [a, b] : [b, a]
    return { kind: 'bar-difference', survey: data, first, second }
  },
  'pictogram-read': (random) => {
    const key = random.pick([2, 5, 10])
    const icons = survey(random, 1, 6)
    return {
      kind: 'pictogram-read',
      survey: { ...icons, values: icons.values.map((n) => n * key) },
      key,
      pick: random.int(0, 3),
    }
  },
  'double-read': (random) => ({
    kind: 'double-read',
    theme: random.int(0, DOUBLE_THEMES.length - 1),
    values: grid(random),
    row: random.int(0, 2),
    column: random.int(0, 2),
  }),
  'double-total': (random) => ({
    kind: 'double-total',
    theme: random.int(0, DOUBLE_THEMES.length - 1),
    values: grid(random),
    along: random.pick(['row', 'column'] as const),
    index: random.int(0, 2),
  }),
  'data-type': (random) => ({ kind: 'data-type', example: random.int(0, DATA_EXAMPLES.length - 1) }),
  record: (random) => ({
    kind: 'record',
    temperatures: unique(random, 5, 8, 24),
    want: random.pick(['hot', 'cold'] as const),
  }),
}

const KINDS = Object.keys(GENERATORS) as FourthStatsExercise['kind'][]

/** Un ejercicio de cada uno de los nueve tipos y uno más de leer barras. */
export function fourthStatsSeries(seed: number): FourthStatsExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle([...KINDS, 'bar-read' as const]).map((kind) => {
    let exercise: FourthStatsExercise
    do exercise = GENERATORS[kind](random)
    while (seen.has(JSON.stringify(exercise)))
    seen.add(JSON.stringify(exercise))
    return exercise
  })
}

export const FOURTH_STATS_GUIDED: { exercise: FourthStatsExercise; hint: string }[] = [
  {
    exercise: {
      kind: 'tally',
      pick: 1,
      survey: { theme: 0, values: [7, 12, 4, 9], custom: FREQUENCY_THEMES[0] },
    },
    hint: 'Cuenta de cinco en cinco: cada grupo con la raya cruzada son 5. Después suma las marcas sueltas.',
  },
  {
    exercise: {
      kind: 'double-read',
      theme: 0,
      values: [
        [8, 5, 12],
        [6, 9, 4],
        [10, 7, 11],
      ],
      row: 1,
      column: 2,
    },
    hint: 'Busca la fila de la persona y la columna del día: el número está donde se cruzan.',
  },
]

const optionLabel = (e: { survey: Survey; pick: number }) => labelsOf(e.survey)[e.pick]
export const doubleRowOrColumn = (e: { theme: number; along: 'row' | 'column'; index: number }) =>
  e.along === 'row' ? DOUBLE_THEMES[e.theme].rows[e.index] : DOUBLE_THEMES[e.theme].columns[e.index]

export function fourthStatsPrompt(e: FourthStatsExercise): string {
  switch (e.kind) {
    case 'tally':
      return `¿Cuántas marcas tiene «${optionLabel(e)}»?`
    case 'frequency-total':
      return '¿Cuántas personas han votado en total?'
    case 'bar-read':
      return `¿Cuántos votos tiene «${optionLabel(e)}»?`
    case 'bar-difference':
      return `¿Cuántos votos más tiene «${labelsOf(e.survey)[e.first]}» que «${labelsOf(e.survey)[e.second]}»?`
    case 'pictogram-read':
      return `¿Cuántos votos tiene «${optionLabel(e)}»?`
    case 'double-read': {
      const t = DOUBLE_THEMES[e.theme]
      return `¿Cuántos ${t.unit} hay en «${t.rows[e.row]}» y «${t.columns[e.column]}»?`
    }
    case 'double-total': {
      const t = DOUBLE_THEMES[e.theme]
      return `¿Cuántos ${t.unit} hay en total en «${doubleRowOrColumn(e)}»?`
    }
    case 'data-type':
      return `${DATA_EXAMPLES[e.example].text}: ¿qué tipo de dato es?`
    case 'record':
      return `¿Qué día hizo ${e.want === 'hot' ? 'más calor' : 'menos calor'}?`
  }
}

const sum = (numbers: number[]) => numbers.reduce((total, n) => total + n, 0)

export const totalOfDouble = (e: { values: number[][]; along: 'row' | 'column'; index: number }) =>
  sum(e.along === 'row' ? e.values[e.index] : e.values.map((row) => row[e.index]))

export function fourthStatsExpected(e: FourthStatsExercise): FourthStatsAnswer {
  switch (e.kind) {
    case 'tally':
    case 'bar-read':
      return e.survey.values[e.pick]
    case 'frequency-total':
      return sum(e.survey.values)
    case 'bar-difference':
      return e.survey.values[e.first] - e.survey.values[e.second]
    case 'pictogram-read':
      return e.survey.values[e.pick]
    case 'double-read':
      return e.values[e.row][e.column]
    case 'double-total':
      return totalOfDouble(e)
    case 'data-type':
      return DATA_EXAMPLES[e.example].type
    case 'record':
      return DAYS[e.temperatures.indexOf(e.want === 'hot' ? Math.max(...e.temperatures) : Math.min(...e.temperatures))]
  }
}

function hint(e: FourthStatsExercise): string {
  switch (e.kind) {
    case 'tally':
      return 'Cada grupo con la raya cruzada son 5. Suma los grupos y las marcas sueltas.'
    case 'frequency-total':
      return 'Suma los votos de todas las opciones.'
    case 'bar-read':
      return 'Mira dónde acaba la barra y lee la escala de la izquierda: va de 2 en 2.'
    case 'bar-difference':
      return 'Lee las dos barras y réstalas: la mayor menos la menor.'
    case 'pictogram-read':
      return 'Cuenta los dibujos y multiplica por lo que vale cada uno.'
    case 'double-read':
      return 'Busca la fila y la columna: el número está donde se cruzan.'
    case 'double-total':
      return e.along === 'row' ? 'Suma todos los números de esa fila.' : 'Suma todos los números de esa columna.'
    case 'data-type':
      return 'Los cualitativos son cualidades (colores, gustos). Los cuantitativos se miden o se cuentan con números.'
    case 'record':
      return e.want === 'hot' ? 'Busca el número más alto.' : 'Busca el número más bajo.'
  }
}

export function fourthStatsCheck(e: FourthStatsExercise, answer: FourthStatsAnswer) {
  const correct = answer === fourthStatsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthStatsSolve(e: FourthStatsExercise): string[] {
  switch (e.kind) {
    case 'tally': {
      const n = e.survey.values[e.pick]
      return [`${Math.floor(n / 5)} grupos de 5 son ${Math.floor(n / 5) * 5}.`, `Con ${n % 5} sueltas: ${n}.`]
    }
    case 'frequency-total':
      return [`${e.survey.values.join(' + ')} = ${sum(e.survey.values)}.`]
    case 'bar-read':
      return [`La barra de «${optionLabel(e)}» llega hasta ${e.survey.values[e.pick]}.`]
    case 'bar-difference': {
      const [a, b] = [e.survey.values[e.first], e.survey.values[e.second]]
      return [`Una tiene ${a} y la otra, ${b}.`, `${a} − ${b} = ${a - b}.`]
    }
    case 'pictogram-read': {
      const n = e.survey.values[e.pick] / e.key
      return [`Hay ${n} dibujos y cada uno vale ${e.key}.`, `${n} × ${e.key} = ${n * e.key}.`]
    }
    case 'double-read':
      return [`La fila y la columna se cruzan en ${e.values[e.row][e.column]}.`]
    case 'double-total': {
      const numbers = e.along === 'row' ? e.values[e.index] : e.values.map((row) => row[e.index])
      return [`${numbers.join(' + ')} = ${sum(numbers)}.`]
    }
    case 'data-type': {
      const { type } = DATA_EXAMPLES[e.example]
      return [type === 'cualitativo' ? 'Es una cualidad, no un número.' : 'Se mide o se cuenta con números.', `Es un dato ${type}.`]
    }
    case 'record': {
      const value = e.want === 'hot' ? Math.max(...e.temperatures) : Math.min(...e.temperatures)
      return [`La ${e.want === 'hot' ? 'más alta' : 'más baja'} es ${value} grados.`, `Fue el ${(fourthStatsExpected(e) as string).toLowerCase()}.`]
    }
  }
}
