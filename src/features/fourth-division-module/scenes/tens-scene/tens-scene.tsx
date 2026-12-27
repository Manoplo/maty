import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function TensScene() {
  return (
    <SceneLines
      lines={[
        { content: <>4.7<mark>00</mark> : 100 = 47</> },
        { content: <>5.4<mark>0</mark>0 : 10 = 540</> },
        { content: <>6<mark>000</mark> : 1.000 = 6</> },
        { content: 'Se quitan tantos ceros como tiene el 10, el 100 o el 1.000', note: true },
      ]}
      pace={1.2}
    />
  )
}
