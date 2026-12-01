import { NumberPad } from '../../componentes/number-pad/number-pad'
import type { Fact } from '../../data/times-table'
import type { ExerciseProps } from '../module-player/module-content'
import '../numbers-module/numbers-exercise/numbers-exercise.css'

export function FactExercise({ exercise: { table, n }, locked, onAnswer }: ExerciseProps<Fact, number>) {
  return (
    <>
      <p className="shown">
        {table} × {n}
      </p>
      <NumberPad locked={locked} onSubmit={onAnswer} />
    </>
  )
}
