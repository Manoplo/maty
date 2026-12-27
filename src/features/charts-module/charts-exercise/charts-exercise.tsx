import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import {
  BALL_NAMES,
  BALLS,
  CHANCES,
  labelsOf,
  SENTENCES,
  type ChartsAnswer,
  type ChartsExercise as Exercise,
} from '../../../data/generate-charts'
import type { ExerciseProps } from '../../module-player/module-content'
import { BallBag } from '../ball-bag/ball-bag'
import { BarChart } from '../../../componentes/bar-chart/bar-chart'
import { DataTable } from '../../../componentes/data-table/data-table'
import { Pictogram } from '../../../componentes/pictogram/pictogram'
import './charts-exercise.css'

const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

export function ChartsExercise({ exercise: e, locked, revealed, onAnswer }: ExerciseProps<Exercise, ChartsAnswer>) {
  const chances = CHANCES.map((value) => ({ value, label: capital(value) }))
  const pad = <NumberPad locked={locked} onSubmit={onAnswer} />
  const answers = (options: { value: string; label: string }[]) => (
    <div className="charts-answers">
      <AnswerOptions options={options} locked={locked} onPick={onAnswer} />
    </div>
  )

  switch (e.kind) {
    case 'table-read':
    case 'total':
      return (
        <div className="charts-exercise">
          <DataTable survey={e.survey} />
          {pad}
        </div>
      )
    case 'pictogram-read':
      return (
        <div className="charts-exercise">
          <Pictogram survey={e.survey} value={e.key} />
          {pad}
        </div>
      )
    case 'bar-read':
    case 'bar-difference':
      return (
        <div className="charts-exercise">
          {/* Con la solución a la vista, se escriben los números. */}
          <BarChart
            survey={e.survey}
            values={revealed}
            marked={revealed ? (e.kind === 'bar-read' ? [e.pick] : [e.first, e.second]) : []}
          />
          {pad}
        </div>
      )
    case 'bar-most':
      return (
        <div className="charts-exercise">
          <BarChart survey={e.survey} values={revealed} />
          {answers(labelsOf(e.survey).map((value) => ({ value, label: value })))}
        </div>
      )
    case 'chance':
      return (
        <div className="charts-exercise">
          <BallBag balls={e.balls} />
          {answers(chances)}
        </div>
      )
    case 'likely':
      return (
        <div className="charts-exercise">
          <BallBag balls={e.balls} />
          {answers(BALLS.map((value) => ({ value, label: capital(BALL_NAMES[value]) })))}
        </div>
      )
    case 'sentence':
      return (
        <div className="charts-exercise">
          <p className="problem-text">{SENTENCES[e.sentence].text}</p>
          {answers(chances)}
        </div>
      )
  }
}
