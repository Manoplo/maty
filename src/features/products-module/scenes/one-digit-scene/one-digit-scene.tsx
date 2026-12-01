import { ColumnSteps } from '../../../column-steps/column-steps'

export function OneDigitScene() {
  return <ColumnSteps account={{ op: 'multiplication', a: 247, b: 3 }} method="add-to-subtrahend" />
}
