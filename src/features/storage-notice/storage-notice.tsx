import { useState } from 'react'
import { Notice } from '../../componentes/notice/notice'

const MESSAGES = {
  recovered:
    'Parte de lo guardado estaba dañado. Hemos hecho una copia en este navegador: avisa a una persona mayor.',
  unsaved: 'Ahora no se puede guardar. Lo que hagas se perderá al cerrar Maty.',
}

export function StorageNotice({ status }: { status: keyof typeof MESSAGES }) {
  const [seen, setSeen] = useState<keyof typeof MESSAGES | null>(null)

  if (seen === status) return null

  return (
    <Notice
      actions={
        <button type="button" className="ghost" onClick={() => setSeen(status)}>
          Entendido
        </button>
      }
    >
      {MESSAGES[status]}
    </Notice>
  )
}
