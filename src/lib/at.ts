import type { CSSProperties } from 'react'

/** Segundo de la escena en el que entra un elemento animado (ver beats.css). */
export const at = (seconds: number) => ({ '--at': `${seconds}s` }) as CSSProperties
