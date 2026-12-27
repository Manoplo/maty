import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ZerosScene() {
  return (
    <SceneLines
      lines={[
        { content: <>47 × 10 = 47<mark>0</mark></> },
        { content: <>47 × 100 = 47<mark>00</mark></> },
        { content: <>47 × 1.000 = 47<mark>000</mark></> },
        { content: 'Se añaden tantos ceros como tiene el 10, el 100 o el 1.000', note: true },
      ]}
      pace={1.2}
    />
  )
}
