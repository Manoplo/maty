import type { ReactNode } from 'react'
import { toRuns } from './pixel-sprite.utils'

export function PixelSprite({
  rows,
  palette,
  className,
  viewBox = `0 0 ${rows[0].length} ${rows.length}`,
  children,
}: {
  rows: string[]
  palette: Record<string, string>
  className?: string
  /** Para dejar sitio a lo que sobresale del dibujo. */
  viewBox?: string
  children?: ReactNode
}) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {toRuns(rows).map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.width} height={1} fill={palette[r.key]} />
      ))}
      {children}
    </svg>
  )
}
