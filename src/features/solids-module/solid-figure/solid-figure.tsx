import { isPolyhedron, TURNS, type Solid } from '../../../data/solids'
import { at } from '../../../lib/at'
import { Mesh } from './mesh/mesh'
import { RoundShape } from './round-shape/round-shape'
import './solid-figure.css'

/** Un cuerpo geométrico dibujado; las aristas que quedan detrás van a rayitas. */
export function SolidFigure({
  solid,
  turn = TURNS[0],
  label,
  delay,
  vertices = false,
  base = false,
}: {
  solid: Solid
  turn?: number
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  /** Si se indica, el cuerpo entra a partir de ese segundo. */
  delay?: number
  /** Marca los vértices (solo poliedros). */
  vertices?: boolean
  /** Resalta el borde de las bases. */
  base?: boolean
}) {
  const animated = delay !== undefined
  return (
    <svg
      className={animated ? 'solid-figure pop' : 'solid-figure'}
      style={animated ? at(delay) : undefined}
      viewBox="0 0 200 200"
      role="img"
      aria-label={label}
    >
      {isPolyhedron(solid) ? (
        <Mesh solid={solid} turn={turn} vertices={vertices} base={base} start={delay ?? 0} />
      ) : (
        <RoundShape solid={solid} />
      )}
    </svg>
  )
}
