// Cuerpos geométricos: sus nombres y la geometría con la que se dibujan los poliedros.

export const POLYHEDRA = [
  'cube',
  'cuboid',
  'triangular-prism',
  'pentagonal-prism',
  'triangular-pyramid',
  'square-pyramid',
  'pentagonal-pyramid',
] as const
export const ROUND_BODIES = ['cylinder', 'cone', 'sphere'] as const
export const SOLIDS = [...POLYHEDRA, ...ROUND_BODIES] as const

export type Polyhedron = (typeof POLYHEDRA)[number]
export type RoundBody = (typeof ROUND_BODIES)[number]
export type Solid = (typeof SOLIDS)[number]

export const SOLID_NAMES: Record<Solid, string> = {
  cube: 'cubo',
  cuboid: 'prisma rectangular',
  'triangular-prism': 'prisma triangular',
  'pentagonal-prism': 'prisma pentagonal',
  'triangular-pyramid': 'pirámide triangular',
  'square-pyramid': 'pirámide cuadrangular',
  'pentagonal-pyramid': 'pirámide pentagonal',
  cylinder: 'cilindro',
  cone: 'cono',
  sphere: 'esfera',
}

export const isPolyhedron = (solid: Solid): solid is Polyhedron => (POLYHEDRA as readonly Solid[]).includes(solid)

type Vector = [number, number, number]

export interface Mesh {
  /** `y` crece hacia arriba y `z` hacia quien mira. */
  vertices: Vector[]
  /** Cada cara, con sus vértices en orden; las primeras `bases` son las bases. */
  faces: number[][]
  bases: number
}

const around = (sides: number, radius: number, y: number): Vector[] =>
  Array.from({ length: sides }, (_, i) => {
    // Media vuelta de lado, para que un lado de la base quede de frente.
    const angle = ((i + 0.5) * 2 * Math.PI) / sides
    return [radius * Math.sin(angle), y, radius * Math.cos(angle)]
  })

const ring = (sides: number) => Array.from({ length: sides }, (_, i) => i)

function prism(sides: number, radius: number, height: number): Mesh {
  const base = ring(sides)
  return {
    vertices: [...around(sides, radius, -height / 2), ...around(sides, radius, height / 2)],
    faces: [
      base,
      base.map((i) => i + sides),
      ...base.map((i) => [i, (i + 1) % sides, ((i + 1) % sides) + sides, i + sides]),
    ],
    bases: 2,
  }
}

function pyramid(sides: number, radius: number, height: number): Mesh {
  const base = ring(sides)
  return {
    vertices: [...around(sides, radius, -height / 2), [0, height / 2, 0]],
    faces: [base, ...base.map((i) => [i, (i + 1) % sides, sides])],
    bases: 1,
  }
}

/** Un prisma rectangular es una caja: se estira un prisma de base cuadrada. */
function box(width: number, height: number, depth: number): Mesh {
  const mesh = prism(4, Math.SQRT1_2, height)
  return { ...mesh, vertices: mesh.vertices.map(([x, y, z]) => [x * width, y, z * depth]) }
}

export const MESHES: Record<Polyhedron, Mesh> = {
  cube: box(1.25, 1.25, 1.25),
  cuboid: box(1.8, 1, 1),
  'triangular-prism': prism(3, 0.95, 1.4),
  'pentagonal-prism': prism(5, 0.85, 1.3),
  'triangular-pyramid': pyramid(3, 1, 1.6),
  'square-pyramid': pyramid(4, 0.95, 1.6),
  'pentagonal-pyramid': pyramid(5, 0.95, 1.6),
}

export interface SolidEdge {
  from: number
  to: number
  faces: number[]
}

export function edgesOfMesh({ faces }: Mesh): SolidEdge[] {
  const edges = new Map<string, SolidEdge>()
  faces.forEach((face, f) => {
    face.forEach((a, i) => {
      const b = face[(i + 1) % face.length]
      const from = Math.min(a, b)
      const to = Math.max(a, b)
      const key = `${from}-${to}`
      const edge = edges.get(key) ?? { from, to, faces: [] }
      edge.faces.push(f)
      edges.set(key, edge)
    })
  })
  return [...edges.values()]
}

export type SolidPart = 'faces' | 'edges' | 'vertices'

export function countOf(solid: Polyhedron, part: SolidPart) {
  const mesh = MESHES[solid]
  if (part === 'faces') return mesh.faces.length
  if (part === 'vertices') return mesh.vertices.length
  return edgesOfMesh(mesh).length
}

/** Giros desde los que ningún vértice tapa a otro. */
export const TURNS = [20, 32, -28]
const TILT = 24

const rotate = ([x, y, z]: Vector, turn: number): Vector => {
  const a = (turn * Math.PI) / 180
  const b = (TILT * Math.PI) / 180
  const tx = x * Math.cos(a) + z * Math.sin(a)
  const tz = z * Math.cos(a) - x * Math.sin(a)
  return [tx, y * Math.cos(b) - tz * Math.sin(b), y * Math.sin(b) + tz * Math.cos(b)]
}

const minus = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const center = (points: Vector[]): Vector =>
  [0, 1, 2].map((i) => points.reduce((total, p) => total + p[i], 0) / points.length) as Vector

/** El poliedro visto desde delante y un poco desde arriba, en un lienzo de 200 × 200. */
export function projectSolid(solid: Polyhedron, turn: number) {
  const mesh = MESHES[solid]
  const turned = mesh.vertices.map((v) => rotate(v, turn))
  const middle = center(turned)
  const points = turned.map(([x, y]): [number, number] => [
    Math.round((100 + x * 80) * 100) / 100,
    Math.round((100 - y * 80) * 100) / 100,
  ])
  const faces = mesh.faces.map((face, i) => {
    const corners = face.map((v) => turned[v])
    const normal = cross(minus(corners[1], corners[0]), minus(corners[2], corners[0]))
    // La cara se ve si su normal hacia fuera apunta a quien mira.
    const outward = dot(normal, minus(center(corners), middle)) > 0 ? 1 : -1
    return { vertices: face, base: i < mesh.bases, visible: normal[2] * outward > 0 }
  })
  const edges = edgesOfMesh(mesh).map((edge) => ({
    ...edge,
    hidden: edge.faces.every((f) => !faces[f].visible),
    base: edge.faces.some((f) => faces[f].base),
  }))
  return { points, faces, edges }
}
