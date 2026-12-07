import { useRef, useState } from 'react'
import { MatySays } from '../../componentes/maty-says/maty-says'
import { ReadAloud } from '../../componentes/read-aloud/read-aloud'
import { useWrittenText } from '../../componentes/read-aloud/read-aloud.utils'
import { ProgressSteps } from '../../componentes/progress-steps/progress-steps'
import { MATY_LINES } from '../../data/maty-lines'
import type { Session } from '../../lib/module-session'
import type { SoundName } from '../../lib/sound'
import type { ExerciseContent, ModuleContent } from '../module-player/module-content'
import './exercise-run.css'

type Feedback = { kind: 'correct' } | { kind: 'retry'; hint?: string; answer: unknown } | { kind: 'solution' }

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
  content: ExerciseContent & Partial<Pick<ModuleContent, 'guided'>>
  /** En la fase `try` se usan los ejercicios guiados del módulo. */
  session: Pick<Session, 'seed' | 'results'> & { stage?: Session['stage'] }
  resumed: boolean
  play: (sound: SoundName) => void
  /** Se llama una vez por ejercicio, en cuanto queda resuelto: aquí se autoguarda. */
  onResolve: (correct: boolean, exercise: unknown) => void
  onFinish: () => void
}) {
  const guided = session.stage === 'try'
  const exercises = guided ? content.guided!.map((g) => g.exercise) : content.series(session.seed)
  const [index, setIndex] = useState(session.results.length)
  const [failures, setFailures] = useState(0)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [greet, setGreet] = useState(resumed)
  const board = useRef<HTMLDivElement>(null)
  // El enunciado completo: la pregunta y, si los hay, el problema o la cuenta.
  const statement = useWrittenText(board, 'h2, .problem-text, .shown, .words')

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
      onResolve(true, exercise)
      return
    }
    play('retry')
    setFailures(failures + 1)
    // En la prueba guiada se puede intentar sin límite.
    if (!guided && failures + 1 >= ATTEMPTS) {
      setFeedback({ kind: 'solution' })
      onResolve(false, exercise)
    } else {
      setFeedback({ kind: 'retry', hint: verdict.hint, answer: value })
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
        {/* Se calcula al pintar: si cambia la forma de explicar, cambia el texto. */}
        {content.solve(exercise).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </>
    ) : guided ? (
      <p>{content.guided![index].hint}</p>
    ) : greet ? (
      <p>{MATY_LINES.resume}</p>
    ) : null

  const { Exercise } = content

  return (
    <section className="exercise-run" aria-label={guided ? 'Prueba' : 'Practica'}>
      <ProgressSteps label="Ejercicio" total={exercises.length} current={index} results={session.results} />
      <div className="stage-board" ref={board}>
        <div className="statement">
          <h2>{content.prompt(exercise)}</h2>
          <ReadAloud text={statement} />
        </div>
        <Exercise
          key={index}
          exercise={exercise}
          locked={resolved}
          rejected={feedback?.kind === 'retry' ? feedback.answer : undefined}
          revealed={feedback?.kind === 'solution'}
          onAnswer={answer}
        />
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
