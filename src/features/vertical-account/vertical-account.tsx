import { useState } from 'react'
import { DigitKeys } from '../../componentes/digit-keys/digit-keys'
import { GivenAnswer } from '../../componentes/given-answer/given-answer'
import {
  columnName,
  columnsOf,
  marksFor,
  needsPartials,
  partialDigits,
  resultDigits,
  wrongColumns,
  type AccountExercise,
} from '../../data/generate-accounts'
import { OPERATION_NAMES } from '../../data/operation-names'
import type { ExerciseProps } from '../module-player/module-content'
import { writtenNumber } from './vertical-account.utils'
import './vertical-account.css'

const SHORT_NAMES = ['U', 'D', 'C', 'UM', 'DM', 'CM', 'M']

/** Las filas de cifras: el resultado y, al multiplicar por dos cifras, una por cada una. */
type Row = 'units' | 'tens' | 'result'

interface Cell {
  row: Row | 'mark'
  column: number
}

const ROW_LABELS = { mark: 'Llevada', units: 'Primera fila', tens: 'Segunda fila', result: 'Resultado' }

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

  const partials = needsPartials(exercise)

  const [rows, setRows] = useState<Record<Row, string[]>>(() => ({ units: empty(), tens: empty(), result: empty() }))
  // Las anotaciones dependen del método: al cambiarlo se empiezan de nuevo.
  const [notes, setNotes] = useState(() => ({ method, values: empty() }))
  const [active, setActive] = useState<Cell>({ row: partials ? 'units' : 'result', column: 0 })

  const borrowing = op === 'subtraction' && method === 'borrow'
  const marksBelow = op === 'subtraction' && method === 'add-to-subtrahend'
  const markSize = borrowing ? 2 : 1
  const canMark = (column: number) =>
    !partials && column >= (borrowing ? 0 : 1) && (op === 'sum' || column < String(a).length)
  // Las filas intermedias ocupan las cifras de arriba y una más; la segunda, desplazada.
  const first = (row: Cell['row']) => (row === 'tens' ? 1 : 0)
  const last = (row: Cell['row']) =>
    row === 'units' || row === 'tens' ? first(row) + String(a).length : columns - 1
  const clamp = (row: Cell['row'], column: number) => Math.min(last(row), Math.max(first(row), column))

  const marks = revealed ? marksFor(exercise, method) : notes.method === method ? notes.values : empty()
  const solution = revealed ? partialDigits(exercise) : null
  const shown: Record<Row, string[]> = solution
    ? { units: solution[0], tens: solution[1], result: resultDigits(exercise) }
    : rows
  const wrong = rejected ? wrongColumns(exercise, rejected) : []
  // De izquierda a derecha en pantalla; la columna 0 son las unidades.
  const order = Array.from({ length: columns }, (_, i) => columns - 1 - i)

  const replace = (values: string[], column: number, value: string) =>
    values.map((v, i) => (i === column ? value : v))
  const mark = (column: number, value: string) => setNotes({ method, values: replace(marks, column, value) })

  const fill = (row: Row, column: number, value: string) =>
    setRows({ ...rows, [row]: replace(rows[row], column, value) })

  const type = (digit: string) => {
    const { row, column } = active
    if (row === 'mark') {
      const next = marks[column].length < markSize ? marks[column] + digit : digit
      mark(column, next)
      if (next.length === markSize) setActive({ row: 'result', column })
    } else {
      fill(row, column, digit)
      setActive({ row, column: clamp(row, column + 1) })
    }
  }

  const erase = () => {
    const { row, column } = active
    if (row === 'mark') return mark(column, marks[column].slice(0, -1))
    // En una casilla vacía se borra la anterior (la de la derecha).
    const target = rows[row][column] ? column : clamp(row, column - 1)
    fill(row, target, '')
    setActive({ row, column: target })
  }

  const move = (direction: -1 | 1) => {
    const row = active.row === 'mark' ? 'result' : active.row
    setActive({ row, column: clamp(row, active.column - direction) })
  }

  const cell = (row: Cell['row'], column: number) => {
    const value = row === 'mark' ? marks[column] : shown[row][column]
    const isActive = !locked && active.row === row && active.column === column
    const isWrong = row === 'result' && wrong.includes(column) && rows.result[column] === rejected?.[column]
    return (
      <button
        key={column}
        type="button"
        data-answer="true"
        className={`cell ${row === 'units' || row === 'tens' ? 'partial' : row} ${isActive ? 'active' : ''} ${isWrong ? 'wrong' : ''}`}
        disabled={locked}
        aria-label={`${ROW_LABELS[row]}, ${columnName(column)}: ${value || 'vacío'}${isWrong ? ', revisar' : ''}`}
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

  const digitRow = (row: Row, sign = '') => (
    <>
      <span className="sign">{sign}</span>
      {order.map((column) =>
        column >= first(row) && column <= last(row) ? cell(row, column) : <span key={column} />,
      )}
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
      {revealed && <GivenAnswer answer={writtenNumber(rows.result)} />}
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
        {partials && (
          <>
            {digitRow('units')}
            {digitRow('tens', '+')}
            <hr />
          </>
        )}
        {digitRow('result')}
      </div>
      <DigitKeys
        locked={locked}
        canErase={active.row === 'mark' ? marks[active.column] !== '' : rows[active.row].some(Boolean)}
        canSubmit={rows.result.some(Boolean)}
        onDigit={type}
        onErase={erase}
        onSubmit={() => onAnswer(rows.result)}
        onMove={move}
      />
    </div>
  )
}
