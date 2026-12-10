import { describe, expect, it } from 'vitest'
import { joinSentences, toSpeech } from './speech-text'

describe('toSpeech', () => {
  it('lee los signos con palabras', () => {
    expect(toSpeech('3 + 2 = 5')).toBe('3 más 2 es igual a 5')
    expect(toSpeech('9 − 4')).toBe('9 menos 4')
    expect(toSpeech('6 × 7')).toBe('6 por 7')
    expect(toSpeech('4 < 8 y 8 > 4')).toBe('4 es menor que 8 y 8 es mayor que 4')
  })

  it('distingue una división de una hora', () => {
    expect(toSpeech('12 : 3')).toBe('12 entre 3')
    expect(toSpeech('Son las 2:35')).toBe('Son las 2:35')
  })

  it('quita el punto de millar sin tocar el punto final', () => {
    expect(toSpeech('Construye el 3.425.')).toBe('Construye el 3425.')
    expect(toSpeech('Quedan 5. 100 más.')).toBe('Quedan 5. 100 más.')
  })

  it('dice las unidades enteras, en singular o plural', () => {
    expect(toSpeech('1 m son 100 cm.')).toBe('un metro son 100 centímetros.')
    expect(toSpeech('1.000 g y 2 kg')).toBe('1000 gramos y 2 kilogramos')
    expect(toSpeech('Pagas 5 € y 20 c')).toBe('Pagas 5 euros y 20 céntimos')
    expect(toSpeech('21 l, 1 ml')).toBe('21 litros, un mililitro')
  })

  it('no confunde palabras con unidades', () => {
    expect(toSpeech('Hay 3 manzanas, 2 gatos y 4 lápices')).toBe('Hay 3 manzanas, 2 gatos y 4 lápices')
  })
})

describe('joinSentences', () => {
  it('añade la pausa que falte y salta los vacíos', () => {
    expect(joinSentences(['¿Cuánto es?', ' 3 + 2 ', '', 'Toca el número'])).toBe('¿Cuánto es? 3 + 2. Toca el número.')
  })
})
