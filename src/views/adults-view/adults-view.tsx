import { useEffect, useState } from 'react'
import { AdultGate } from '../../features/adult-gate/adult-gate'
import type { Saved } from '../../lib/saved-data'
import { AboutPanel } from './about-panel/about-panel'
import { BackupPanel } from './backup-panel/backup-panel'
import { DevicePanel } from './device-panel/device-panel'
import { InstallPanel } from './install-panel/install-panel'
import { ProfilesPanel } from './profiles-panel/profiles-panel'
import './adults-view.css'

/** La zona de mayores: perfiles, copias, instalación y ajustes del dispositivo. */
export function AdultsView({
  data,
  onReset,
  onDelete,
  onImport,
  onCalm,
  onExit,
}: {
  data: Saved
  onReset: (profileId: string) => void
  onDelete: (profileId: string) => void
  /** Sustituye todo lo guardado por la copia. */
  onImport: (backup: Saved) => void
  onCalm: (calm: boolean) => void
  onExit: () => void
}) {
  // No se recuerda: cada visita vuelve a preguntar.
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="adults-view">
      <button type="button" className="ghost back" onClick={onExit}>
        Volver
      </button>
      <h1>Zona de mayores</h1>
      {passed ? (
        <>
          <ProfilesPanel profiles={data.profiles} onReset={onReset} onDelete={onDelete} />
          <BackupPanel data={data} onImport={onImport} />
          <InstallPanel />
          <DevicePanel calm={data.settings.calm} onCalm={onCalm} />
          <AboutPanel />
        </>
      ) : (
        <AdultGate onPass={() => setPassed(true)} />
      )}
    </main>
  )
}
