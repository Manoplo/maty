// Módulo 14 de 4.º, «Cuerpos geométricos»: ejercicios, corrección y explicaciones.
import { createRandom, type Random } from '../lib/random-seed'
import { familyOf, NETS, OBJECTS, type Net } from './generate-solids'
import {
  countOf,
  POLYHEDRA,
  SOLID_NAMES,
  SOLIDS,
  TURNS,
  type Polyhedron,
  type Solid,
  type SolidPart,
} from './solids'

export const SIDE_ADJECTIVES: Record<number, string> = {
  3: 'triangular',
  4: 'cuadrangular',
  5: 'pentagonal',
  6: 'hexagonal',
  7: 'heptagonal',
  8: 'octogonal',
}

export const FACE_POLYGONS = ['triángulos', 'rectángulos', 'cuadrados', 'círculos'] as const
export type FacePolygon = (typeof FACE_POLYGONS)[number]

export const DESCRIPTIONS: { text: string; solid: Solid }[] = [
  { text: 'Tiene dos bases circulares y una superficie curva que las une', solid: 'cylinder' },
  { text: 'Tiene una base circular y acaba en una punta', solid: 'cone' },
  { text: 'Todos sus puntos están a la misma distancia del centro y no tiene bases', solid: 'sphere' },
  { text: 'Tiene seis caras iguales y todas son cuadrados', solid: 'cube' },
]

export type Family = 'prisma' | 'pirámide'

export type FourthSolidsExercise =
  | { kind: 'name'; solid: Solid; turn: number; options: Solid[] }
  | { kind: 'count'; solid: Polyhedron; turn: number; part: SolidPart }
  /** Contar las partes de un prisma o pirámide que no se ve, solo por el polígono de su base. */
  | { kind: 'general'; family: Family; sides: number; part: SolidPart }
  | { kind: 'faces-polygon'; solid: Polyhedron; turn: number }
  | { kind: 'bases'; solid: Solid; turn: number }
  | { kind: 'family'; solid: Polyhedron; turn: number }
  | { kind: 'description'; description: number }
  | { kind: 'net'; net: Net; options: Solid[] }
  | { kind: 'object'; object: number; options: Solid[] }
  | { kind: 'lateral'; family: Family; sides: number }

export type FourthSolidsAnswer = string | number

/** Las partes de un prisma o una pirámide con una base de `sides` lados. */
export function partsOfFamily(family: Family, sides: number, part: SolidPart) {
  if (family === 'prisma') return { faces: sides + 2, edges: 3 * sides, vertices: 2 * sides }[part]
  return { faces: sides + 1, edges: 2 * sides, vertices: sides + 1 }[part]
}

/** Las caras laterales: la forma que tienen. */
export function lateralPolygon(solid: Polyhedron): FacePolygon {
  if (solid === 'cube') return 'cuadrados'
  return familyOf(solid) === 'prisma' ? 'rectángulos' : 'triángulos'
}

export const basesOf = (solid: Solid) => (solid === 'sphere' ? 0 : solid.endsWith('pyramid') || solid === 'cone' ? 1 : 2)

const turnOf = (random: Random) => random.pick(TURNS)

const choices = (random: Random, answer: Solid, from: readonly Solid[]) =>
  random.shuffle<Solid>([answer, ...random.shuffle(from.filter((s) => s !== answer)).slice(0, 3)])

const PARTS: SolidPart[] = ['faces', 'edges', 'vertices']
const PART_NAMES: Record<SolidPart, string> = { faces: 'caras', edges: 'aristas', vertices: 'vértices' }
const PART_ONE: Record<SolidPart, string> = { faces: 'cara', edges: 'arista', vertices: 'vértice' }

const SOLIDS_WITH_BASES = SOLIDS as readonly Solid[]
const NOT_CUBE: Polyhedron[] = POLYHEDRA.filter((s) => s !== 'cube')

/** Un ejercicio de cada uno de los diez tipos. */
export function fourthSolidsSeries(seed: number): FourthSolidsExercise[] {
  const random = createRandom(seed)
  const solid = random.pick(SOLIDS_WITH_BASES)
  const object = random.int(0, OBJECTS.length - 1)
  const net = random.pick(NETS)
  const description = random.int(0, DESCRIPTIONS.length - 1)
  return random.shuffle<FourthSolidsExercise>([
    { kind: 'name', solid, turn: turnOf(random), options: choices(random, solid, SOLIDS) },
    { kind: 'count', solid: random.pick(POLYHEDRA), turn: turnOf(random), part: random.pick(PARTS) },
    { kind: 'general', family: random.pick(['prisma', 'pirámide'] as const), sides: random.int(6, 8), part: random.pick(PARTS) },
    { kind: 'faces-polygon', solid: random.pick(POLYHEDRA), turn: turnOf(random) },
    { kind: 'bases', solid: random.pick(SOLIDS_WITH_BASES), turn: turnOf(random) },
    { kind: 'family', solid: random.pick(NOT_CUBE), turn: turnOf(random) },
    { kind: 'description', description },
    { kind: 'net', net, options: choices(random, net, NETS) },
    { kind: 'object', object, options: choices(random, OBJECTS[object].solid, SOLIDS) },
    { kind: 'lateral', family: random.pick(['prisma', 'pirámide'] as const), sides: random.int(5, 8) },
  ])
}

export const FOURTH_SOLIDS_GUIDED: { exercise: FourthSolidsExercise; hint: string }[] = [
  {
    exercise: { kind: 'general', family: 'prisma', sides: 6, part: 'faces' },
    hint: 'Un prisma tiene dos bases y tantas caras laterales como lados tiene la base.',
  },
  {
    exercise: { kind: 'faces-polygon', solid: 'square-pyramid', turn: TURNS[1] },
    hint: 'Las caras laterales de una pirámide se juntan en la punta: ¿qué forma tienen?',
  },
]

const familyText = (family: Family, sides: number) => `${family} ${SIDE_ADJECTIVES[sides]}`

export function fourthSolidsPrompt(e: FourthSolidsExercise): string {
  switch (e.kind) {
    case 'name':
      return '¿Cómo se llama este cuerpo?'
    case 'count':
      return `¿Cuántas ${PART_NAMES[e.part]} tiene? Las líneas de rayitas están detrás`
    case 'general':
      return `¿Cuántas ${PART_NAMES[e.part]} tiene un ${familyText(e.family, e.sides)}?`
    case 'faces-polygon':
      return '¿Qué polígonos forman sus caras laterales?'
    case 'bases':
      return '¿Cuántas bases tiene?'
    case 'family':
      return '¿Es un prisma o una pirámide?'
    case 'description':
      return `${DESCRIPTIONS[e.description].text}. ¿Qué cuerpo es?`
    case 'net':
      return 'Si doblas este desarrollo, ¿qué cuerpo sale?'
    case 'object':
      return `¿A qué cuerpo se parece ${OBJECTS[e.object].text}?`
    case 'lateral':
      return `¿Cuántas caras laterales tiene un ${familyText(e.family, e.sides)}?`
  }
}

export function fourthSolidsExpected(e: FourthSolidsExercise): FourthSolidsAnswer {
  switch (e.kind) {
    case 'name':
      return e.solid
    case 'count':
      return countOf(e.solid, e.part)
    case 'general':
      return partsOfFamily(e.family, e.sides, e.part)
    case 'faces-polygon':
      return lateralPolygon(e.solid)
    case 'bases':
      return basesOf(e.solid)
    case 'family':
      return familyOf(e.solid)
    case 'description':
      return DESCRIPTIONS[e.description].solid
    case 'net':
      return e.net
    case 'object':
      return OBJECTS[e.object].solid
    case 'lateral':
      return e.sides
  }
}

function hint(e: FourthSolidsExercise): string {
  switch (e.kind) {
    case 'name':
      return 'Fíjate en la base: ¿cuántos lados tiene? ¿Acaba en punta o tiene dos bases?'
    case 'count':
      return 'Cuenta también lo que está detrás, en las líneas de rayitas.'
    case 'general':
      return e.family === 'prisma'
        ? 'Un prisma tiene dos bases: vértices y aristas se duplican; las caras son las laterales y las dos bases.'
        : 'Una pirámide tiene una base y una punta: los vértices son los de la base y la punta.'
    case 'faces-polygon':
      return 'Las caras laterales de un prisma son rectángulos (cuadrados en el cubo); las de una pirámide son triángulos.'
    case 'bases':
      return 'Un prisma tiene dos bases, una pirámide, una; el cilindro, dos; el cono, una; la esfera, ninguna.'
    case 'family':
      return 'El prisma tiene dos bases iguales; la pirámide, una base y acaba en punta.'
    case 'description':
      return 'Piensa en cuántas bases tiene y qué forma tienen.'
    case 'net':
      return 'Imagina doblar las piezas: ¿cuántas bases hay y cómo son las caras laterales?'
    case 'object':
      return 'Piensa en la forma del objeto: ¿es redondo, tiene esquinas, acaba en punta?'
    case 'lateral':
      return 'Hay tantas caras laterales como lados tiene la base.'
  }
}

export function fourthSolidsCheck(e: FourthSolidsExercise, answer: FourthSolidsAnswer) {
  const correct = answer === fourthSolidsExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

/** La solución explicada, frase a frase. */
export function fourthSolidsSolve(e: FourthSolidsExercise): string[] {
  switch (e.kind) {
    case 'name':
      return [`Es ${SOLID_NAMES[e.solid]}.`]
    case 'count':
      return [`Un ${SOLID_NAMES[e.solid]} tiene ${countOf(e.solid, e.part)} ${PART_NAMES[e.part]}.`]
    case 'general': {
      const total = partsOfFamily(e.family, e.sides, e.part)
      const how = {
        prisma: { faces: `${e.sides} laterales y 2 bases`, edges: `3 × ${e.sides}`, vertices: `2 × ${e.sides}` },
        pirámide: { faces: `${e.sides} laterales y 1 base`, edges: `2 × ${e.sides}`, vertices: `${e.sides} de la base y la punta` },
      }[e.family][e.part]
      return [`En un ${familyText(e.family, e.sides)} hay ${how}.`, `Son ${total} ${total === 1 ? PART_ONE[e.part] : PART_NAMES[e.part]}.`]
    }
    case 'faces-polygon':
      return [`Las caras laterales de un ${SOLID_NAMES[e.solid]} son ${lateralPolygon(e.solid)}.`]
    case 'bases':
      return [`Un ${SOLID_NAMES[e.solid]} tiene ${basesOf(e.solid)} ${basesOf(e.solid) === 1 ? 'base' : 'bases'}.`]
    case 'family':
      return [`Es ${familyOf(e.solid) === 'prisma' ? 'un prisma' : 'una pirámide'}.`]
    case 'description':
      return [`Es ${SOLID_NAMES[DESCRIPTIONS[e.description].solid]}.`]
    case 'net':
      return [`Al plegar ese desarrollo sale ${SOLID_NAMES[e.net]}.`]
    case 'object':
      return [`${OBJECTS[e.object].text} se parece a ${SOLID_NAMES[OBJECTS[e.object].solid]}.`]
    case 'lateral':
      return [`Hay tantas caras laterales como lados tiene la base: ${e.sides}.`]
  }
}

