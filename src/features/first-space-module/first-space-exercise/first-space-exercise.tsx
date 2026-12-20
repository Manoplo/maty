import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { THING_ART, THING_NAMES } from '../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import {
  cellIndex,
  DIRECTIONS,
  routeText,
  type FirstSpaceAnswer,
  type FirstSpaceExercise as Exercise,
} from '../../../data/generate-first-space'
import type { ExerciseProps } from '../../module-player/module-content'
import { AroundBox } from '../around-box/around-box'
import { DepthPicture } from '../depth-picture/depth-picture'
import { DistanceTrack } from '../distance-track/distance-track'
import { GridBoard } from '../grid-board/grid-board'
import { RegionCircle } from '../region-circle/region-circle'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './first-space-exercise.css'

const capital = (text: string) => text[0].toUpperCase() + text.slice(1)
const options = <T extends string>(values: readonly T[]) => values.map((value) => ({ value, label: capital(value) }))

export function FirstSpaceExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FirstSpaceAnswer>) {
  switch (e.kind) {
    case 'vertical':
      return <AroundBox items={{ encima: e.things[0], debajo: e.things[1] }} locked={locked} onPick={onAnswer} />
    case 'side':
      return <AroundBox items={{ izquierda: e.things[0], derecha: e.things[1] }} locked={locked} onPick={onAnswer} />
    case 'depth':
      return (
        <>
          <DepthPicture thing={e.thing} place={e.place} label="Una caja y algo delante o detrás" />
          <AnswerOptions options={options(['delante', 'detrás'])} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'distance':
      return (
        <div className="first-tracks">
          {e.things.map((thing, i) => (
            <button
              key={thing}
              type="button"
              className="ghost"
              aria-label={THING_NAMES[thing].one}
              disabled={locked}
              onClick={() => onAnswer(thing)}
            >
              <DistanceTrack thing={thing} distance={e.distances[i]} />
            </button>
          ))}
        </div>
      )
    case 'region':
      return (
        <>
          <RegionCircle thing={e.thing} place={e.place} label="Un círculo y algo cerca de su borde" />
          <AnswerOptions
            options={[
              { value: 'dentro', label: 'Dentro' },
              { value: 'borde', label: 'En el borde' },
              { value: 'fuera', label: 'Fuera' },
            ]}
            locked={locked}
            onPick={onAnswer}
          />
        </>
      )
    case 'where':
      return (
        <>
          <AroundBox items={{ [e.place]: e.thing }} />
          <AnswerOptions options={options(['encima', 'debajo', 'izquierda', 'derecha'])} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'route':
      return (
        <>
          <p className="problem-text">{routeText(e)}</p>
          <GridBoard marks={{ [cellIndex(e.start)]: <PixelSprite {...THING_ART.fish} /> }} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'arrow':
      return (
        <>
          <GridBoard
            marks={{
              [cellIndex(e.start)]: <PixelSprite {...THING_ART.fish} />,
              [cellIndex(e.goal)]: <PixelSprite {...THING_ART.star} />,
            }}
          />
          <AnswerOptions options={options(DIRECTIONS)} locked={locked} onPick={onAnswer} />
        </>
      )
  }
}
