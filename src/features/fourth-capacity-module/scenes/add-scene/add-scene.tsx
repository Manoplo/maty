import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function AddScene() {
  return (
    <SceneLines
      lines={[
        { content: '1.250 ml + 2.480 ml = 3.730 ml' },
        { content: 'Misma unidad: se suman los números', note: true },
        { content: '3 l o 2.500 ml' },
        { content: <>3 l = 3.000 ml, así que 3.000 <mark>&gt;</mark> 2.500</> },
      ]}
      pace={1.2}
    />
  )
}
