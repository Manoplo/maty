import { UnitBar } from '../../../../componentes/unit-bar/unit-bar'

export function MeterScene() {
  return <UnitBar parts={10} partLabel="10 cm" total="1 m = 100 cm" delay={0.3} />
}
