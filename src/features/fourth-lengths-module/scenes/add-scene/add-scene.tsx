import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function AddScene() {
  return (
    <SceneLines
      lines={[
        { content: '2.350 m + 1.480 m = 3.830 m' },
        { content: 'Misma unidad: se suman los números', note: true },
        { content: <>1 km + 450 m</> },
        { content: '1 km = 1.000 m, y 1.000 + 450', note: true },
        { content: <>= <mark>1.450 m</mark></> },
      ]}
      pace={1.1}
    />
  )
}
