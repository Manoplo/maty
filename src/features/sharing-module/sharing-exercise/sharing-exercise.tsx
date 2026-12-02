import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Pile } from '../../../componentes/pile/pile'
import { SharePlates } from '../../../componentes/share-plates/share-plates'
import {
  EACH_PROBLEMS,
  GROUP_PROBLEMS,
  type SharingAnswer,
  type SharingExercise as Exercise,
} from '../../../data/generate-sharing'
import type { ExerciseProps } from '../../module-player/module-content'
import { ShareBoard } from '../share-board/share-board'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './sharing-exercise.css'

export function SharingExercise({
  exercise: e,
  locked,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise, SharingAnswer>) {
  switch (e.kind) {
    case 'share':
      return <ShareBoard total={e.total} plates={e.plates} locked={locked} revealed={revealed} onAnswer={onAnswer} />
    case 'term':
      return <AnswerOptions options={e.options.map((n) => ({ value: n, label: n }))} locked={locked} onPick={onAnswer} />
    case 'expression':
      return (
        <div className="sharing-exercise">
          <SharePlates plates={e.plates} each={e.total / e.plates} />
          <AnswerOptions
            options={e.options.map((label, value) => ({ value, label }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    default:
      return (
        <div className="sharing-exercise">
          {e.kind === 'inverse' ? (
            <p className="shown">
              {e.b} × <span className="blank" aria-label="hueco" /> = {e.a}
            </p>
          ) : (
            <>
              <p className="problem-text">
                {e.kind === 'each'
                  ? EACH_PROBLEMS[e.template](e.total, e.plates)
                  : GROUP_PROBLEMS[e.template](e.total, e.size)}
              </p>
              <Pile count={e.total} />
            </>
          )}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
