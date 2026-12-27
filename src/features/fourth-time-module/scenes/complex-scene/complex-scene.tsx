import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ComplexScene() {
  return (
    <SceneLines
      lines={[
        { content: '2 h 30 min' },
        { content: '2 × 60 = 120, y 120 + 30', note: true },
        { content: <>= <mark>150 min</mark></> },
        { content: '135 min: 135 : 60 = 2, resto 15', note: true },
        { content: <>= <mark>2 h 15 min</mark></> },
      ]}
      pace={1.1}
    />
  )
}
