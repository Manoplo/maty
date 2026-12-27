import { at } from '../../../../lib/at'
import './buy-scene.css'

export function BuyScene() {
  return (
    <div className="fourth-buy-scene">
      <div className="sheet" role="img" aria-label="2,35 euros más 0,90 euros son 3,25 euros">
        <div className="row"><i /><b>2</b><b>,</b><b>3</b><b>5</b><span>€</span></div>
        <div className="row"><i>+</i><b>0</b><b>,</b><b>9</b><b className="zero pop" style={at(0.5)}>0</b><span>€</span></div>
        <hr />
        <div className="row">
          <i />
          {['3', ',', '2', '5'].map((cell, c) => (
            <b key={c} className="drop" style={at(1.4 + (3 - c) * 0.5)}>
              {cell}
            </b>
          ))}
          <span>€</span>
        </div>
      </div>
      <p className="pop" style={at(3.4)}>
        Los dos cuestan 3,25 €
      </p>
    </div>
  )
}
