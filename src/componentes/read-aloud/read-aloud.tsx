import { use, useEffect, useSyncExternalStore } from 'react'
import { SoundContext } from '../../lib/sound-context'
import { canSpeak, speak, stopSpeaking, subscribeVoices } from '../../lib/speech'
import { Speaker } from '../icons/speaker'
import './read-aloud.css'

/** Botón para oír un texto. No aparece sin sonido o sin una voz en español en el dispositivo. */
export function ReadAloud({ text }: { text: string }) {
  const sound = use(SoundContext)
  const available = useSyncExternalStore(subscribeVoices, canSpeak)

  // Al cambiar el texto, quitar el sonido o salir de la pantalla, se calla.
  useEffect(() => () => stopSpeaking(text), [text, sound])

  if (!sound || !available || !text) return null

  return (
    <button type="button" className="ghost read-aloud" aria-label="Escuchar" onClick={() => speak(text)}>
      <Speaker muted={false} />
    </button>
  )
}
