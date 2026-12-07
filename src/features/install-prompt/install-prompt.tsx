import { useSyncExternalStore } from 'react'
import { Notice } from '../../componentes/notice/notice'
import { declineInstall, install, installOffered, subscribeInstall } from '../../lib/install'
import './install-prompt.css'

/** Invita a instalar Maty al abrirla, solo donde el navegador deja hacerlo con un botón. */
export function InstallPrompt() {
  const offered = useSyncExternalStore(subscribeInstall, installOffered)

  if (!offered) return null

  return (
    <div className="install-prompt">
      <Notice
        actions={
          <>
            <button type="button" className="primary" onClick={() => void install()}>
              Instalar Maty
            </button>
            <button type="button" className="ghost" onClick={() => declineInstall(false)}>
              No, gracias
            </button>
            <button type="button" className="ghost" onClick={() => declineInstall(true)}>
              No volver a preguntar
            </button>
          </>
        }
      >
        ¡Puedes instalar Maty en un instante en el escritorio para un acceso rápido y sin internet! ¿Quieres probarlo?
      </Notice>
    </div>
  )
}
