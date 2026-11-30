import { Speaker } from '../icons/speaker'
import './session-bar.css'

/** Cabecera de una sesión a pantalla completa: volver, título y sonido. */
export function SessionBar({
  backLabel,
  title,
  sound,
  onBack,
  onSound,
}: {
  backLabel: string
  title: string
  sound: boolean
  onBack: () => void
  onSound: (sound: boolean) => void
}) {
  return (
    <header className="session-bar">
      <button type="button" className="ghost" onClick={onBack}>
        {backLabel}
      </button>
      <h1>{title}</h1>
      <button
        type="button"
        className="ghost sound"
        aria-pressed={sound}
        aria-label="Sonido"
        onClick={() => onSound(!sound)}
      >
        <Speaker muted={!sound} />
      </button>
    </header>
  )
}
