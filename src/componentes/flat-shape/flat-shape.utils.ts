/** Un punto con la `y` hacia arriba, como en un dibujo de clase. */
export type Pt = [number, number]

export interface ShapeLabel {
  at: Pt
  text: string
  /** Cuánto se separa el texto del punto, en píxeles. */
  dx?: number
  dy?: number
}

export interface ShapeDrawing {
  points: Pt[]
  labels?: ShapeLabel[]
  /** Líneas discontinuas: alturas y diagonales. */
  dashed?: [Pt, Pt][]
  /** Vértices con un ángulo recto marcado. */
  rights?: number[]
}

export const WIDTH = 260
export const HEIGHT = 190
const PAD = 38

/** Escala y centra el dibujo en el lienzo, dándole la vuelta a la `y`. */
export function fitter(points: Pt[]) {
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const scale = Math.min((WIDTH - 2 * PAD) / (maxX - minX || 1), (HEIGHT - 2 * PAD) / (maxY - minY || 1))
  const offsetX = (WIDTH - (maxX - minX) * scale) / 2
  const offsetY = (HEIGHT - (maxY - minY) * scale) / 2
  const round = (n: number) => Math.round(n * 10) / 10
  return ([x, y]: Pt): Pt => [round(offsetX + (x - minX) * scale), round(HEIGHT - offsetY - (y - minY) * scale)]
}

/** El ángulo recto de un vértice, como tres puntos de la pequeña escuadra. */
export function rightMark(prev: Pt, vertex: Pt, next: Pt, size = 12): [Pt, Pt, Pt] {
  const unit = (to: Pt): Pt => {
    const length = Math.hypot(to[0] - vertex[0], to[1] - vertex[1]) || 1
    return [(to[0] - vertex[0]) / length, (to[1] - vertex[1]) / length]
  }
  const [u, w] = [unit(prev), unit(next)]
  return [
    [vertex[0] + u[0] * size, vertex[1] + u[1] * size],
    [vertex[0] + (u[0] + w[0]) * size, vertex[1] + (u[1] + w[1]) * size],
    [vertex[0] + w[0] * size, vertex[1] + w[1] * size],
  ]
}
