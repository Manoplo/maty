import { ColumnSteps } from '../../../column-steps/column-steps'

export function OneDigitScene() {
  return <ColumnSteps account={{ op: 'multiplication', a: 3256, b: 4 }} method="add-to-subtrahend" />
}
