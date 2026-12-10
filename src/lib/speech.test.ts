import { describe, expect, it } from 'vitest'
import { pickVoice } from './speech'

const voice = (name: string, lang: string, localService = true, isDefault = false) => ({
  name,
  lang,
  localService,
  default: isDefault,
})

describe('pickVoice', () => {
  it('descarta las voces en línea', () => {
    expect(pickVoice([voice('Google', 'es-ES', false)])).toBeUndefined()
    expect(pickVoice([voice('Google', 'es-ES', false), voice('Helena', 'es-ES')])?.name).toBe('Helena')
  })

  it('prefiere la de España y admite otra en español', () => {
    expect(pickVoice([voice('Paulina', 'es-MX'), voice('Mónica', 'es_ES')])?.name).toBe('Mónica')
    expect(pickVoice([voice('Paulina', 'es-MX')])?.name).toBe('Paulina')
  })

  it('respeta la predeterminada entre las que valen', () => {
    expect(pickVoice([voice('Helena', 'es-ES'), voice('Laura', 'es-ES', true, true)])?.name).toBe('Laura')
  })

  it('no usa voces de otros idiomas', () => {
    expect(pickVoice([voice('Zira', 'en-US', true, true)])).toBeUndefined()
  })
})
