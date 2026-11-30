import { PlaceTable } from '../../../../componentes/place-table/place-table'
import { digitsOf } from '../../../../lib/format-number'

export function PlaceScene() {
  return <PlaceTable digits={digitsOf(3425)} animated />
}
