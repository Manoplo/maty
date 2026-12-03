// Sonidos suaves sintetizados: no hay archivos que descargar ni cachear.
// Cada nota es [frecuencia en Hz, inicio en s, duración en s].
const SOUNDS = {
  correct: [[659, 0, 0.14], [880, 0.1, 0.22]],
  retry: [[330, 0, 0.18], [294, 0.14, 0.24]],
  pass: [[523, 0, 0.16], [659, 0.13, 0.16], [784, 0.26, 0.16], [1047, 0.39, 0.4]],
  achievement: [
    [523, 0, 0.12], [523, 0.13, 0.12], [523, 0.26, 0.12], [659, 0.39, 0.3],
    [587, 0.68, 0.14], [659, 0.82, 0.14], [784, 0.96, 0.6], [1047, 0.96, 0.7],
  ],
  sticker: [[392, 0, 0.1], [784, 0.12, 0.14], [1175, 0.24, 0.3]],
}

export type SoundName = keyof typeof SOUNDS

let context: AudioContext | undefined

/** Debe llamarse a raíz de un gesto: los navegadores no dejan sonar antes. */
export function playSound(name: SoundName) {
  try {
    context ??= new AudioContext()
    void context.resume()
    for (const [frequency, start, duration] of SOUNDS[name]) {
      const from = context.currentTime + start
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'triangle'
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(0.0001, from)
      gain.gain.exponentialRampToValueAtTime(0.14, from + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, from + duration)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(from)
      oscillator.stop(from + duration)
    }
  } catch {
    /* sin audio: Maty funciona igual */
  }
}
