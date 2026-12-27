import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function CompareScene() {
  return (
    <SceneLines
      lines={[
        { content: '0,5 y 0,49' },
        { content: 'Con dos decimales: 0,50 y 0,49', note: true },
        { content: <>50 centésimas &gt; 49 centésimas</> },
        { content: <>0,5 <mark>&gt;</mark> 0,49</> },
        { content: 'Que tenga menos cifras no la hace menor', note: true },
      ]}
      pace={1.1}
    />
  )
}
