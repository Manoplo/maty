// Lectura en voz alta con las voces del propio dispositivo: nada que descargar.
import { toSpeech } from './speech-text'

type Voice = Pick<SpeechSynthesisVoice, 'lang' | 'localService' | 'default'>

/**
 * La voz en español que se va a usar. Solo valen las del dispositivo: las demás
 * enviarían el texto a un servidor. Se prefiere la de España.
 */
export function pickVoice<V extends Voice>(voices: readonly V[]): V | undefined {
  const lang = (voice: V) => voice.lang.replace('_', '-').toLowerCase()
  const local = voices.filter((voice) => voice.localService && lang(voice).startsWith('es'))
  const spain = local.filter((voice) => lang(voice) === 'es-es')
  const best = spain.length > 0 ? spain : local
  return best.find((voice) => voice.default) ?? best[0]
}

const synth = () => (typeof speechSynthesis === 'undefined' ? undefined : speechSynthesis)

const voice = () => pickVoice(synth()?.getVoices() ?? [])

/** Las voces llegan tarde en algunos navegadores. */
export function subscribeVoices(onChange: () => void) {
  synth()?.addEventListener('voiceschanged', onChange)
  return () => synth()?.removeEventListener('voiceschanged', onChange)
}

export const canSpeak = () => voice() !== undefined

/** Lo que se está leyendo, para poder callarlo cuando desaparece de la pantalla. */
let speaking: string | null = null

/** Debe llamarse a raíz de un gesto. Corta lo que se estuviera leyendo. */
export function speak(text: string) {
  const chosen = voice()
  if (!chosen) return
  const utterance = new SpeechSynthesisUtterance(toSpeech(text))
  utterance.voice = chosen
  utterance.lang = chosen.lang
  utterance.rate = 0.9
  synth()?.cancel()
  speaking = text
  synth()?.speak(utterance)
}

export function stopSpeaking(text: string) {
  if (speaking !== text) return
  speaking = null
  synth()?.cancel()
}
