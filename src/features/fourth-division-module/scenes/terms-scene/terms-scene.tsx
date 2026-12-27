import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function TermsScene() {
  return (
    <SceneLines
      lines={[
        { content: <>47 : 5 = 9, resto 2</> },
        { content: '47 es el dividendo y 5 es el divisor', note: true },
        { content: '9 es el cociente y 2 es el resto', note: true },
        { content: 'Si el resto es 0, la división es exacta', note: true },
      ]}
    />
  )
}
