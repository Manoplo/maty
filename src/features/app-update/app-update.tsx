import { useRegisterSW } from 'virtual:pwa-register/react'
import { Notice } from '../../componentes/notice/notice'

/** Registra el service worker y deja decidir cuándo cargar una versión nueva. */
export function AppUpdate() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh) return null

  return (
    <Notice
      actions={
        <>
          <button type="button" className="primary" onClick={() => updateServiceWorker()}>
            Actualizar
          </button>
          <button type="button" className="ghost" onClick={() => setNeedRefresh(false)}>
            Luego
          </button>
        </>
      }
    >
      Hay una versión nueva de Maty.
    </Notice>
  )
}
