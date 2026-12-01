import { METHOD_OPTIONS } from '../../data/operation-names'
import type { SubtractionMethod } from '../../lib/account-session'
import { ChoiceGroup } from '../choice-group/choice-group'

/** Cómo resta con llevadas cada perfil. */
export function MethodChoice({
  value,
  onChange,
}: {
  value: SubtractionMethod
  onChange: (method: SubtractionMethod) => void
}) {
  return <ChoiceGroup legend="¿Cómo restas?" name="method" options={METHOD_OPTIONS} value={value} onChange={onChange} />
}
