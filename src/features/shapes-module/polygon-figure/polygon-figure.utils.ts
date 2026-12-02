export type Point = [number, number]

const CENTER = 100
const RADIUS = 66
/** Para que no todos los polígonos sean regulares. */
const STRETCH = [1, 0.85, 0.95, 0.8, 1, 0.9]

const round = (n: number) => Math.round(n * 100) / 100

/** Los vértices de un polígono de `sides` lados, girado `rotation` grados. */
export function pointsOf(sides: number, variant = 0, rotation = 0): Point[] {
  return Array.from({ length: sides }, (_, i) => {
    const angle = ((rotation + (i * 360) / sides) * Math.PI) / 180
    const radius = RADIUS * STRETCH[(i + variant * 2) % STRETCH.length]
    return [round(CENTER + radius * Math.cos(angle)), round(CENTER - radius * Math.sin(angle))]
  })
}

export const closedPath = (points: Point[]) => `M${points.map((p) => p.join(' ')).join('L')}Z`

/** Dibujos que no son polígonos: un círculo, una línea abierta y un semicírculo. */
export const NOT_POLYGONS = [
  { d: 'M30 100A70 70 0 1 0 170 100A70 70 0 1 0 30 100Z', open: false },
  { d: 'M25 150L65 50L105 140L145 55L180 130', open: true },
  { d: 'M25 135A75 75 0 0 1 175 135Z', open: false },
]

/** Dónde poner el número de un lado: fuera del polígono, a la altura de su mitad. */
export function labelAt(from: Point, to: Point): Point {
  const middle = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  const dx = middle[0] - CENTER
  const dy = middle[1] - CENTER
  const length = Math.hypot(dx, dy) || 1
  return [round(middle[0] + (dx / length) * 22), round(middle[1] + (dy / length) * 22)]
}
