import type { ReactNode } from 'react'
import './statement.css'

/**
 * El enunciado de un ejercicio: una cuenta o número (`shown`), un número en letras (`words`)
 * o un problema (`problem-text`). Son las clases que lee en voz alta el botón del altavoz.
 */
export function Statement({ kind, children }: { kind: 'shown' | 'words' | 'problem-text'; children: ReactNode }) {
  return <p className={kind}>{children}</p>
}
