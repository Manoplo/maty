import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import {
  digital,
  TIME_RATIOS,
  type TimeMoneyAnswer,
  type TimeMoneyExercise as Exercise,
} from '../../../data/generate-time-money'
import type { ExerciseProps } from '../../module-player/module-content'
import { Clock } from '../../../componentes/clock/clock'
import { MoneyPieces } from '../../../componentes/money-pieces/money-pieces'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './time-money-exercise.css'

export function TimeMoneyExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, TimeMoneyAnswer>) {
  switch (e.kind) {
    case 'read-clock':
      return (
        <div className="time-money-exercise">
          <Clock time={e.time} label="Un reloj de agujas" />
          <AnswerOptions
            options={e.options.map((value) => ({ value, label: value }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'say-time':
      return (
        <div className="time-money-exercise">
          <p className="shown">{digital(e.time)}</p>
          <div className="spoken">
            <AnswerOptions
              options={e.options.map((value) => ({ value, label: value }))}
              locked={locked}
              onPick={onAnswer}
            />
          </div>
        </div>
      )
    case 'time-convert': {
      const { big, small } = TIME_RATIOS[e.unit]
      return (
        <div className="time-money-exercise">
          <p className="shown">
            {e.amount} {big} = <span className="blank" aria-label="hueco" /> {small}
          </p>
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    }
    case 'coins':
    case 'notes':
      return (
        <div className="time-money-exercise">
          <MoneyPieces
            pieces={e.pieces}
            unit={e.kind === 'coins' ? 'cent' : 'euro'}
            label={e.kind === 'coins' ? 'Unas monedas de céntimos' : 'Unos billetes y monedas de euro'}
          />
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    default:
      return (
        <div className="time-money-exercise">
          <p className="problem-text">
            {e.kind === 'change'
              ? e.cents
                ? `Una goma cuesta ${e.price} céntimos. Pagas con 1 euro.`
                : `Algo cuesta ${e.price} €. Pagas con ${e.pay} €.`
              : `Compras ${e.count} cuadernos de ${e.each} € cada uno y pagas con ${e.pay} €. ¿Cuánto te devuelven?`}
          </p>
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
