// Módulo 3 de 3.º, «Rectas y ángulos»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'

export const LINE_KINDS = ['recta', 'semirrecta', 'segmento'] as const
export const SHAPES = ['recta', 'curva', 'poligonal'] as const
export const RELATIONS = ['paralelas', 'secantes', 'perpendiculares'] as const
export const ANGLES = ['agudo', 'recto', 'obtuso', 'llano'] as const

export type LineKind = (typeof LINE_KINDS)[number]
export type Shape = (typeof SHAPES)[number]
export type Relation = (typeof RELATIONS)[number]
export type AngleKind = (typeof ANGLES)[number]

/** Cuadrícula de posiciones: columnas con letra y filas con número, de abajo arriba. */
export const GRID_COLUMNS = ['A', 'B', 'C', 'D', 'E'] as const
export const GRID_ROWS = [1, 2, 3, 4, 5] as const

/** Tablero de simetría, con el eje entre las dos mitades. Las casillas se numeran por filas. */
export const BOARD = { columns: 6, rows: 5 }

export type GeometryExercise =
  | { kind: 'line-kind'; answer: LineKind; rotation: number }
  | { kind: 'shape'; answer: Shape; rotation: number; variant: number }
  /** `crossing` es el ángulo con el que se cortan. */
  | { kind: 'relation'; answer: Relation; rotation: number; crossing: number }
  | { kind: 'angle'; degrees: number; rotation: number }
  | { kind: 'locate'; cell: string; options: string[] }
  | { kind: 'tap-cell'; cell: string }
  | { kind: 'which-symmetric'; options: number[][]; answer: number }
  | { kind: 'complete'; left: number[] }

export type GeometryAnswer = string | number | number[]

const column = (cell: number) => cell % BOARD.columns
const row = (cell: number) => Math.floor(cell / BOARD.columns)
const sorted = (cells: number[]) => cells.toSorted((a, b) => a - b)

/** La pareja de una casilla al otro lado del eje. */
export const mirror = (cell: number) => row(cell) * BOARD.columns + (BOARD.columns - 1 - column(cell))

export const isSymmetric = (cells: number[]) => cells.every((cell) => cells.includes(mirror(cell)))

export const angleKind = (degrees: number): AngleKind =>
  degrees < 90 ? 'agudo' : degrees === 90 ? 'recto' : degrees < 180 ? 'obtuso' : 'llano'

/** Lejos de los 90° para que se distinga a simple vista. */
function degreesOf(kind: AngleKind, random: Random) {
  if (kind === 'agudo') return random.int(25, 65)
  if (kind === 'obtuso') return random.int(115, 155)
  return kind === 'recto' ? 90 : 180
}

/** Una mitad izquierda de piezas unidas que toca el eje. */
function halfShape(random: Random) {
  const half = BOARD.columns / 2
  const cells = [random.int(0, BOARD.rows - 1) * BOARD.columns + half - 1]
  const size = random.int(4, 6)
  while (cells.length < size) {
    const from = random.pick(cells)
    const [dx, dy] = random.pick([
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
    const x = column(from) + dx
    const y = row(from) + dy
    const next = y * BOARD.columns + x
    if (x >= 0 && x < half && y >= 0 && y < BOARD.rows && !cells.includes(next)) cells.push(next)
  }
  return sorted(cells)
}

function whichSymmetric(random: Random): GeometryExercise {
  for (;;) {
    const left = halfShape(random)
    const right = left.map(mirror)
    const good = sorted([...left, ...right])
    // Trampa 1: la mitad copiada sin voltear. Trampa 2: una casilla fuera de su sitio.
    const copied = sorted([...left, ...left.map((cell) => cell + BOARD.columns / 2)])
    const moved = random.pick(right)
    const free = Array.from({ length: BOARD.columns * BOARD.rows }, (_, i) => i).filter(
      (cell) => column(cell) >= BOARD.columns / 2 && !right.includes(cell),
    )
    const shifted = sorted([...left, ...right.filter((cell) => cell !== moved), random.pick(free)])
    // Si la mitad es simétrica por sí sola, la copia también lo sería.
    if (isSymmetric(copied) || isSymmetric(shifted)) continue
    const options = random.shuffle([good, copied, shifted])
    return { kind: 'which-symmetric', options, answer: options.indexOf(good) }
  }
}

const cellName = (x: number, y: number) => `${GRID_COLUMNS[x]}${GRID_ROWS[y]}`

/** Columna y fila distintas, para que cambiarlas de orden sea un error posible. */
function offDiagonal(random: Random) {
  const x = random.int(0, 4)
  const y = (x + random.int(1, 4)) % 5
  return [x, y]
}

function locate(random: Random): GeometryExercise {
  const [x, y] = offDiagonal(random)
  const cell = cellName(x, y)
  const swapped = cellName(y, x)
  const near = random.shuffle([cellName((x + 1) % 5, y), cellName(x, (y + 1) % 5), cellName((x + 4) % 5, y)])
  const wrong = [...new Set([swapped, ...near])].filter((c) => c !== cell).slice(0, 3)
  return { kind: 'locate', cell, options: random.shuffle([cell, ...wrong]) }
}

function relation(random: Random, answer: Relation): GeometryExercise {
  const crossing = answer === 'secantes' ? random.int(35, 55) : answer === 'paralelas' ? 0 : 90
  return { kind: 'relation', answer, rotation: random.int(0, 179), crossing }
}

/** Una de líneas, una de trazos, dos de posiciones, dos de ángulos, dos de plano y dos de simetría. */
export function geometrySeries(seed: number): GeometryExercise[] {
  const random = createRandom(seed)
  const [x, y] = offDiagonal(random)
  const angles = random.shuffle(ANGLES).slice(0, 2)
  return random.shuffle<GeometryExercise>([
    { kind: 'line-kind', answer: random.pick(LINE_KINDS), rotation: random.int(-40, 40) },
    { kind: 'shape', answer: random.pick(SHAPES), rotation: random.int(-20, 20), variant: random.int(0, 1) },
    ...random.shuffle(RELATIONS).slice(0, 2).map((r) => relation(random, r)),
    ...angles.map(
      (kind): GeometryExercise => ({ kind: 'angle', degrees: degreesOf(kind, random), rotation: random.int(0, 359) }),
    ),
    locate(random),
    { kind: 'tap-cell', cell: cellName(x, y) },
    whichSymmetric(random),
    { kind: 'complete', left: halfShape(random) },
  ])
}

export const GEOMETRY_GUIDED: { exercise: GeometryExercise; hint: string }[] = [
  {
    exercise: { kind: 'angle', degrees: 130, rotation: 0 },
    hint: 'Imagina la esquina de un folio dentro del ángulo. ¿Se abre más o menos que ella?',
  },
  {
    exercise: { kind: 'complete', left: [8, 13, 14, 20] },
    hint: 'La línea es un espejo. Toca a la derecha las casillas que se verían reflejadas.',
  },
]

export function geometryPrompt(e: GeometryExercise): string {
  switch (e.kind) {
    case 'line-kind':
      return '¿Qué es?'
    case 'shape':
      return '¿Qué clase de línea es?'
    case 'relation':
      return '¿Cómo son estas dos rectas?'
    case 'angle':
      return '¿Qué ángulo es?'
    case 'locate':
      return '¿En qué casilla está la estrella?'
    case 'tap-cell':
      return `Toca la casilla ${e.cell}`
    case 'which-symmetric':
      return '¿Qué figura es simétrica?'
    case 'complete':
      return 'Completa la figura simétrica'
  }
}

export function geometryExpected(e: GeometryExercise): GeometryAnswer {
  switch (e.kind) {
    case 'line-kind':
    case 'shape':
    case 'relation':
    case 'which-symmetric':
      return e.answer
    case 'angle':
      return angleKind(e.degrees)
    case 'locate':
    case 'tap-cell':
      return e.cell
    case 'complete':
      return sorted(e.left.map(mirror))
  }
}

const POSITION_HINT = 'Primero la letra, de izquierda a derecha. Después el número, de abajo arriba.'

function hint(e: GeometryExercise, answer: GeometryAnswer): string {
  switch (e.kind) {
    case 'line-kind':
      return 'Mira los extremos: un punto es un final; una flecha quiere decir que sigue.'
    case 'shape':
      return 'Recórrela con el dedo: ¿sigue recta, se curva o hace esquinas?'
    case 'relation':
      return 'Imagina que siguen. ¿Se cruzan? Si se cruzan, ¿forman ángulos rectos?'
    case 'angle':
      return 'Compáralo con la esquina de un folio, que es un ángulo recto.'
    case 'locate':
    case 'tap-cell':
      return POSITION_HINT
    case 'which-symmetric':
      return 'Imagina que doblas por la línea: las dos mitades tienen que coincidir.'
    case 'complete': {
      const expected = geometryExpected(e) as number[]
      const given = answer as number[]
      if (given.some((cell) => !expected.includes(cell))) {
        return 'Hay casillas que no tienen pareja. Cada una va a la misma distancia de la línea.'
      }
      return 'Vas bien, pero faltan casillas.'
    }
  }
}

export function geometryCheck(e: GeometryExercise, answer: GeometryAnswer) {
  const correct = JSON.stringify(answer) === JSON.stringify(geometryExpected(e))
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

const LINE_FACTS: Record<LineKind, string> = {
  recta: 'No tiene principio ni final: es una recta.',
  semirrecta: 'Empieza en un punto y no termina: es una semirrecta.',
  segmento: 'Va de un punto a otro: es un segmento.',
}

const SHAPE_FACTS: Record<Shape, string> = {
  recta: 'Va siempre en la misma dirección: es una línea recta.',
  curva: 'Cambia de dirección poco a poco, sin esquinas: es una línea curva.',
  poligonal: 'Está hecha de trozos rectos unidos: es una línea poligonal.',
}

const RELATION_FACTS: Record<Relation, string> = {
  paralelas: 'Nunca se cruzan, aunque sigan: son paralelas.',
  secantes: 'Se cruzan sin formar ángulos rectos: son secantes.',
  perpendiculares: 'Se cruzan formando cuatro ángulos rectos: son perpendiculares.',
}

const ANGLE_FACTS: Record<AngleKind, string> = {
  agudo: 'Se abre menos que un ángulo recto: es agudo.',
  recto: 'Se abre como la esquina de un folio: es recto.',
  obtuso: 'Se abre más que un ángulo recto: es obtuso.',
  llano: 'Sus lados forman una línea recta: es llano.',
}

/** La solución explicada, frase a frase. */
export function geometrySolve(e: GeometryExercise): string[] {
  switch (e.kind) {
    case 'line-kind':
      return [LINE_FACTS[e.answer]]
    case 'shape':
      return [SHAPE_FACTS[e.answer]]
    case 'relation':
      return [RELATION_FACTS[e.answer]]
    case 'angle':
      return [ANGLE_FACTS[angleKind(e.degrees)]]
    case 'locate':
    case 'tap-cell':
      return [`En ${e.cell}, la ${e.cell[0]} es la columna y el ${e.cell[1]} es la fila, contando desde abajo.`]
    case 'which-symmetric':
      return [
        `Es la figura ${'ABC'[e.answer]}.`,
        'Al doblarla por la línea, cada casilla cae justo encima de su pareja.',
      ]
    case 'complete':
      return ['Cada casilla tiene su pareja al otro lado, en la misma fila y a la misma distancia de la línea.']
  }
}
