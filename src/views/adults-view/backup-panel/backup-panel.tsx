import { useRef, useState } from 'react'
import { ConfirmDialog } from '../../../componentes/confirm-dialog/confirm-dialog'
import { backupFileName, readBackup, serializeBackup } from '../../../lib/backup'
import { downloadText } from '../../../lib/download-text'
import type { Saved } from '../../../lib/saved-data'

const PROBLEMS = {
  invalid: 'Ese archivo no es una copia de Maty o está dañado. No se ha cambiado nada.',
  newer: 'Esa copia es de una versión más nueva de Maty. Actualiza la aplicación y vuelve a probar.',
}

const names = (data: Saved) => data.profiles.map((p) => p.name).join(', ') || 'ninguno'

export function BackupPanel({ data, onImport }: { data: Saved; onImport: (backup: Saved) => void }) {
  const file = useRef<HTMLInputElement>(null)
  const [chosen, setChosen] = useState<Saved | null>(null)
  const [message, setMessage] = useState('')

  const open = async (selected: File) => {
    const result = readBackup(await selected.text().catch(() => ''))
    if (result.kind === 'ok') setChosen(result.data)
    else setMessage(PROBLEMS[result.kind])
  }

  return (
    <section className="panel">
      <h2>Copia de seguridad</h2>
      <p>
        El progreso solo está en este navegador. Guarda una copia de vez en cuando: sirve para recuperarlo o para
        llevarlo a otro dispositivo.
      </p>
      <div className="actions">
        <button
          type="button"
          className="primary"
          disabled={data.profiles.length === 0}
          onClick={() => {
            downloadText(backupFileName(new Date()), serializeBackup(data))
            setMessage('Copia descargada.')
          }}
        >
          Guardar una copia
        </button>
        <button type="button" className="ghost" onClick={() => file.current?.click()}>
          Importa una copia
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const selected = e.target.files?.[0]
            // Se vacía para poder elegir otra vez el mismo archivo.
            e.target.value = ''
            setMessage('')
            if (selected) void open(selected)
          }}
        />
      </div>
      <p role="status">
        <b>{message}</b>
      </p>
      {chosen && (
        <ConfirmDialog
          title="¿Recuperar esta copia?"
          confirmLabel="Sustituir"
          onCancel={() => setChosen(null)}
          onConfirm={() => {
            onImport(chosen)
            setChosen(null)
            setMessage('Copia recuperada.')
          }}
        >
          <p>Perfiles en la copia: {names(chosen)}.</p>
          <p>Sustituirá todo lo guardado aquí (perfiles: {names(data)}). No se puede deshacer.</p>
        </ConfirmDialog>
      )}
    </section>
  )
}
