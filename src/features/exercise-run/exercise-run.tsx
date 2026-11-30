import { useState } from 'react'
import { MatySays } from '../../componentes/maty-says/maty-says'
import { ProgressSteps } from '../../componentes/progress-steps/progress-steps'
import { MATY_LINES } from '../../data/maty-lines'
import type { Session } from '../../lib/module-session'
import type { SoundName } from '../../lib/sound'
import type { ModuleContent } from '../module-player/module-content'
import '../lesson-steps/lesson-steps.css'
import './exercise-run.css'

type Feedback = { kind: 'correct' } | { kind: 'retry'; hint?: string } | { kind: 'solution'; lines: string[] }

const ATTEMPTS = 2

/** «Prueba» y «Practica»: un ejercicio cada vez, con la reacción de Maty. */
export function ExerciseRun({
  content,
  session,
  resumed,
  play,
  onResolve,
  onFinish,
}: {
  content: ModuleContent
  session: Session
  resumed: boolean
  play: (sound: SoundName) => void
  /** Se llama una vez por ejercicio, en cuanto queda resuelto: aquí se autoguarda. */
  onResolve: (correct: boolean) => void
  onFinish: () => void
}) {
  const guided = session.stage === 'try'
  const exercises = guided ? content.guided.map((g) => g.exercise) : content.series(session.seed)
  const [index, setIndex] = useState(session.results.length)
  const [failures, setFailures] = useState(0)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [greet, setGreet] = useState(resumed)

  const exercise = exercises[index]
  const resolved = feedback?.kind === 'correct' || feedback?.kind === 'solution'
  const last = index === exercises.length - 1

  const answer = (value: unknown) => {
    if (resolved) return
    setGreet(false)
    const verdict = content.check(exercise, value)
    if (verdict.correct) {
      play('correct')
      setFeedback({ kind: 'correct' })
      onResolve(true)
      return
    }
    play('retry')
    setFailures(failures + 1)
    // En la prueba guiada se puede intentar sin límite.
    if (!guided && failures + 1 >= ATTEMPTS) {
      setFeedback({ kind: 'solution', lines: content.solve(exercise) })
      onResolve(false)
    } else {
      setFeedback({ kind: 'retry', hint: verdict.hint })
    }
  }

  const next = () => {
    if (last) return onFinish()
    setIndex(index + 1)
    setFailures(0)
    setFeedback(null)
  }

  const message =
    feedback?.kind === 'correct' ? (
      <p>
        <b>{MATY_LINES.praise[index % MATY_LINES.praise.length]}</b>
      </p>
    ) : feedback?.kind === 'retry' ? (
      <>
        <p>
          <b>{feedback.hint}</b>
        </p>
        <p>{MATY_LINES.retry}</p>
      </>
    ) : feedback?.kind === 'solution' ? (
      <>
        <p>
          <b>{MATY_LINES.solution}</b>
        </p>
        {feedback.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </>
    ) : guided ? (
      <p>{content.guided[index].hint}</p>
    ) : greet ? (
      <p>{MATY_LINES.resume}</p>
    ) : null

  const { Exercise } = content

  return (
    <section className="exercise-run" aria-label={guided ? 'Prueba' : 'Practica'}>
      <ProgressSteps label="Ejercicio" total={exercises.length} current={index} results={session.results} />
      <div className="stage-board">
        <h2>{content.prompt(exercise)}</h2>
        <Exercise key={index} exercise={exercise} locked={resolved} onAnswer={answer} />
      </div>
      <MatySays mood={feedback?.kind === 'correct' ? 'happy' : 'idle'}>{message}</MatySays>
      {resolved && (
        <button type="button" className="primary" onClick={next} autoFocus>
          {!last ? 'Siguiente' : guided ? 'A practicar' : 'Ver resultado'}
        </button>
      )}
    </section>
  )
}
