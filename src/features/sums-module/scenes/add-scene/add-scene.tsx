import { ColumnSteps } from '../../../column-steps/column-steps'

export function AddScene() {
  return <ColumnSteps account={{ op: 'sum', a: 247, b: 185 }} method="add-to-subtrahend" />
}
