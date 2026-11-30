import { useState } from 'react'
import { MatySays } from '../../componentes/maty-says/maty-says'
import { ProgressSteps } from '../../componentes/progress-steps/progress-steps'
import type { LessonStep } from '../module-player/module-content'
import './beats.css'
import './lesson-steps.css'

/** «Mira»: una explicación en pasos que se avanza, se repite y se deshace. */
export function LessonSteps({
  steps,
  step,
  finishLabel,
  onStep,
  onFinish,
}: {
  steps: LessonStep[]
  step: number
  finishLabel: string
  onStep: (step: number) => void
  onFinish: () => void
}) {
  const [replay, setReplay] = useState(0)
  const current = Math.min(step, steps.length - 1)
  const { say, Scene } = steps[current]
  const last = current === steps.length - 1

  return (
    <section className="lesson-steps" aria-label="Explicación">
      <ProgressSteps label="Paso" total={steps.length} current={current} />
      <div className="stage-board">
        {/* Cambiar la clave vuelve a lanzar las animaciones de la escena. */}
        <Scene key={`${current}-${replay}`} />
      </div>
      <MatySays>
        <p>{say}</p>
      </MatySays>
      <div className="actions">
        <button type="button" className="ghost" disabled={current === 0} onClick={() => onStep(current - 1)}>
          Atrás
        </button>
        <button type="button" className="ghost" onClick={() => setReplay(replay + 1)}>
          Repetir
        </button>
        <button type="button" className="primary" onClick={() => (last ? onFinish() : onStep(current + 1))}>
          {last ? finishLabel : 'Siguiente'}
        </button>
      </div>
    </section>
  )
}
