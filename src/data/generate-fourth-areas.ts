// Módulo 13 de 4.º, «Triángulos, cuadriláteros y áreas»: ejercicios, corrección y explicaciones.
import type { Pt, ShapeDrawing } from '../componentes/flat-shape/flat-shape.utils'
import { createRandom, type Random } from '../lib/random-seed'
import { areaOf, lShape, rectangle, type Footprint } from './generate-shapes'

export const TRIANGLE_BY_SIDES = ['equilátero', 'isósceles', 'escaleno'] as const
export const TRIANGLE_BY_ANGLES = ['rectángulo', 'acutángulo', 'obtusángulo'] as const
export const QUADS = ['cuadrado', 'rectángulo', 'rombo', 'romboide', 'trapecio'] as const
export type Quad = (typeof QUADS)[number]

export const QUAD_PROPERTIES: Record<Quad, string> = {
  cuadrado: 'Cuatro lados iguales y cuatro ángulos rectos',
  rectángulo: 'Lados opuestos iguales y cuatro ángulos rectos',
  rombo: 'Cuatro lados iguales y ángulos que no son rectos',
  romboide: 'Lados opuestos iguales y paralelos, y ángulos que no son rectos',
  trapecio: 'Solo dos lados paralelos',
}

export type FourthAreasExercise =
  | { kind: 'triangle-sides'; sides: [number, number, number] }
  | { kind: 'triangle-angles'; angles: [number, number, number] }
  | { kind: 'quad-name'; quad: Quad }
  | { kind: 'quad-property'; quad: Quad }
  | { kind: 'area-grid'; footprint: Footprint }
  | { kind: 'compare-area'; first: Footprint; second: Footprint }
  | { kind: 'area-rect'; w: number; h: number }
  | { kind: 'area-triangle'; base: number; height: number; apex: number }
  | { kind: 'area-rhombus'; big: number; small: number }
  | { kind: 'area-trapezoid'; major: number; minor: number; height: number }

export type FourthAreasAnswer = string | number

export const classifyBySides = ([a, b, c]: number[]) =>
  a === b && b === c ? 'equilátero' : a === b || b === c || a === c ? 'isósceles' : 'escaleno'

export const classifyByAngles = (angles: number[]) =>
  angles.includes(90) ? 'rectángulo' : angles.some((a) => a > 90) ? 'obtusángulo' : 'acutángulo'

/** Un triángulo con esos lados: el primero es el lado opuesto al vértice A, y así. */
export function triangleBySides([a, b, c]: number[]): ShapeDrawing {
  const x = (b * b + c * c - a * a) / (2 * c)
  const y = Math.sqrt(Math.max(b * b - x * x, 0.0001))
  const [A, B, C]: Pt[] = [[0, 0], [c, 0], [x, y]]
  const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  return {
    points: [A, B, C],
    labels: [
      { at: mid(A, B), text: `${c} cm`, dy: 18 },
      { at: mid(B, C), text: `${a} cm`, dx: 28 },
      { at: mid(A, C), text: `${b} cm`, dx: -28 },
    ],
  }
}

/** Un triángulo con esos ángulos en A, B y C. */
export function triangleByAngles([a, b, c]: number[]): ShapeDrawing {
  const rad = (d: number) => (d * Math.PI) / 180
  const side = Math.sin(rad(b)) / Math.sin(rad(c))
  const points: Pt[] = [[0, 0], [1, 0], [side * Math.cos(rad(a)), side * Math.sin(rad(a))]]
  return {
    points,
    labels: [
      { at: points[0], text: `${a}°`, dx: -4, dy: 18 },
      { at: points[1], text: `${b}°`, dx: 4, dy: 18 },
      { at: points[2], text: `${c}°`, dy: -16 },
    ],
    rights: [a, b, c].flatMap((d, i) => (d === 90 ? [i] : [])),
  }
}

const QUAD_POINTS: Record<Quad, Pt[]> = {
  cuadrado: [[0, 0], [1, 0], [1, 1], [0, 1]],
  rectángulo: [[0, 0], [1.7, 0], [1.7, 1], [0, 1]],
  rombo: [[0, 0.7], [0.6, 0], [1.2, 0.7], [0.6, 1.4]],
  romboide: [[0.5, 0], [2, 0], [1.5, 1], [0, 1]],
  trapecio: [[0.5, 0], [1.5, 0], [2, 1], [0, 1]],
}

export const quadDrawing = (quad: Quad): ShapeDrawing => ({
  points: QUAD_POINTS[quad],
  rights: quad === 'cuadrado' || quad === 'rectángulo' ? [0, 1, 2, 3] : [],
})

/** El dibujo de un ejercicio de área, con sus medidas puestas. */
export function areaDrawing(e: FourthAreasExercise): ShapeDrawing | null {
  switch (e.kind) {
    case 'area-rect': {
      const { w, h } = e
      return {
        points: [[0, 0], [w, 0], [w, h], [0, h]],
        labels: [
          { at: [w / 2, 0], text: `${w} cm`, dy: 18 },
          ...(w === h ? [] : [{ at: [w, h / 2] as Pt, text: `${h} cm`, dx: 28 }]),
        ],
        rights: [0, 1, 2, 3],
      }
    }
    case 'area-triangle': {
      const { base, height, apex } = e
      return {
        points: [[0, 0], [base, 0], [apex, height]],
        labels: [
          { at: [base / 2, 0], text: `${base} cm`, dy: 18 },
          { at: [apex, height / 2], text: `${height} cm`, dx: apex >= base / 2 ? -28 : 28 },
        ],
        dashed: [[[apex, height], [apex, 0]]],
      }
    }
    case 'area-rhombus': {
      const { big, small } = e
      return {
        points: [[0, small / 2], [big / 2, 0], [big, small / 2], [big / 2, small]],
        labels: [
          { at: [big / 4, small / 2], text: `${big} cm`, dy: -14 },
          { at: [big / 2, small / 4], text: `${small} cm`, dx: 28 },
        ],
        dashed: [[[0, small / 2], [big, small / 2]], [[big / 2, 0], [big / 2, small]]],
      }
    }
    case 'area-trapezoid': {
      const { major, minor, height } = e
      const o = (major - minor) / 2
      return {
        points: [[0, 0], [major, 0], [major - o, height], [o, height]],
        labels: [
          { at: [major / 2, 0], text: `${major} cm`, dy: 18 },
          { at: [major / 2, height], text: `${minor} cm`, dy: -14 },
          { at: [o, height / 2], text: `${height} cm`, dx: 28 },
        ],
        dashed: [[[o, height], [o, 0]]],
      }
    }
    default:
      return null
  }
}


function triangleSides(random: Random): FourthAreasExercise {
  const kind = random.pick(TRIANGLE_BY_SIDES)
  if (kind === 'equilátero') {
    const n = random.int(3, 9)
    return { kind: 'triangle-sides', sides: [n, n, n] }
  }
  if (kind === 'isósceles') {
    const n = random.int(4, 9)
    let m = n
    while (m === n) m = random.int(2, 2 * n - 1)
    return { kind: 'triangle-sides', sides: random.shuffle([n, n, m]) as [number, number, number] }
  }
  for (;;) {
    const [a, b, c] = [random.int(3, 12), random.int(3, 12), random.int(3, 12)]
    if (new Set([a, b, c]).size === 3 && a + b > c && a + c > b && b + c > a) return { kind: 'triangle-sides', sides: [a, b, c] }
  }
}

function triangleAngles(random: Random): FourthAreasExercise {
  const kind = random.pick(TRIANGLE_BY_ANGLES)
  let angles: number[]
  if (kind === 'rectángulo') {
    const a = random.int(2, 7) * 10
    angles = [90, a, 90 - a]
  } else if (kind === 'acutángulo') {
    const a = random.int(4, 7) * 10
    const b = random.int(4, 7) * 10
    angles = [a, b, 180 - a - b]
  } else {
    const big = random.int(10, 13) * 10
    const a = random.int(2, 4) * 10
    angles = [big, a, 180 - big - a]
  }
  // Un triángulo con un ángulo de 10° o menos no se distingue en el dibujo.
  if (angles.some((a) => a < 15 || a >= 90 + (kind === 'obtusángulo' ? 90 : 0)) && kind !== 'rectángulo') {
    return triangleAngles(random)
  }
  return { kind: 'triangle-angles', angles: random.shuffle(angles) as [number, number, number] }
}

const figure = (random: Random): Footprint =>
  random.pick([
    () => rectangle(random.int(2, 5), random.int(2, 4)),
    () => lShape(random.int(3, 5), random.int(3, 4), random.int(1, 2), random.int(1, 2)),
  ])()

function compareArea(random: Random): FourthAreasExercise {
  if (random.int(1, 4) === 1) {
    const [a, b] = [random.int(2, 5), random.int(2, 5)]
    return { kind: 'compare-area', first: rectangle(a, b), second: rectangle(b, a) }
  }
  for (;;) {
    const [first, second] = [figure(random), figure(random)]
    if (areaOf(first) !== areaOf(second)) return { kind: 'compare-area', first, second }
  }
}

function areaTriangle(random: Random): FourthAreasExercise {
  const base = random.int(4, 12)
  let height = random.int(3, 10)
  if ((base * height) % 2) height += 1
  return { kind: 'area-triangle', base, height, apex: random.pick([0, base, random.int(1, base - 1)]) }
}

function areaRhombus(random: Random): FourthAreasExercise {
  const big = random.int(4, 12)
  let small = random.int(2, 10)
  if ((big * small) % 2) small += 1
  return { kind: 'area-rhombus', big, small }
}

function areaTrapezoid(random: Random): FourthAreasExercise {
  const major = random.int(3, 6) * 2
  const minor = major - random.int(1, Math.floor(major / 2) - 1) * 2
  const height = random.int(2, 8)
  return { kind: 'area-trapezoid', major, minor: Math.max(2, minor), height: (major + Math.max(2, minor)) * height % 2 ? height + 1 : height }
}

const MAKERS: ((random: Random) => FourthAreasExercise)[] = [
  triangleSides,
  triangleAngles,
  (random) => ({ kind: 'quad-name', quad: random.pick(QUADS) }),
  (random) => ({ kind: 'quad-property', quad: random.pick(QUADS) }),
  (random) => ({ kind: 'area-grid', footprint: figure(random) }),
  compareArea,
  (random) => {
    const w = random.int(3, 12)
    // Una de cada cuatro es un cuadrado.
    return { kind: 'area-rect', w, h: random.int(1, 4) === 1 ? w : random.int(3, 12) }
  },
  areaTriangle,
  areaRhombus,
  areaTrapezoid,
]

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthAreasSeries(seed: number): FourthAreasExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthAreasExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_AREAS_GUIDED: { exercise: FourthAreasExercise; hint: string }[] = [
  {
    exercise: { kind: 'area-triangle', base: 8, height: 5, apex: 3 },
    hint: 'El triángulo es la mitad de un rectángulo con su misma base y altura: base por altura, entre 2.',
  },
  {
    exercise: { kind: 'triangle-sides', sides: [5, 5, 8] },
    hint: 'Mira cuántos lados miden lo mismo: los tres, dos o ninguno.',
  },
]

export const optionsOf = (e: FourthAreasExercise): { value: string; label: string }[] => {
  const words = (items: readonly string[]) => items.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }))
  switch (e.kind) {
    case 'triangle-sides':
      return words(TRIANGLE_BY_SIDES)
    case 'triangle-angles':
      return words(TRIANGLE_BY_ANGLES)
    case 'quad-name':
    case 'quad-property': {
      // Cinco opciones son muchas: se dejan cuatro, con la buena.
      const others = QUADS.filter((q) => q !== e.quad)
      const dropped = others[(e.quad.length + 1) % others.length]
      return words(QUADS.filter((q) => q !== dropped))
    }
    case 'compare-area':
      return [
        { value: 'A', label: 'La A' },
        { value: 'B', label: 'La B' },
        { value: 'igual', label: 'Igual' },
      ]
    default:
      return []
  }
}


const rectArea = (e: { w: number; h: number }) => e.w * e.h

export function fourthAreasExpected(e: FourthAreasExercise): FourthAreasAnswer {
  switch (e.kind) {
    case 'triangle-sides':
      return classifyBySides(e.sides)
    case 'triangle-angles':
      return classifyByAngles(e.angles)
    case 'quad-name':
    case 'quad-property':
      return e.quad
    case 'area-grid':
      return areaOf(e.footprint)
    case 'compare-area':
      return areaOf(e.first) === areaOf(e.second) ? 'igual' : areaOf(e.first) > areaOf(e.second) ? 'A' : 'B'
    case 'area-rect':
      return rectArea(e)
    case 'area-triangle':
      return (e.base * e.height) / 2
    case 'area-rhombus':
      return (e.big * e.small) / 2
    case 'area-trapezoid':
      return ((e.major + e.minor) * e.height) / 2
  }
}

export function fourthAreasPrompt(e: FourthAreasExercise): string {
  switch (e.kind) {
    case 'triangle-sides':
      return '¿Cómo es este triángulo según sus lados?'
    case 'triangle-angles':
      return '¿Cómo es este triángulo según sus ángulos?'
    case 'quad-name':
      return '¿Qué cuadrilátero es?'
    case 'quad-property':
      return `¿Qué cuadrilátero tiene esto? ${QUAD_PROPERTIES[e.quad]}.`
    case 'area-grid':
      return 'Cuenta los cuadrados: ¿cuánta área tiene la figura?'
    case 'compare-area':
      return '¿Qué figura tiene más área?'
    case 'area-rect':
      return `Calcula el área del ${e.w === e.h ? 'cuadrado' : 'rectángulo'}`
    case 'area-triangle':
      return 'Calcula el área del triángulo'
    case 'area-rhombus':
      return 'Calcula el área del rombo'
    case 'area-trapezoid':
      return 'Calcula el área del trapecio'
  }
}

function hint(e: FourthAreasExercise): string {
  switch (e.kind) {
    case 'triangle-sides':
      return 'Equilátero: tres lados iguales. Isósceles: dos iguales. Escaleno: los tres distintos.'
    case 'triangle-angles':
      return 'Rectángulo: un ángulo de 90°. Acutángulo: los tres menores de 90°. Obtusángulo: uno mayor de 90°.'
    case 'quad-name':
    case 'quad-property':
      return 'Mira los lados (iguales o paralelos) y los ángulos (rectos o no).'
    case 'area-grid':
      return 'Cada cuadrado es una unidad de área: cuéntalos todos.'
    case 'compare-area':
      return 'Cuenta los cuadrados de cada figura y compara.'
    case 'area-rect':
      return 'El área del rectángulo es base por altura.'
    case 'area-triangle':
      return 'El área del triángulo es base por altura, entre 2.'
    case 'area-rhombus':
      return 'El área del rombo es diagonal mayor por diagonal menor, entre 2.'
    case 'area-trapezoid':
      return 'El área del trapecio es (base mayor + base menor) por la altura, entre 2.'
  }
}

export function fourthAreasCheck(e: FourthAreasExercise, answer: FourthAreasAnswer) {
  const correct = answer === fourthAreasExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthAreasSolve(e: FourthAreasExercise): string[] {
  switch (e.kind) {
    case 'triangle-sides':
      return [`Los lados miden ${e.sides.join(', ')} cm.`, `Es un triángulo ${classifyBySides(e.sides)}.`]
    case 'triangle-angles':
      return [`Los ángulos miden ${e.angles.join('°, ')}°.`, `Es un triángulo ${classifyByAngles(e.angles)}.`]
    case 'quad-name':
    case 'quad-property':
      return [`${QUAD_PROPERTIES[e.quad]}: es un ${e.quad}.`]
    case 'area-grid':
      return [`Hay ${areaOf(e.footprint)} cuadrados: el área es ${areaOf(e.footprint)} cuadrados.`]
    case 'compare-area': {
      const [a, b] = [areaOf(e.first), areaOf(e.second)]
      return [`La A tiene ${a} cuadrados y la B, ${b}.`, a === b ? 'Tienen el mismo área.' : `Tiene más la ${a > b ? 'A' : 'B'}.`]
    }
    case 'area-rect':
      return [`${e.w} × ${e.h} = ${rectArea(e)} cm².`]
    case 'area-triangle':
      return [`${e.base} × ${e.height} = ${e.base * e.height}.`, `${e.base * e.height} : 2 = ${(e.base * e.height) / 2} cm².`]
    case 'area-rhombus':
      return [`${e.big} × ${e.small} = ${e.big * e.small}.`, `${e.big * e.small} : 2 = ${(e.big * e.small) / 2} cm².`]
    case 'area-trapezoid':
      return [`${e.major} + ${e.minor} = ${e.major + e.minor}, y ${e.major + e.minor} × ${e.height} = ${(e.major + e.minor) * e.height}.`, `${(e.major + e.minor) * e.height} : 2 = ${fourthAreasExpected(e)} cm².`]
  }
}
