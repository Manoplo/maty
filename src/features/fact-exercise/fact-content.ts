import { checkFact, explainFact, factSeries, type Fact } from '../../data/times-table'
import { defineExercises } from '../module-player/module-content'
import { FactExercise } from './fact-exercise'

/** La práctica de una tabla, lista para el motor de ejercicios. */
export const factContent = (table: number) =>
  defineExercises<Fact, number>({
    series: (seed) => factSeries(table, seed),
    prompt: () => '¿Cuánto es?',
    check: checkFact,
    solve: explainFact,
    fact: ({ table, n }) => [table, n],
    Exercise: FactExercise,
  })
