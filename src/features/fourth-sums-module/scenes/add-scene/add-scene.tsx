import { ColumnSteps } from '../../../column-steps/column-steps'

export function AddScene() {
  return <ColumnSteps account={{ op: 'sum', a: 27_485, b: 38_746 }} method="add-to-subtrahend" />
}
