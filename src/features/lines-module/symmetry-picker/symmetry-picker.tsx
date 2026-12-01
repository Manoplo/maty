import { useState } from 'react'
import { GivenAnswer } from '../../../componentes/given-answer/given-answer'
import { mirror } from '../../../data/generate-geometry'
import { SymmetryBoard } from '../symmetry-board/symmetry-board'
import './symmetry-picker.css'

/** Pintar la mitad que falta y comprobar. */
export function SymmetryPicker({
  left,
  locked,
  revealed,
  onAnswer,
}: {
  left: number[]
  locked: boolean
  revealed?: boolean
  onAnswer: (cells: number[]) => void
}) {
  const [painted, setPainted] = useState<number[]>([])
  const solution = left.map(mirror)
  const right = painted.filter((cell) => solution.includes(cell)).length

  return (
    <div className="symmetry-picker">
      {revealed && <GivenAnswer answer={`${right} de ${solution.length} casillas en su sitio`} />}
      <SymmetryBoard
        filled={left}
        added={revealed ? solution : painted}
        locked={locked}
        label="Figura por completar"
        onToggle={(cell) =>
          setPainted((cells) => (cells.includes(cell) ? cells.filter((c) => c !== cell) : [...cells, cell]))
        }
      />
      <button
        type="button"
        className="primary"
        disabled={locked || painted.length === 0}
        onClick={() => onAnswer(painted.toSorted((a, b) => a - b))}
      >
        Comprobar
      </button>
    </div>
  )
}
