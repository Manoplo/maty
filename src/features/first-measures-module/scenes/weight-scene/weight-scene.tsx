import { Balance } from '../../../../componentes/balance/balance'

export function WeightScene() {
  return <Balance left="La sandía" right="La pluma" tilt={-12} delay={0.4} label="Una balanza: baja el lado de la sandía, que pesa más que la pluma" />
}
