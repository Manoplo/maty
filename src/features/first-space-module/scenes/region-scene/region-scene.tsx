import { at } from '../../../../lib/at'
import { RegionCircle } from '../../region-circle/region-circle'
import './region-scene.css'

const PLACES = [
  { place: 'dentro', text: 'dentro' },
  { place: 'borde', text: 'en el borde' },
  { place: 'fuera', text: 'fuera' },
] as const

export function RegionScene() {
  return (
    <ul className="first-region">
      {PLACES.map(({ place, text }, i) => (
        <li key={place} className="pop" style={at(0.3 + i * 1.2)}>
          <RegionCircle thing="star" place={place} label={`Una estrella ${text} del círculo`} />
          <b>{text}</b>
        </li>
      ))}
    </ul>
  )
}
