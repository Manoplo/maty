import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'

export function AgesScene() {
  return (
    <SceneLines
      lines={[
        { content: 'Trimestre 3 meses · Semestre 6 meses', note: true },
        { content: 'Lustro 5 años · Década 10 años', note: true },
        { content: 'Siglo 100 años · Milenio 1.000 años', note: true },
        { content: <>1985 → siglo <mark>XX</mark></> },
        { content: 'El siglo XX va del año 1901 al 2000', note: true },
      ]}
      pace={1.1}
    />
  )
}
