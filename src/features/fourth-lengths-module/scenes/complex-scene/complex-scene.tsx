import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ComplexScene() {
  return (
    <SceneLines
      lines={[
        { content: '3 m 25 cm' },
        { content: '3 × 100 = 300, y 300 + 25', note: true },
        { content: <>= <mark>325 cm</mark></> },
        { content: '325 cm: 325 : 100 = 3, resto 25', note: true },
        { content: <>= <mark>3 m 25 cm</mark></> },
      ]}
      pace={1.1}
    />
  )
}
