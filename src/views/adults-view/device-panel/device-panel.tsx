import { ChoiceGroup } from '../../../componentes/choice-group/choice-group'

const MOTION_OPTIONS = [
  { value: 'full', label: 'Con animaciones' },
  { value: 'calm', label: 'Menos movimiento' },
]

export function DevicePanel({ calm, onCalm }: { calm: boolean; onCalm: (calm: boolean) => void }) {
  return (
    <section className="panel">
      <h2>Movimiento</h2>
      <p>
        «Menos movimiento» quita las animaciones y el confeti para todos los perfiles. Si el dispositivo ya pide reducir
        el movimiento, Maty lo respeta siempre.
      </p>
      <div className="actions">
        <ChoiceGroup
          legend="Animaciones"
          name="motion"
          options={MOTION_OPTIONS}
          value={calm ? 'calm' : 'full'}
          onChange={(value) => onCalm(value === 'calm')}
        />
      </div>
    </section>
  )
}
