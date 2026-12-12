import { AnswerOptions } from '../answer-options/answer-options'
import './digit-options.css'

/** Los números del 0 al 9 para tocar: responder sin teclado ni «Comprobar». */
export function DigitOptions({ locked, onPick }: { locked: boolean; onPick: (n: number) => void }) {
  return (
    <div className="digit-options">
      <AnswerOptions
        options={Array.from({ length: 10 }, (_, n) => ({ value: n, label: n }))}
        locked={locked}
        onPick={onPick}
      />
    </div>
  )
}
