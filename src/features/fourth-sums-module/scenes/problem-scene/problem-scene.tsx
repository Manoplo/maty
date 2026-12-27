import { PROBLEMS } from '../../../../data/generate-fourth-sums'
import { at } from '../../../../lib/at'
import './problem-scene.css'

const PARTS = [
  { name: 'Datos', text: '3.200 cuadernos, 1.500 que llegan y 900 que se venden.' },
  { name: 'Primera', text: 'Llegan más: 3.200 + 1.500 = 4.700.' },
  { name: 'Segunda', text: 'Se venden: 4.700 − 900 = 3.800.' },
  { name: 'Respuesta', text: 'Le quedan 3.800 cuadernos.' },
]

export function ProblemScene() {
  return (
    <div className="fourth-problem-scene">
      <p className="pop">{PROBLEMS[0].text('3.200', '1.500', '900')}</p>
      <dl>
        {PARTS.map((part, i) => (
          <div key={part.name} className="drop" style={at(1.4 + i * 1.2)}>
            <dt>{part.name}</dt>
            <dd>{part.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
