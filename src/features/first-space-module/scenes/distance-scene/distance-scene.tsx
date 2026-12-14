import { at } from '../../../../lib/at'
import { DistanceTrack } from '../../distance-track/distance-track'
import './distance-scene.css'

export function DistanceScene() {
  return (
    <div className="first-distance">
      <p className="drop" style={at(0.3)}>
        <DistanceTrack thing="apple" distance={1} />
        <b>cerca</b>
      </p>
      <p className="drop" style={at(1.6)}>
        <DistanceTrack thing="star" distance={6} />
        <b>lejos</b>
      </p>
    </div>
  )
}
