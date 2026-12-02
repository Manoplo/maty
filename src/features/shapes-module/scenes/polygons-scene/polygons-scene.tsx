import { PolygonRow } from '../../polygon-row/polygon-row'

export function PolygonsScene() {
  return (
    <PolygonRow
      items={[
        { name: 'Polígono', note: 'Cerrado y con lados rectos', sides: 5, rotation: 20 },
        { name: 'No es polígono', note: 'Tiene una curva', sides: 0, variant: 2 },
        { name: 'No es polígono', note: 'Está abierta', sides: 0, variant: 1 },
      ]}
    />
  )
}
