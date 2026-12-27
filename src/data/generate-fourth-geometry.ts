// Módulo 9 de 4.º, «Rectas, polígonos y circunferencia»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import { ANGLES, LINE_KINDS, RELATIONS, angleKind, type AngleKind, type LineKind, type Relation } from './generate-geometry'
import type { CirclePart } from '../componentes/circle-figure/circle-figure'

export const REGULAR_SIDES = [3, 4, 5, 6, 8] as const
export const POLYGON_NAMES: Record<number, string> = {
  3: 'triángulo',
  4: 'cuadrado',
  5: 'pentágono',
  6: 'hexágono',
  8: 'octógono',
}

export const CIRCLE_PARTS = ['radio', 'diámetro', 'cuerda', 'arco', 'tangente', 'sector circular'] as const
export type CircleName = (typeof CIRCLE_PARTS)[number]
export const PART_FIGURE: Record<CircleName, CirclePart> = {
  radio: 'radius',
  diámetro: 'diameter',
  cuerda: 'chord',
  arco: 'arc',
  tangente: 'tangent',
  'sector circular': 'sector',
}

export const WHICH_CIRCLE = ['circunferencia', 'círculo'] as const
export type WhichCircle = (typeof WHICH_CIRCLE)[number]

export type FourthGeometryExercise =
  | { kind: 'line-kind'; answer: LineKind; rotation: number }
  | { kind: 'relation'; answer: Relation; rotation: number; crossing: number }
  | { kind: 'angle-kind'; degrees: number; rotation: number }
  /** Leer un ángulo en el transportador: la buena y otras tres. */
  | { kind: 'measure'; degrees: number; options: number[] }
  /** De tres polígonos con los mismos lados, cuál es regular. */
  | { kind: 'regular'; sides: number; variants: number[]; answer: number }
  | { kind: 'polygon-name'; sides: number; options: string[] }
  | { kind: 'count'; sides: number }
  | { kind: 'circle-part'; part: CircleName; options: CircleName[] }
  | { kind: 'circle-which'; which: WhichCircle }
  | { kind: 'radius-diameter'; ask: 'radio' | 'diámetro'; cm: number }

export type FourthGeometryAnswer = string | number

const rotation = (random: Random) => random.pick([0, 15, 30, 45, 60, 75])

function measure(random: Random): FourthGeometryExercise {
  const degrees = random.pick([20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150, 160])
  // Leerlo desde el otro cero es el error típico.
  const options = [degrees, 180 - degrees, degrees + 10, degrees - 10].filter((d) => d > 0 && d < 180)
  const extra = [degrees + 20, degrees - 20, degrees + 30].filter((d) => d > 0 && d < 180 && !options.includes(d))
  return { kind: 'measure', degrees, options: random.shuffle([...options, ...extra].slice(0, 4)) }
}

function regular(random: Random): FourthGeometryExercise {
  const sides = random.pick(REGULAR_SIDES)
  // La figura 0 es la regular; las otras, deformadas.
  const variants = random.shuffle([0, 1, 2])
  return { kind: 'regular', sides, variants, answer: variants.indexOf(0) }
}

function polygonName(random: Random): FourthGeometryExercise {
  const sides = random.pick(REGULAR_SIDES)
  const names = random.shuffle(REGULAR_SIDES.filter((n) => n !== sides)).slice(0, 3).map((n) => POLYGON_NAMES[n])
  return { kind: 'polygon-name', sides, options: random.shuffle([POLYGON_NAMES[sides], ...names]) }
}

function circlePart(random: Random): FourthGeometryExercise {
  const part = random.pick(CIRCLE_PARTS)
  const others = random.shuffle(CIRCLE_PARTS.filter((p) => p !== part)).slice(0, 3)
  return { kind: 'circle-part', part, options: random.shuffle([part, ...others]) }
}

const MAKERS: ((random: Random) => FourthGeometryExercise)[] = [
  (random) => ({ kind: 'line-kind', answer: random.pick(LINE_KINDS), rotation: rotation(random) }),
  (random) => {
    const answer = random.pick(RELATIONS)
    return {
      kind: 'relation',
      answer,
      rotation: rotation(random),
      // Los secantes se cortan lejos de 90°; los perpendiculares, justo en 90°.
      crossing: answer === 'perpendiculares' ? 90 : random.pick([35, 50, 125, 145]),
    }
  },
  (random) => ({ kind: 'angle-kind', degrees: random.pick([30, 45, 60, 90, 120, 135, 150, 180]), rotation: 0 }),
  measure,
  regular,
  polygonName,
  (random) => ({ kind: 'count', sides: random.pick(REGULAR_SIDES) }),
  circlePart,
  (random) => ({ kind: 'circle-which', which: random.pick(WHICH_CIRCLE) }),
  (random) => ({ kind: 'radius-diameter', ask: random.pick(['radio', 'diámetro'] as const), cm: random.int(2, 9) * (random.int(0, 1) + 1) }),
]

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthGeometrySeries(seed: number): FourthGeometryExercise[] {
  const random = createRandom(seed)
  const seen = new Set<string>()
  return random.shuffle(
    MAKERS.map((make) => {
      let exercise: FourthGeometryExercise
      do exercise = make(random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    }),
  )
}

export const FOURTH_GEOMETRY_GUIDED: { exercise: FourthGeometryExercise; hint: string }[] = [
  {
    exercise: { kind: 'measure', degrees: 50, options: [50, 130, 60, 40] },
    hint: 'Pon el cero del transportador en un lado y sigue la escala que empieza en 0 hasta el otro lado.',
  },
  {
    exercise: { kind: 'circle-part', part: 'diámetro', options: ['radio', 'diámetro', 'cuerda', 'arco'] },
    hint: 'Mira si la línea pasa por el centro y si llega de un lado al otro.',
  },
]

export function fourthGeometryPrompt(e: FourthGeometryExercise): string {
  switch (e.kind) {
    case 'line-kind':
      return '¿Es una recta, una semirrecta o un segmento?'
    case 'relation':
      return '¿Cómo son estas dos rectas?'
    case 'angle-kind':
      return '¿Cómo es este ángulo?'
    case 'measure':
      return '¿Cuántos grados mide este ángulo?'
    case 'regular':
      return '¿Cuál es un polígono regular?'
    case 'polygon-name':
      return '¿Cómo se llama este polígono regular?'
    case 'count':
      return `¿Cuántos lados tiene un ${POLYGON_NAMES[e.sides]} regular?`
    case 'circle-part':
      return '¿Cómo se llama la parte marcada?'
    case 'circle-which':
      return '¿Es una circunferencia o un círculo?'
    case 'radius-diameter':
      return e.ask === 'diámetro' ? `El radio mide ${e.cm} cm. ¿Cuánto mide el diámetro?` : `El diámetro mide ${e.cm * 2} cm. ¿Cuánto mide el radio?`
  }
}

export function fourthGeometryExpected(e: FourthGeometryExercise): FourthGeometryAnswer {
  switch (e.kind) {
    case 'line-kind':
    case 'relation':
      return e.answer
    case 'angle-kind':
      return angleKind(e.degrees)
    case 'measure':
      return e.degrees
    case 'regular':
      return e.answer
    case 'polygon-name':
      return POLYGON_NAMES[e.sides]
    case 'count':
      return e.sides
    case 'circle-part':
      return e.part
    case 'circle-which':
      return e.which
    case 'radius-diameter':
      return e.ask === 'diámetro' ? e.cm * 2 : e.cm
  }
}

function hint(e: FourthGeometryExercise): string {
  switch (e.kind) {
    case 'line-kind':
      return 'La recta no acaba por ningún lado, la semirrecta empieza en un punto y el segmento tiene dos extremos.'
    case 'relation':
      return 'Las paralelas nunca se cortan; las secantes se cortan; las perpendiculares se cortan formando un ángulo recto.'
    case 'angle-kind':
      return 'Compáralo con la esquina de una hoja: más pequeño es agudo, igual es recto, más grande es obtuso.'
    case 'measure':
      return 'Empieza a leer en el 0 del lado donde está uno de los lados del ángulo.'
    case 'regular':
      return 'En un polígono regular todos los lados y todos los ángulos son iguales.'
    case 'polygon-name':
      return 'Cuenta los lados: 3 triángulo, 4 cuadrado, 5 pentágono, 6 hexágono y 8 octógono.'
    case 'count':
      return 'Triángulo 3, cuadrado 4, pentágono 5, hexágono 6 y octógono 8.'
    case 'circle-part':
      return 'El radio y el diámetro pasan por el centro (el diámetro, de lado a lado). La cuerda no pasa por él.'
    case 'circle-which':
      return 'La circunferencia es solo la línea; el círculo es la superficie de dentro.'
    case 'radius-diameter':
      return 'El diámetro es el doble que el radio.'
  }
}

export function fourthGeometryCheck(e: FourthGeometryExercise, answer: FourthGeometryAnswer) {
  const correct = answer === fourthGeometryExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

const CIRCLE_NOTES: Record<CircleName, string> = {
  radio: 'El radio va del centro a un punto de la circunferencia.',
  diámetro: 'El diámetro va de un lado a otro pasando por el centro.',
  cuerda: 'La cuerda une dos puntos de la circunferencia sin pasar por el centro.',
  arco: 'El arco es un trozo de la circunferencia.',
  tangente: 'La tangente toca la circunferencia en un solo punto.',
  'sector circular': 'El sector circular es el trozo de círculo entre dos radios.',
}

/** La solución explicada, frase a frase. */
export function fourthGeometrySolve(e: FourthGeometryExercise): string[] {
  switch (e.kind) {
    case 'line-kind':
      return [`Es ${e.answer === 'segmento' ? 'un' : 'una'} ${e.answer}.`]
    case 'relation':
      return [`Son rectas ${e.answer}.`]
    case 'angle-kind': {
      const kind: AngleKind = angleKind(e.degrees)
      return [`Mide ${e.degrees}°: es ${kind === 'llano' ? 'un ángulo llano' : `un ángulo ${kind}`}.`, `Los ángulos son ${ANGLES.join(', ')}.`]
    }
    case 'measure':
      return [`Se lee en la escala que empieza en 0 en uno de los lados.`, `Mide ${e.degrees}°.`]
    case 'regular':
      return ['El polígono regular tiene todos los lados y ángulos iguales.', 'Los otros están deformados.']
    case 'polygon-name':
      return [`Tiene ${e.sides} lados: es un ${POLYGON_NAMES[e.sides]} regular.`]
    case 'count':
      return [`Un ${POLYGON_NAMES[e.sides]} tiene ${e.sides} lados.`]
    case 'circle-part':
      return [CIRCLE_NOTES[e.part]]
    case 'circle-which':
      return [e.which === 'circunferencia' ? 'Solo está la línea: es la circunferencia.' : 'Está llena por dentro: es el círculo.']
    case 'radius-diameter':
      return [e.ask === 'diámetro' ? `${e.cm} × 2 = ${e.cm * 2} cm.` : `${e.cm * 2} : 2 = ${e.cm} cm.`, 'El diámetro es el doble que el radio.']
  }
}
