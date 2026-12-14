import type { ReactNode } from 'react'
import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { DigitOptions } from '../../../componentes/digit-options/digit-options'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import { THING_ART } from '../../../componentes/counters/counters.utils'
import {
  OBJECTS,
  compareText,
  type FirstMeasuresAnswer,
  type FirstMeasuresExercise as Exercise,
} from '../../../data/generate-first-measures'
import type { ExerciseProps } from '../../module-player/module-content'
import { Cup } from '../cup/cup'
import { Glass } from '../glass/glass'
import { MeasureRow } from '../measure-row/measure-row'
import { PartSquare } from '../part-square/part-square'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './first-measures-exercise.css'

/** Varios dibujos entre los que se toca uno; `layout` los coloca en fila o en columna. */
function Picks({
  layout,
  locked,
  label,
  items,
  onPick,
}: {
  layout: 'row' | 'column'
  locked: boolean
  label: string
  items: ReactNode[]
  onPick: (index: number) => void
}) {
  return (
    <div className={`first-picks ${layout}`}>
      {items.map((item, i) => (
        <button key={i} type="button" className="ghost" aria-label={`${label} ${i + 1}`} disabled={locked} onClick={() => onPick(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}

export function FirstMeasuresExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FirstMeasuresAnswer>) {
  switch (e.kind) {
    case 'size':
      return (
        <Picks
          layout="row"
          locked={locked}
          label="Pez"
          onPick={onAnswer}
          items={e.sizes.map((size) => (
            <span key={size} className="fish" style={{ width: `${1.5 + size * 1.7}rem` }}>
              <PixelSprite {...THING_ART.fish} />
            </span>
          ))}
        />
      )
    case 'long':
      return (
        <Picks
          layout="column"
          locked={locked}
          label="Cinta"
          onPick={onAnswer}
          items={e.lengths.map((n) => (
            <span key={n} className="bar" style={{ width: `${n * 2}rem` }} />
          ))}
        />
      )
    case 'wide':
      return (
        <Picks
          layout="row"
          locked={locked}
          label="Rectángulo"
          onPick={onAnswer}
          items={e.widths.map((n) => (
            <span key={n} className="rect" style={{ width: `${n * 0.9}rem` }} />
          ))}
        />
      )
    case 'half':
      return (
        <Picks
          layout="row"
          locked={locked}
          label="Cuadrado"
          onPick={onAnswer}
          items={e.cuts.map((cut) => (
            <PartSquare key={cut} cut={cut} label="Un cuadrado con una raya" />
          ))}
        />
      )
    case 'part':
      return (
        <>
          <PartSquare painted={e.painted} label="Un cuadrado pintado" />
          <AnswerOptions
            options={[
              { value: 'whole', label: 'Entero' },
              { value: 'half', label: 'Mitad' },
            ]}
            locked={locked}
            onPick={onAnswer}
          />
        </>
      )
    case 'measure':
      return (
        <>
          <MeasureRow n={e.n} />
          <DigitOptions locked={locked} onPick={onAnswer} />
        </>
      )
    case 'compare':
      return (
        <>
          <p className="problem-text">{compareText(e)}</p>
          <AnswerOptions options={e.names.map((name, value) => ({ value, label: name }))} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'fill':
      return (
        <Picks
          layout="row"
          locked={locked}
          label="Vaso"
          onPick={onAnswer}
          items={e.levels.map((level) => (
            <Glass key={level} level={level} secret />
          ))}
        />
      )
    case 'pour':
      return (
        <>
          <div className="first-pour">
            <Glass level={9} secret />
            <span className="cups" role="img" aria-label="Los vasos con los que se llena la jarra">
              {Array.from({ length: e.n }, (_, i) => (
                <Cup key={i} />
              ))}
            </span>
          </div>
          <DigitOptions locked={locked} onPick={onAnswer} />
        </>
      )
    case 'weight':
      return (
        <AnswerOptions options={e.items.map((item, value) => ({ value, label: OBJECTS[item] }))} locked={locked} onPick={onAnswer} />
      )
  }
}
