import { useState } from 'react'
import { DigitKeys } from '../../componentes/digit-keys/digit-keys'
import { columnName, columnsOf, marksFor, resultDigits, wrongColumns } from '../../data/generate-accounts'
import { OPERATION_NAMES } from '../../data/operation-names'
import type { ExerciseProps } from '../module-player/module-content'
import type { AccountExercise } from './vertical-account.utils'
import './vertical-account.css'

const SHORT_NAMES = ['U', 'D', 'C', 'UM', 'DM', 'CM', 'M']

interface Cell {
  row: 'result' | 'mark'
  column: number
}

/** Una cuenta en vertical que se resuelve cifra a cifra, de derecha a izquierda. */
export function VerticalAccount({
  exercise,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<AccountExercise, string[]>) {
  const { op, a, b, method } = exercise
  const columns = columnsOf(exercise)
  const empty = () => Array<string>(columns).fill('')

  const [digits, setDigits] = useState(empty)
  // Las anotaciones dependen del método: al cambiarlo se empiezan de nuevo.
  const [notes, setNotes] = useState(() => ({ method, values: empty() }))
  const [active, setActive] = useState<Cell>({ row: 'result', column: 0 })

  const borrowing = op === 'subtraction' && method === 'borrow'
  const marksBelow = op === 'subtraction' && method === 'add-to-subtrahend'
  const markSize = borrowing ? 2 : 1
  const canMark = (column: number) => column >= (borrowing ? 0 : 1) && (op === 'sum' || column < String(a).length)

  const marks = revealed ? marksFor(exercise, method) : notes.method === method ? notes.values : empty()
  const result = revealed ? resultDigits(exercise) : digits
  const wrong = rejected ? wrongColumns(exercise, rejected) : []
  // De izquierda a derecha en pantalla; la columna 0 son las unidades.
  const order = Array.from({ length: columns }, (_, i) => columns - 1 - i)

  const replace = (values: string[], column: number, value: string) =>
    values.map((v, i) => (i === column ? value : v))
  const mark = (column: number, value: string) => setNotes({ method, values: replace(marks, column, value) })

  const type = (digit: string) => {
    const { row, column } = active
    if (row === 'mark') {
      const next = marks[column].length < markSize ? marks[column] + digit : digit
      mark(column, next)
      if (next.length === markSize) setActive({ row: 'result', column })
    } else {
      setDigits(replace(digits, column, digit))
      setActive({ row, column: Math.min(column + 1, columns - 1) })
    }
  }

  const erase = () => {
    const { row, column } = active
    if (row === 'mark') return mark(column, marks[column].slice(0, -1))
    // En una casilla vacía se borra la anterior (la de la derecha).
    const target = digits[column] || column === 0 ? column : column - 1
    setDigits(replace(digits, target, ''))
    setActive({ row, column: target })
  }

  const move = (direction: -1 | 1) =>
    setActive({ row: 'result', column: Math.min(columns - 1, Math.max(0, active.column - direction)) })

  const cell = (row: Cell['row'], column: number) => {
    const value = row === 'mark' ? marks[column] : result[column]
    const isActive = !locked && active.row === row && active.column === column
    const isWrong = row === 'result' && wrong.includes(column) && digits[column] === rejected?.[column]
    const label = row === 'mark' ? 'Llevada' : 'Resultado'
    return (
      <button
        key={column}
        type="button"
        data-answer="true"
        className={`cell ${row} ${isActive ? 'active' : ''} ${isWrong ? 'wrong' : ''}`}
        disabled={locked}
        aria-label={`${label} de ${columnName(column)}: ${value || 'vacío'}${isWrong ? ', revisar' : ''}`}
        aria-pressed={isActive}
        onClick={() => setActive({ row, column })}
      >
        {value}
      </button>
    )
  }

  const markRow = (
    <>
      <span />
      {order.map((column) => (canMark(column) ? cell('mark', column) : <span key={column} />))}
    </>
  )

  const operand = (n: number, sign: string) => (
    <>
      <span className="sign">{sign}</span>
      {order.map((column) => (
        <span key={column} className="figure">
          {column < String(n).length ? String(n).at(-1 - column) : ''}
        </span>
      ))}
    </>
  )

  return (
    <div className="vertical-account">
      <p className="sr">
        {a} {OPERATION_NAMES[op].sign} {b}
      </p>
      <div className="sheet" style={{ gridTemplateColumns: `repeat(${columns + 1}, var(--cell))` }}>
        <span />
        {order.map((column) => (
          <abbr key={column} title={columnName(column)}>
            {SHORT_NAMES[column]}
          </abbr>
        ))}
        {!marksBelow && markRow}
        {operand(a, '')}
        {operand(b, OPERATION_NAMES[op].sign)}
        {marksBelow && markRow}
        <hr />
        <span />
        {order.map((column) => cell('result', column))}
      </div>
      <DigitKeys
        locked={locked}
        canErase={active.row === 'mark' ? marks[active.column] !== '' : digits.some(Boolean)}
        canSubmit={digits.some(Boolean)}
        onDigit={type}
        onErase={erase}
        onSubmit={() => onAnswer(digits)}
        onMove={move}
      />
    </div>
  )
}
