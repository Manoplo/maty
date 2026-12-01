import { useState } from 'react'
import { DigitKeys } from '../../componentes/digit-keys/digit-keys'
import { GivenAnswer } from '../../componentes/given-answer/given-answer'
import { solveDivision, wrongParts, type DivisionAnswer } from '../../data/divide'
import type { AccountExercise } from '../../data/generate-accounts'
import type { ExerciseProps } from '../module-player/module-content'
import './box-division.css'

type Part = keyof DivisionAnswer

const LABELS: Record<Part, string> = { quotient: 'Cociente', remainder: 'Resto' }

/** Una división en su caja: se escriben el cociente y el resto. */
export function BoxDivision({
  exercise,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<AccountExercise, DivisionAnswer>) {
  const { a, b } = exercise
  const [answer, setAnswer] = useState<DivisionAnswer>({ quotient: '', remainder: '' })
  const [active, setActive] = useState<Part>('quotient')

  const solution = solveDivision(exercise)
  const wrong = rejected ? wrongParts(exercise, rejected) : []
  const maxLength = String(a).length
  const complete = answer.quotient !== '' && answer.remainder !== ''

  const write = (value: string) => setAnswer({ ...answer, [active]: value })

  const box = (part: Part) => {
    const value = revealed ? String(solution[part]) : answer[part]
    const isActive = !locked && active === part
    const isWrong = wrong.includes(part) && answer[part] === rejected?.[part]
    return (
      <div className={`part ${part}`}>
        <button
          type="button"
          data-answer="true"
          className={`${isActive ? 'active' : ''} ${isWrong ? 'wrong' : ''}`}
          disabled={locked}
          aria-label={`${LABELS[part]}: ${value || 'vacío'}${isWrong ? ', revisar' : ''}`}
          aria-pressed={isActive}
          onClick={() => setActive(part)}
        >
          {value}
        </button>
        <span aria-hidden="true">{LABELS[part]}</span>
      </div>
    )
  }

  return (
    <div className="box-division">
      {revealed && <GivenAnswer answer={`cociente ${answer.quotient} y resto ${answer.remainder}`} />}
      <p className="sr">
        {a} entre {b}
      </p>
      <div className="sheet">
        <span className="dividend" aria-hidden="true">
          {a}
        </span>
        <span className="divisor" aria-hidden="true">
          {b}
        </span>
        {box('remainder')}
        {box('quotient')}
      </div>
      <DigitKeys
        locked={locked}
        canErase={answer[active] !== ''}
        canSubmit={complete}
        onDigit={(digit) => {
          if (answer[active].length < maxLength) write(answer[active] + digit)
        }}
        onErase={() => write(answer[active].slice(0, -1))}
        onSubmit={() => onAnswer(answer)}
        onMove={(direction) => setActive(direction === -1 ? 'remainder' : 'quotient')}
      />
    </div>
  )
}
