import { projectSolid, type Polyhedron } from '../../../../data/solids'
import { at } from '../../../../lib/at'

/** Las caras y aristas de un poliedro, dentro del dibujo de `SolidFigure`. */
export function Mesh({
  solid,
  turn,
  vertices,
  base,
  start,
}: {
  solid: Polyhedron
  turn: number
  vertices: boolean
  base: boolean
  start: number
}) {
  const { points, faces, edges } = projectSolid(solid, turn)
  // Las aristas resaltadas se pintan las últimas para que no las tape otra.
  const sorted = [...edges].sort((a, b) => Number(base && a.base) - Number(base && b.base))
  return (
    <>
      {faces
        .filter((f) => f.visible)
        .map((f, i) => (
          <path key={i} className={`face shade-${i % 3}`} d={`M${f.vertices.map((v) => points[v].join(' ')).join('L')}Z`} />
        ))}
      {sorted.map((e) => (
        <path
          key={`${e.from}-${e.to}`}
          className={`edge${e.hidden ? ' hidden' : ''}${base && e.base ? ' base' : ''}`}
          d={`M${points[e.from].join(' ')}L${points[e.to].join(' ')}`}
        />
      ))}
      {vertices &&
        points.map(([x, y], i) => (
          <rect key={i} className="dot pop" x={x - 5} y={y - 5} width="10" height="10" style={at(start + 0.8 + i * 0.2)} />
        ))}
    </>
  )
}
