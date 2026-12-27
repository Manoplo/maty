import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function TermsScene() {
  return (
    <SceneLines
      lines={[
        { content: '6 + 6 + 6 + 6 = 24' },
        { content: 'Es sumar 4 veces el 6', note: true },
        { content: <>6 × 4 = <mark>24</mark></> },
        { content: 'El 6 y el 4 son los factores. El 24 es el producto.', note: true },
      ]}
    />
  )
}
