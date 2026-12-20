import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { Counters } from '../../../componentes/counters/counters'
import { DotArray } from '../../../componentes/dot-array/dot-array'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Pile } from '../../../componentes/pile/pile'
import {
  problemText,
  termsOf,
  SKIP_SHOWN,
  type FirstGroupsAnswer,
  type FirstGroupsExercise as Exercise,
} from '../../../data/generate-first-groups'
import type { ExerciseProps } from '../../module-player/module-content'
import { ShareBoard } from '../../sharing-module/share-board/share-board'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './first-groups-exercise.css'

export function FirstGroupsExercise({ exercise: e, locked, revealed, onAnswer }: ExerciseProps<Exercise, FirstGroupsAnswer>) {
  switch (e.kind) {
    case 'share':
      return <ShareBoard total={e.total} plates={e.plates} locked={locked} revealed={revealed} onAnswer={onAnswer} />
    case 'times':
    case 'swap':
      return (
        <>
          {e.kind === 'times' && <p className="shown">{Array(e.groups).fill(e.size).join(' + ')}</p>}
          <AnswerOptions
            options={e.options.map(([x, y], value) => ({ value, label: `${x} × ${y}` }))}
            locked={locked}
            onPick={onAnswer}
          />
        </>
      )
    default:
      return (
        <>
          {e.kind === 'total' && (
            <div className="first-plates">
              {Array.from({ length: e.groups }, (_, i) => (
                <span key={i} className="plate">
                  <Counters thing={e.thing} count={e.size} secret />
                </span>
              ))}
            </div>
          )}
          {e.kind === 'product' && (
            <p className="shown">
              {e.groups} × {e.size}
            </p>
          )}
          {e.kind === 'array' && <DotArray rows={e.rows} columns={e.columns} />}
          {e.kind === 'skip' && <p className="shown">{termsOf(e.table, e.from, SKIP_SHOWN).join(', ')}, …</p>}
          {(e.kind === 'each' || e.kind === 'groups') && (
            <>
              <p className="problem-text">{problemText(e)}</p>
              <Pile count={e.total} />
            </>
          )}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
