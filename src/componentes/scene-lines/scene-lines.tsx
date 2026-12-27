import type { ReactNode } from 'react'
import { at } from '../../lib/at'
import './scene-lines.css'

export interface SceneLine {
  content: ReactNode
  /** Una nota pequeña en lugar de una cuenta grande. */
  note?: boolean
}

/** Líneas de texto grande que entran una tras otra: cuentas, fórmulas y frases de una explicación. */
export function SceneLines({
  lines,
  pace = 1.3,
  start = 0,
  label,
}: {
  lines: SceneLine[]
  /** Segundos entre una línea y la siguiente. */
  pace?: number
  start?: number
  /** Descripción para lectores de pantalla, si el contenido son solo signos. */
  label?: string
}) {
  return (
    <div className="scene-lines" role={label ? 'img' : undefined} aria-label={label}>
      {lines.map((line, i) => (
        <p key={i} className={`${line.note ? 'note ' : ''}pop`} style={at(start + i * pace)}>
          {line.content}
        </p>
      ))}
    </div>
  )
}
