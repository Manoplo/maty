import { useSyncExternalStore } from 'react'
import { install, installState, subscribeInstall } from '../../../lib/install'

export function InstallPanel() {
  const state = useSyncExternalStore(subscribeInstall, installState)

  return (
    <section className="panel">
      <h2>Instalar Maty</h2>
      {state === 'installed' ? (
        <p>Ya estás usando Maty como aplicación. Funciona también sin conexión.</p>
      ) : (
        <>
          <p>Instalada, Maty se abre como una aplicación, funciona sin conexión y el progreso está más protegido.</p>
          {state === 'ready' ? (
            <div className="actions">
              <button type="button" className="primary" onClick={() => void install()}>
                Instalar
              </button>
            </div>
          ) : (
            <>
              <p>
                <b>iPad o iPhone:</b> en Safari, toca Compartir y después «Añadir a pantalla de inicio».
              </p>
              <p>
                <b>Android y ordenador:</b> abre el menú del navegador y busca «Instalar aplicación» o «Añadir a
                pantalla de inicio».
              </p>
              <p>La aplicación instalada puede empezar vacía: si es así, recupera una copia de seguridad.</p>
            </>
          )}
        </>
      )}
    </section>
  )
}
