import { Maty } from '../../componentes/maty/maty'
import './update-needed.css'

export function UpdateNeeded() {
  return (
    <main className="update-needed">
      <Maty />
      <h1>Hay que actualizar Maty</h1>
      <p>Tu progreso está guardado con una versión más nueva. No hemos cambiado nada.</p>
      <button type="button" className="primary" onClick={() => location.reload()}>
        Volver a cargar
      </button>
    </main>
  )
}
