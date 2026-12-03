// Módulo 12 de 3.º, «Cuerpos geométricos»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import {
  countOf,
  isPolyhedron,
  POLYHEDRA,
  ROUND_BODIES,
  SOLID_NAMES,
  SOLIDS,
  TURNS,
  type Polyhedron,
  type Solid,
  type SolidPart,
} from './solids'

export const NETS = ['cube', 'square-pyramid', 'triangular-prism', 'cylinder', 'cone'] as const
export type Net = (typeof NETS)[number]

/** Cuerpos cuya base tiene una de las cuatro formas que se ofrecen. */
export const BASES: Partial<Record<Solid, string>> = {
  'triangular-prism': 'triángulo',
  'pentagonal-prism': 'pentágono',
  'triangular-pyramid': 'triángulo',
  'square-pyramid': 'cuadrado',
  'pentagonal-pyramid': 'pentágono',
  cylinder: 'círculo',
  cone: 'círculo',
}
export const BASE_SHAPES = ['triángulo', 'cuadrado', 'pentágono', 'círculo']

/** El cubo se deja fuera: es un prisma, pero tiene nombre propio. */
const FAMILY: Polyhedron[] = POLYHEDRA.filter((s) => s !== 'cube')

export const familyOf = (solid: Solid) => (solid.endsWith('pyramid') ? 'pirámide' : 'prisma')

export const OBJECTS: { text: string; solid: Solid }[] = [
  { text: 'un dado', solid: 'cube' },
  { text: 'una caja de zapatos', solid: 'cuboid' },
  { text: 'una lata de refresco', solid: 'cylinder' },
  { text: 'una pelota', solid: 'sphere' },
  { text: 'un gorro de fiesta', solid: 'cone' },
  { text: 'una canica', solid: 'sphere' },
  { text: 'un rollo de papel de cocina', solid: 'cylinder' },
  { text: 'un brik de leche cerrado, sin pico', solid: 'cuboid' },
  { text: 'una de las pirámides de Egipto', solid: 'square-pyramid' },
]

export type SolidsExercise =
  | { kind: 'name'; solid: Solid; turn: number; options: Solid[] }
  | { kind: 'round'; solid: Solid; turn: number }
  | { kind: 'family'; solid: Polyhedron; turn: number }
  | { kind: 'count'; solid: Polyhedron; turn: number; part: SolidPart }
  | { kind: 'base'; solid: Solid; turn: number }
  | { kind: 'object'; object: number; options: Solid[] }
  | { kind: 'net'; net: Net; options: Solid[] }

export type SolidsAnswer = string | number

const turnOf = (random: Random) => random.pick(TURNS)

/** La respuesta y otras tres, desordenadas. */
const choices = <T extends Solid>(random: Random, answer: T, from: readonly T[]) =>
  random.shuffle<Solid>([answer, ...random.shuffle(from.filter((s) => s !== answer)).slice(0, 3)])

/**
 * Dos nombres, poliedro o redondo, prisma o pirámide, caras, vértices y aristas,
 * la base, un objeto de casa y un desarrollo.
 */
export function solidsSeries(seed: number): SolidsExercise[] {
  const random = createRandom(seed)
  const polyhedron = random.pick(POLYHEDRA)
  const roundBody = random.pick(ROUND_BODIES)
  const [faces, vertices, edges] = random.shuffle(POLYHEDRA)
  const counted = (solid: Polyhedron, part: SolidPart): SolidsExercise => ({
    kind: 'count',
    solid,
    part,
    turn: turnOf(random),
  })
  const object = random.int(0, OBJECTS.length - 1)
  const net = random.pick(NETS)

  return random.shuffle<SolidsExercise>([
    { kind: 'name', solid: polyhedron, turn: turnOf(random), options: choices<Solid>(random, polyhedron, SOLIDS) },
    { kind: 'name', solid: roundBody, turn: 0, options: choices<Solid>(random, roundBody, SOLIDS) },
    { kind: 'round', solid: random.pick(random.int(0, 1) ? ROUND_BODIES : POLYHEDRA), turn: turnOf(random) },
    { kind: 'family', solid: random.pick(FAMILY), turn: turnOf(random) },
    counted(faces, 'faces'),
    counted(vertices, 'vertices'),
    counted(edges, 'edges'),
    { kind: 'base', solid: random.pick(Object.keys(BASES) as Solid[]), turn: turnOf(random) },
    { kind: 'object', object, options: choices<Solid>(random, OBJECTS[object].solid, SOLIDS) },
    { kind: 'net', net, options: choices<Solid>(random, net, NETS) },
  ])
}

export const SOLIDS_GUIDED: { exercise: SolidsExercise; hint: string }[] = [
  {
    exercise: { kind: 'count', solid: 'cube', turn: TURNS[0], part: 'faces' },
    hint: 'Cuenta las caras que ves y no olvides las de detrás y la de abajo: las líneas de rayitas ayudan.',
  },
  {
    exercise: { kind: 'name', solid: 'square-pyramid', turn: TURNS[1], options: ['cube', 'square-pyramid', 'cone', 'triangular-prism'] },
    hint: 'Mira la base y fíjate en que los lados son triángulos que se juntan en una punta.',
  },
]

const PART_QUESTIONS: Record<SolidPart, string> = {
  faces: '¿Cuántas caras tiene?',
  vertices: '¿Cuántos vértices tiene?',
  edges: '¿Cuántas aristas tiene?',
}

export function solidsPrompt(e: SolidsExercise): string {
  switch (e.kind) {
    case 'name':
      return '¿Cómo se llama este cuerpo?'
    case 'round':
      return '¿Es un poliedro o un cuerpo redondo?'
    case 'family':
      return '¿Es un prisma o una pirámide?'
    case 'count':
      return `${PART_QUESTIONS[e.part]} Las líneas de rayitas están detrás`
    case 'base':
      return '¿Qué forma tiene su base?'
    case 'object':
      return '¿A qué cuerpo se parece?'
    case 'net':
      return 'Si doblas este desarrollo, ¿qué cuerpo sale?'
  }
}

export function solidsExpected(e: SolidsExercise): SolidsAnswer {
  switch (e.kind) {
    case 'name':
      return e.solid
    case 'round':
      return isPolyhedron(e.solid) ? 'poliedro' : 'redondo'
    case 'family':
      return familyOf(e.solid)
    case 'count':
      return countOf(e.solid, e.part)
    case 'base':
      return BASES[e.solid]!
    case 'object':
      return OBJECTS[e.object].solid
    case 'net':
      return e.net
  }
}

function hint(e: SolidsExercise, answer: SolidsAnswer): string {
  switch (e.kind) {
    case 'name':
      return 'Mira si rueda. Si no rueda, cuenta los lados de la base y fíjate en si acaba en punta.'
    case 'round':
      return 'Un poliedro tiene todas las caras planas. Un cuerpo redondo tiene una parte curva y puede rodar.'
    case 'family':
      return 'El prisma tiene dos bases iguales. La pirámide tiene una sola base y acaba en punta.'
    case 'count':
      return Number(answer) < Number(solidsExpected(e))
        ? 'Faltan. Cuenta también lo que queda detrás, en las líneas de rayitas.'
        : 'Has contado de más. Ve señalando cada una para no repetirla.'
    case 'base':
      return 'La base es la cara sobre la que se apoya. Mira su borde y cuenta los lados.'
    case 'object':
      return 'Piensa en su forma: ¿rueda?, ¿tiene punta?, ¿tiene caras planas?'
    case 'net':
      return 'Fíjate en las piezas: qué formas tiene y cuántas hay de cada una.'
  }
}

export function solidsCheck(e: SolidsExercise, answer: SolidsAnswer) {
  const correct = answer === solidsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e, answer) }
}

const PART_NAMES: Record<SolidPart, string> = { faces: 'caras', vertices: 'vértices', edges: 'aristas' }

/** La solución explicada, frase a frase. */
export function solidsSolve(e: SolidsExercise): string[] {
  switch (e.kind) {
    case 'name':
      return [`Es ${/pyramid|sphere/.test(e.solid) ? 'una' : 'un'} ${SOLID_NAMES[e.solid]}.`]
    case 'round':
      return isPolyhedron(e.solid)
        ? ['Todas sus caras son planas: es un poliedro.']
        : ['Tiene una parte curva: es un cuerpo redondo.']
    case 'family':
      return familyOf(e.solid) === 'prisma'
        ? ['Tiene dos bases iguales unidas por rectángulos: es un prisma.']
        : ['Tiene una base y triángulos que se juntan en una punta: es una pirámide.']
    case 'count':
      return [`Contando también lo de detrás, tiene ${countOf(e.solid, e.part)} ${PART_NAMES[e.part]}.`]
    case 'base':
      return [`Su base es un ${BASES[e.solid]}.`]
    case 'object': {
      const { text, solid } = OBJECTS[e.object]
      return [`La forma de ${text} es la de ${/pyramid|sphere/.test(solid) ? 'una' : 'un'} ${SOLID_NAMES[solid]}.`]
    }
    case 'net':
      return [`Al doblar las piezas sale ${e.net === 'square-pyramid' ? 'una' : 'un'} ${SOLID_NAMES[e.net]}.`]
  }
}
