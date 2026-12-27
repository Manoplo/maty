import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ConvertScene() {
  return (
    <SceneLines
      lines={[
        { content: <>3 l = 3 × 1.000 = <mark>3.000 ml</mark></> },
        { content: 'A una unidad más pequeña: se multiplica', note: true },
        { content: <>4.000 g = 4.000 : 1.000 = <mark>4 kg</mark></> },
        { content: 'A una unidad más grande: se divide', note: true },
      ]}
      pace={1.2}
    />
  )
}
