import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function ConvertScene() {
  return (
    <SceneLines
      lines={[
        { content: <>3 km = 3 × 1.000 = <mark>3.000 m</mark></> },
        { content: 'A una unidad más pequeña: se multiplica', note: true },
        { content: <>4.000 m = 4.000 : 1.000 = <mark>4 km</mark></> },
        { content: 'A una unidad más grande: se divide', note: true },
      ]}
      pace={1.2}
    />
  )
}
