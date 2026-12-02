// Módulo 8 de 3.º, «Figuras planas»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'

export const POLYGON_NAMES: Record<number, string> = {
  3: 'triángulo',
  4: 'cuadrilátero',
  5: 'pentágono',
  6: 'hexágono',
}
export const SIDE_COUNTS = [3, 4, 5, 6]

/** Figura hecha de cuadrados unidad. Las casillas se numeran por filas, de arriba abajo. */
export interface Footprint {
  columns: number
  rows: number
  cells: number[]
}

/** Segmentos de la vuelta a una figura: `[x1, y1, x2, y2]` en unidades de cuadrado. */
export type Edge = [number, number, number, number]

export type ShapesExercise =
  | { kind: 'polygon-name'; sides: number; rotation: number; variant: number }
  /** `sides` es 0 si no es un polígono; entonces `variant` elige uno de los tres dibujos. */
  | { kind: 'is-polygon'; sides: number; rotation: number; variant: number }
  | { kind: 'vertices'; sides: number; rotation: number; variant: number }
  | { kind: 'rect-kind'; footprint: Footprint }
  | { kind: 'perimeter-grid'; footprint: Footprint }
  | { kind: 'area-grid'; footprint: Footprint }
  | { kind: 'perimeter-sides'; lengths: number[]; rotation: number; variant: number }

export type ShapesAnswer = string | number

export const rectangle = (columns: number, rows: number): Footprint => ({
  columns,
  rows,
  cells: Array.from({ length: columns * rows }, (_, i) => i),
})

/** Un rectángulo al que se le quita el rincón de arriba a la derecha. */
export function lShape(columns: number, rows: number, cutColumns: number, cutRows: number): Footprint {
  const cells = rectangle(columns, rows).cells.filter(
    (cell) => !(cell % columns >= columns - cutColumns && Math.floor(cell / columns) < cutRows),
  )
  return { columns, rows, cells }
}

export const areaOf = (shape: Footprint) => shape.cells.length

/** Los lados de las casillas que no tienen otra casilla al lado. */
export function edgesOf({ columns, cells }: Footprint): Edge[] {
  const has = (x: number, y: number) => x >= 0 && x < columns && y >= 0 && cells.includes(y * columns + x)
  const edges: Edge[] = []
  for (const cell of cells) {
    const x = cell % columns
    const y = Math.floor(cell / columns)
    if (!has(x, y - 1)) edges.push([x, y, x + 1, y])
    if (!has(x + 1, y)) edges.push([x + 1, y, x + 1, y + 1])
    if (!has(x, y + 1)) edges.push([x, y + 1, x + 1, y + 1])
    if (!has(x - 1, y)) edges.push([x, y, x, y + 1])
  }
  return edges
}

export const perimeterOf = (shape: Footprint) => edgesOf(shape).length

const isSquare = ({ columns, rows }: Footprint) => columns === rows

function polygon(random: Random, sides: number) {
  return { sides, rotation: random.int(0, 359), variant: random.int(0, 1) }
}

function rectKind(random: Random): ShapesExercise {
  if (random.int(0, 1)) {
    const size = random.int(2, 4)
    return { kind: 'rect-kind', footprint: rectangle(size, size) }
  }
  const columns = random.int(3, 6)
  const rows = random.pick([2, 3, 4].filter((n) => n !== columns))
  return { kind: 'rect-kind', footprint: rectangle(columns, rows) }
}

function perimeterGrids(random: Random): ShapesExercise[] {
  const first = rectangle(random.int(3, 7), random.int(2, 4))
  for (;;) {
    const second = rectangle(random.int(3, 7), random.int(2, 4))
    if (perimeterOf(second) !== perimeterOf(first)) {
      return [
        { kind: 'perimeter-grid', footprint: first },
        { kind: 'perimeter-grid', footprint: second },
      ]
    }
  }
}

/** Un rectángulo y una figura en L, para que no todo sea «ancho por alto». */
function areaGrids(random: Random): ShapesExercise[] {
  const columns = random.int(5, 6)
  const rows = random.int(3, 4)
  return [
    { kind: 'area-grid', footprint: rectangle(random.int(3, 6), random.int(2, 4)) },
    { kind: 'area-grid', footprint: lShape(columns, rows, random.int(1, 2), random.int(1, rows - 2)) },
  ]
}

function perimeterSides(random: Random): ShapesExercise {
  const count = random.int(3, 4)
  return {
    kind: 'perimeter-sides',
    lengths: Array.from({ length: count }, () => random.int(2, 9)),
    rotation: random.int(0, 359),
    variant: 0,
  }
}

/** Dos nombres, un polígono o no, un vértice, un cuadrado o rectángulo, dos perímetros y dos áreas. */
export function shapesSeries(seed: number): ShapesExercise[] {
  const random = createRandom(seed)
  const [first, second, third, fourth] = random.shuffle(SIDE_COUNTS)
  return random.shuffle<ShapesExercise>([
    { kind: 'polygon-name', ...polygon(random, first) },
    { kind: 'polygon-name', ...polygon(random, second) },
    // Casi siempre un polígono; a veces uno que no lo es, con 0 lados y un dibujo de los tres.
    random.int(0, 2) === 0
      ? { kind: 'is-polygon', sides: 0, rotation: random.int(0, 359), variant: random.int(0, 2) }
      : { kind: 'is-polygon', ...polygon(random, third) },
    { kind: 'vertices', ...polygon(random, fourth) },
    rectKind(random),
    ...perimeterGrids(random),
    ...areaGrids(random),
    perimeterSides(random),
  ])
}

export const SHAPES_GUIDED: { exercise: ShapesExercise; hint: string }[] = [
  {
    exercise: { kind: 'perimeter-grid', footprint: rectangle(4, 2) },
    hint: 'Recorre el borde con el dedo y cuenta cada lado de cuadrado, o suma los cuatro lados.',
  },
  {
    exercise: { kind: 'area-grid', footprint: lShape(4, 3, 1, 1) },
    hint: 'Cuenta los cuadrados de dentro, fila a fila. Los que faltan en el rincón no cuentan.',
  },
]

export function shapesPrompt(e: ShapesExercise): string {
  switch (e.kind) {
    case 'polygon-name':
      return '¿Cómo se llama este polígono?'
    case 'is-polygon':
      return '¿Es un polígono?'
    case 'vertices':
      return '¿Cuántos vértices tiene?'
    case 'rect-kind':
      return '¿Qué figura es?'
    case 'perimeter-grid':
      return '¿Cuánto mide el perímetro? Cuenta lados de cuadrado'
    case 'area-grid':
      return '¿Cuál es el área? Cuenta cuadrados'
    case 'perimeter-sides':
      return '¿Cuánto mide el perímetro, en centímetros?'
  }
}

export function shapesExpected(e: ShapesExercise): ShapesAnswer {
  switch (e.kind) {
    case 'polygon-name':
      return POLYGON_NAMES[e.sides]
    case 'is-polygon':
      return e.sides > 0 ? 'sí' : 'no'
    case 'vertices':
      return e.sides
    case 'rect-kind':
      return isSquare(e.footprint) ? 'cuadrado' : 'rectángulo'
    case 'perimeter-grid':
      return perimeterOf(e.footprint)
    case 'area-grid':
      return areaOf(e.footprint)
    case 'perimeter-sides':
      return e.lengths.reduce((total, n) => total + n, 0)
  }
}

function hint(e: ShapesExercise, answer: ShapesAnswer): string {
  switch (e.kind) {
    case 'polygon-name':
      return 'Cuenta los lados: tres es triángulo, cuatro cuadrilátero, cinco pentágono y seis hexágono.'
    case 'is-polygon':
      return 'Comprueba dos cosas: que esté cerrada y que todos sus lados sean rectos.'
    case 'vertices':
      return 'Los vértices son las esquinas. Hay tantas como lados.'
    case 'rect-kind':
      return 'Compara el ancho y el alto: el cuadrado tiene los cuatro lados iguales.'
    case 'perimeter-grid':
      return Number(answer) < Number(shapesExpected(e))
        ? 'Faltan lados por contar. Recorre todo el borde, sin saltarte ninguno.'
        : 'Has contado de más. Cada lado de cuadrado del borde se cuenta una sola vez.'
    case 'area-grid':
      return 'Cuenta los cuadrados de dentro, fila a fila, y no cuentes los lados.'
    case 'perimeter-sides':
      return 'El perímetro es la suma de todos los lados. Ve sumándolos de uno en uno.'
  }
}

export function shapesCheck(e: ShapesExercise, answer: ShapesAnswer) {
  const correct = answer === shapesExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

/** La solución explicada, frase a frase. */
export function shapesSolve(e: ShapesExercise): string[] {
  switch (e.kind) {
    case 'polygon-name':
      return [`Tiene ${e.sides} lados: es un ${POLYGON_NAMES[e.sides]}.`]
    case 'is-polygon':
      return e.sides > 0
        ? ['Está cerrada y todos sus lados son rectos: es un polígono.']
        : ['Tiene una curva o está abierta: no es un polígono.']
    case 'vertices':
      return [`Tiene ${e.sides} lados y tantos vértices como lados: ${e.sides}.`]
    case 'rect-kind': {
      const { columns, rows } = e.footprint
      return isSquare(e.footprint)
        ? [`Mide ${columns} de ancho y ${rows} de alto, y sus cuatro lados son iguales: es un cuadrado.`]
        : [`Mide ${columns} de ancho y ${rows} de alto, así que los lados no son todos iguales: es un rectángulo.`]
    }
    case 'perimeter-grid':
      return [`El borde tiene ${perimeterOf(e.footprint)} lados de cuadrado: el perímetro es ${perimeterOf(e.footprint)}.`]
    case 'area-grid':
      return [`Dentro caben ${areaOf(e.footprint)} cuadrados: el área es ${areaOf(e.footprint)}.`]
    case 'perimeter-sides':
      return [`${e.lengths.join(' + ')} = ${shapesExpected(e)} cm.`]
  }
}
