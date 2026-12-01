import type { LineKind, Relation, Shape } from '../../../data/generate-geometry'

export type Figure =
  | { type: 'line-kind'; kind: LineKind }
  | { type: 'shape'; shape: Shape; variant?: number }
  | { type: 'relation'; relation: Relation; crossing: number }
  | { type: 'angle'; degrees: number }

export interface Drawing {
  /** Trazos, en el orden en que se dibujan. */
  strokes: string[]
  /** Extremos que son un punto. */
  dots?: [number, number][]
  /** Puntas de flecha: la línea sigue. */
  arrows?: string[]
  arc?: string
}

const LEFT_ARROW = 'M34 86L18 100L34 114'
const RIGHT_ARROW = 'M166 86L182 100L166 114'

const SHAPE_PATHS: Record<Shape, string[]> = {
  recta: ['M20 100H180', 'M20 100H180'],
  curva: ['M20 120C50 30 85 30 105 100S160 175 180 70', 'M25 140C25 30 175 30 175 140'],
  poligonal: ['M20 135L60 60L100 130L140 65L180 120', 'M25 60H80V135H135V75H178'],
}

/** El punto a `radius` del centro, con el ángulo medido como en clase: hacia arriba. */
export function polar(degrees: number, radius: number): [number, number] {
  const radians = (degrees * Math.PI) / 180
  const round = (n: number) => Math.round(n * 100) / 100
  return [round(100 + radius * Math.cos(radians)), round(100 - radius * Math.sin(radians))]
}

/** Una figura dentro de un lienzo de 200 × 200. */
export function drawingOf(figure: Figure): Drawing {
  switch (figure.type) {
    case 'line-kind':
      if (figure.kind === 'segmento') return { strokes: ['M30 100H170'], dots: [[30, 100], [170, 100]] }
      if (figure.kind === 'semirrecta') return { strokes: ['M30 100H180'], dots: [[30, 100]], arrows: [RIGHT_ARROW] }
      return { strokes: ['M20 100H180'], arrows: [LEFT_ARROW, RIGHT_ARROW] }
    case 'shape':
      return { strokes: [SHAPE_PATHS[figure.shape][figure.variant ?? 0]] }
    case 'relation': {
      if (figure.relation === 'paralelas') return { strokes: ['M25 70H175', 'M25 130H175'] }
      const from = polar(figure.crossing, 78)
      const to = polar(figure.crossing + 180, 78)
      return { strokes: ['M20 100H180', `M${from.join(' ')}L${to.join(' ')}`] }
    }
    case 'angle': {
      const { degrees } = figure
      const start = polar(0, 30)
      const end = polar(degrees, 30)
      return {
        strokes: [`M100 100L${polar(0, 78).join(' ')}`, `M100 100L${polar(degrees, 78).join(' ')}`],
        dots: [[100, 100]],
        arc: `M${start.join(' ')}A30 30 0 0 0 ${end.join(' ')}`,
      }
    }
  }
}
