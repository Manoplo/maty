import { PolygonRow } from '../../polygon-row/polygon-row'

export function NamesScene() {
  return (
    <PolygonRow
      items={[
        { name: 'Triángulo', note: '3 lados', sides: 3, rotation: 90 },
        { name: 'Cuadrilátero', note: '4 lados', sides: 4, variant: 1, rotation: 45 },
        { name: 'Pentágono', note: '5 lados', sides: 5, rotation: 90 },
        { name: 'Hexágono', note: '6 lados', sides: 6, rotation: 0 },
      ]}
    />
  )
}
