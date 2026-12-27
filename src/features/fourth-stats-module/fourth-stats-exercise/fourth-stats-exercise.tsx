import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { BarChart } from '../../../componentes/bar-chart/bar-chart'
import { DataTable } from '../../../componentes/data-table/data-table'
import { DoubleTable } from '../../../componentes/double-table/double-table'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Pictogram } from '../../../componentes/pictogram/pictogram'
import { TallyTable } from '../../../componentes/tally-table/tally-table'
import {
  DAYS,
  DATA_TYPES,
  doubleData,
  type FourthStatsAnswer,
  type FourthStatsExercise as Exercise,
} from '../../../data/generate-fourth-stats'
import type { ExerciseProps } from '../../module-player/module-content'

export function FourthStatsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthStatsAnswer>) {
  const pad = (digits: number) => <NumberPad maxDigits={digits} locked={locked} onSubmit={onAnswer} />
  switch (e.kind) {
    case 'tally':
      return (
        <>
          <TallyTable survey={e.survey} />
          {pad(2)}
        </>
      )
    case 'frequency-total':
      return (
        <>
          <DataTable survey={e.survey} />
          {pad(3)}
        </>
      )
    case 'bar-read':
      return (
        <>
          <BarChart survey={e.survey} max={20} step={2} />
          {pad(2)}
        </>
      )
    case 'bar-difference':
      return (
        <>
          <BarChart survey={e.survey} max={20} step={2} marked={[e.first, e.second]} />
          {pad(2)}
        </>
      )
    case 'pictogram-read':
      return (
        <>
          <Pictogram survey={e.survey} value={e.key} />
          {pad(3)}
        </>
      )
    case 'double-read':
      return (
        <>
          <DoubleTable {...doubleData(e)} mark={{ row: e.row, column: e.column }} />
          {pad(2)}
        </>
      )
    case 'double-total':
      return (
        <>
          <DoubleTable {...doubleData(e)} mark={e.along === 'row' ? { row: e.index } : { column: e.index }} />
          {pad(3)}
        </>
      )
    case 'data-type':
      return (
        <AnswerOptions options={DATA_TYPES.map((t) => ({ value: t, label: t }))} locked={locked} onPick={onAnswer} />
      )
    case 'record':
      return (
        <>
          <DoubleTable
            title="Temperatura en grados"
            rows={['Grados']}
            columns={DAYS}
            values={[e.temperatures]}
          />
          <AnswerOptions options={DAYS.map((d) => ({ value: d, label: d }))} locked={locked} onPick={onAnswer} />
        </>
      )
  }
}

