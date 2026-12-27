import { PlaceTable } from '../../../../componentes/place-table/place-table'
import { digitsOf } from '../../../../lib/format-number'

export function PlaceScene() {
  return <PlaceTable digits={digitsOf(34_526, 5)} animated />
}
