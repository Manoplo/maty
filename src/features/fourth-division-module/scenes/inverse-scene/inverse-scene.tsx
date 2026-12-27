import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function InverseScene() {
  return (
    <SceneLines
      lines={[
        { content: '7 × 8 = 56' },
        { content: <>56 : 8 = <mark>7</mark></> },
        { content: <>56 : 7 = <mark>8</mark></> },
        { content: 'Multiplicar y dividir se deshacen entre sí', note: true },
      ]}
    />
  )
}
