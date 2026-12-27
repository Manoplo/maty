import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ComplexScene() {
  return (
    <SceneLines
      lines={[
        { content: '2 kg 350 g' },
        { content: '2 × 1.000 = 2.000, y 2.000 + 350', note: true },
        { content: <>= <mark>2.350 g</mark></> },
        { content: '2.350 g: 2.350 : 1.000 = 2, resto 350', note: true },
        { content: <>= <mark>2 kg 350 g</mark></> },
      ]}
      pace={1.1}
    />
  )
}
