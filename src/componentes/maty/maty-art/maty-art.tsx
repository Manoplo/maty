import type { Art } from '../../../data/rewards'
import { toRuns } from '../../pixel-sprite/pixel-sprite.utils'

/** Un complemento sobre el sprite de Maty. */
export function MatyArt({ art }: { art: Art }) {
  return (
    <g transform={`translate(${art.x} ${art.y})`}>
      {toRuns(art.rows).map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.width} height={1} fill={art.palette[r.key]} />
      ))}
    </g>
  )
}
