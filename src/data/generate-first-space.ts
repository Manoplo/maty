// Módulo 7 de 1.º, «Delante, detrás, cerca y lejos»: ejercicios, corrección y explicaciones.
import { THINGS, THING_NAMES, type Thing } from '../componentes/counters/counters.utils.ts'
import { SERIES } from '../lib/module-session.ts'
import { createRandom, type Random } from '../lib/random-seed.ts'

/** Lado de la cuadrícula de los recorridos. */
export const GRID = 4
/** Lo más lejos que puede estar algo de la caja. */
export const FARTHEST = 6

export type Direction = 'arriba' | 'abajo' | 'izquierda' | 'derecha'
export type Around = 'encima' | 'debajo' | 'izquierda' | 'derecha'
export type Depth = 'delante' | 'detrás'
export type Region = 'dentro' | 'borde' | 'fuera'

export interface Cell {
  x: number
  /** La fila 0 es la de arriba. */
  y: number
}

export interface Move {
  direction: Direction
  steps: number
}

export type FirstSpaceExercise =
  | { kind: 'vertical'; want: 'encima' | 'debajo'; things: [Thing, Thing] }
  | { kind: 'side'; want: 'izquierda' | 'derecha'; things: [Thing, Thing] }
  | { kind: 'depth'; thing: Thing; place: Depth }
  | { kind: 'distance'; want: 'cerca' | 'lejos'; things: Thing[]; distances: number[] }
  | { kind: 'region'; thing: Thing; place: Region }
  | { kind: 'where'; thing: Thing; place: Around }
  | { kind: 'route'; start: Cell; moves: Move[] }
  | { kind: 'arrow'; start: Cell; goal: Cell }

export type FirstSpaceKind = FirstSpaceExercise['kind']
/** El objeto, el lugar o la dirección que se toca, o el número de la casilla. */
export type FirstSpaceAnswer = string | number

const STEP: Record<Direction, Cell> = {
  arriba: { x: 0, y: -1 },
  abajo: { x: 0, y: 1 },
  izquierda: { x: -1, y: 0 },
  derecha: { x: 1, y: 0 },
}

export const DIRECTIONS = Object.keys(STEP) as Direction[]

export const cellIndex = ({ x, y }: Cell) => y * GRID + x

export const walk = (start: Cell, moves: Move[]) =>
  moves.reduce(
    (at, { direction, steps }) => ({ x: at.x + STEP[direction].x * steps, y: at.y + STEP[direction].y * steps }),
    start,
  )

const twoThings = (random: Random) => random.shuffle(THINGS).slice(0, 2) as [Thing, Thing]

/** Un tramo de `from` a otra posición de la misma línea: hacia dónde y cuánto. */
function leg(random: Random, from: number, back: Direction, forth: Direction): { move: Move; to: number } {
  let to = from
  while (to === from) to = random.int(0, GRID - 1)
  return { to, move: { direction: to > from ? forth : back, steps: Math.abs(to - from) } }
}

const GENERATORS: { [K in FirstSpaceKind]: (random: Random) => Extract<FirstSpaceExercise, { kind: K }> } = {
  vertical: (random) => ({ kind: 'vertical', want: random.pick(['encima', 'debajo'] as const), things: twoThings(random) }),
  side: (random) => ({ kind: 'side', want: random.pick(['izquierda', 'derecha'] as const), things: twoThings(random) }),
  depth: (random) => ({ kind: 'depth', thing: random.pick(THINGS), place: random.pick(['delante', 'detrás'] as const) }),
  distance: (random) => ({
    kind: 'distance',
    want: random.pick(['cerca', 'lejos'] as const),
    things: random.shuffle(THINGS),
    // Separadas de dos en dos para que se vea a simple vista.
    distances: random.shuffle(random.pick([[1, 3, 5], [2, 4, 6], [1, 3, 6], [1, 4, 6]])),
  }),
  region: (random) => ({ kind: 'region', thing: random.pick(THINGS), place: random.pick(['dentro', 'borde', 'fuera'] as const) }),
  where: (random) => ({
    kind: 'where',
    thing: random.pick(THINGS),
    place: random.pick(['encima', 'debajo', 'izquierda', 'derecha'] as const),
  }),
  route: (random) => {
    const start = { x: random.int(0, GRID - 1), y: random.int(0, GRID - 1) }
    const across = leg(random, start.x, 'izquierda', 'derecha')
    const along = leg(random, start.y, 'arriba', 'abajo')
    return { kind: 'route', start, moves: random.shuffle([across.move, along.move]) }
  },
  arrow: (random) => {
    const start = { x: random.int(0, GRID - 1), y: random.int(0, GRID - 1) }
    const horizontal = random.int(0, 1) === 1
    let goal = start
    while (goal.x === start.x && goal.y === start.y) {
      goal = horizontal ? { x: random.int(0, GRID - 1), y: start.y } : { x: start.x, y: random.int(0, GRID - 1) }
    }
    return { kind: 'arrow', start, goal }
  },
}

/** Los ocho tipos y dos más de los que piden más pasos: situar y seguir un camino. */
export function firstSpaceSeries(seed: number): FirstSpaceExercise[] {
  const random = createRandom(seed)
  const kinds = Object.keys(GENERATORS) as FirstSpaceKind[]
  const seen = new Set<string>()
  return random
    .shuffle([...kinds, 'route' as const, 'where' as const])
    .slice(0, SERIES)
    .map((kind) => {
      let exercise: FirstSpaceExercise
      do exercise = GENERATORS[kind](random)
      while (seen.has(JSON.stringify(exercise)))
      seen.add(JSON.stringify(exercise))
      return exercise
    })
}

export const FIRST_SPACE_GUIDED: { exercise: FirstSpaceExercise; hint: string }[] = [
  {
    exercise: { kind: 'vertical', want: 'encima', things: ['apple', 'fish'] },
    hint: 'Encima es arriba de la caja.',
  },
  {
    exercise: { kind: 'route', start: { x: 0, y: 3 }, moves: [{ direction: 'derecha', steps: 2 }, { direction: 'arriba', steps: 1 }] },
    hint: 'Pon el dedo en el pez. Cuenta las casillas, primero a la derecha y después hacia arriba.',
  },
]

const feminine = (thing: Thing) => THING_NAMES[thing].gender === 'f'
export const the = (thing: Thing) => `${feminine(thing) ? 'la' : 'el'} ${THING_NAMES[thing].one}`

const sides = { izquierda: 'a la izquierda', derecha: 'a la derecha' }
export const PLACE_TEXT: Record<Around, string> = { encima: 'encima', debajo: 'debajo', ...sides }

const movement = ({ direction, steps }: Move) =>
  `${steps} ${direction === 'arriba' || direction === 'abajo' ? `hacia ${direction}` : sides[direction]}`

export const routeText = ({ moves }: Extract<FirstSpaceExercise, { kind: 'route' }>) =>
  `El pez avanza ${movement(moves[0])}. Después, ${movement(moves[1])}.`

export function firstSpacePrompt(e: FirstSpaceExercise): string {
  switch (e.kind) {
    case 'vertical':
      return `Toca lo que está ${e.want} de la caja`
    case 'side':
      return `Toca lo que está ${sides[e.want]} de la caja`
    case 'depth':
      return `¿Dónde está ${the(e.thing)}?`
    case 'distance':
      return `Toca lo que está más ${e.want} de la caja`
    case 'region':
    case 'where':
      return `¿Dónde está ${the(e.thing)}?`
    case 'route':
      return 'Toca la casilla a la que llega'
    case 'arrow':
      return '¿Hacia dónde va el pez para llegar a la estrella?'
  }
}

export function firstSpaceExpected(e: FirstSpaceExercise): FirstSpaceAnswer {
  switch (e.kind) {
    case 'vertical':
      return e.things[e.want === 'encima' ? 0 : 1]
    case 'side':
      return e.things[e.want === 'izquierda' ? 0 : 1]
    case 'depth':
    case 'region':
    case 'where':
      return e.place
    case 'distance': {
      const best = e.want === 'cerca' ? Math.min(...e.distances) : Math.max(...e.distances)
      return e.things[e.distances.indexOf(best)]
    }
    case 'route':
      return cellIndex(walk(e.start, e.moves))
    case 'arrow': {
      if (e.goal.x !== e.start.x) return e.goal.x > e.start.x ? 'derecha' : 'izquierda'
      return e.goal.y > e.start.y ? 'abajo' : 'arriba'
    }
  }
}

function hint(e: FirstSpaceExercise): string {
  switch (e.kind) {
    case 'vertical':
      return 'Encima es arriba y debajo es abajo.'
    case 'side':
      return 'La izquierda es el lado donde se empieza a leer.'
    case 'depth':
      return 'Lo que está delante tapa a lo que está detrás.'
    case 'distance':
      return 'Cerca es con poco camino hasta la caja; lejos, con mucho.'
    case 'region':
      return 'El borde es la línea. Mira si está a un lado de la línea o encima de ella.'
    case 'where':
      return 'Mira primero si está arriba, abajo o a un lado de la caja.'
    case 'route':
      return 'Cuenta las casillas de una en una, sin contar la del pez.'
    case 'arrow':
      return 'Sigue con el dedo el camino desde el pez hasta la estrella.'
  }
}

export function firstSpaceCheck(e: FirstSpaceExercise, answer: FirstSpaceAnswer) {
  const correct = answer === firstSpaceExpected(e)
  return correct ? { correct } : { correct, hint: hint(e) }
}

const REGION_TEXT: Record<Region, string> = { dentro: 'dentro del círculo', borde: 'en el borde', fuera: 'fuera del círculo' }

const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

/** La solución explicada, frase a frase. */
export function firstSpaceSolve(e: FirstSpaceExercise): string[] {
  switch (e.kind) {
    case 'vertical':
      return [`${capital(the(firstSpaceExpected(e) as Thing))} está ${e.want} de la caja.`]
    case 'side':
      return [`${capital(the(firstSpaceExpected(e) as Thing))} está ${sides[e.want]} de la caja.`]
    case 'distance':
      return [`${capital(the(firstSpaceExpected(e) as Thing))} es lo que está más ${e.want} de la caja.`]
    case 'depth':
      return [
        `${capital(the(e.thing))} está ${e.place} de la caja.`,
        e.place === 'delante' ? 'Se ve entero y tapa la caja.' : 'La caja tapa una parte.',
      ]
    case 'region':
      return [`${capital(the(e.thing))} está ${REGION_TEXT[e.place]}.`]
    case 'where':
      return [`${capital(the(e.thing))} está ${PLACE_TEXT[e.place]} de la caja.`]
    case 'route':
      return [routeText(e), 'Cuenta las casillas en ese orden.']
    case 'arrow':
      return [`La estrella está ${PLACE_TEXT_ARROW[firstSpaceExpected(e) as Direction]} del pez.`]
  }
}

const PLACE_TEXT_ARROW: Record<Direction, string> = { arriba: 'encima', abajo: 'debajo', ...sides }
