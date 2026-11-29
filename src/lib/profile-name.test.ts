import { describe, expect, it } from 'vitest'
import { cleanName, isNameTaken, nameKey } from './profile-name'

describe('profile-name', () => {
  it('limpia los espacios sobrantes', () => {
    expect(cleanName('  Ana   María ')).toBe('Ana María')
  })

  it('ignora mayúsculas, tildes y espacios', () => {
    expect(nameKey('Ana María')).toBe(nameKey('anamaria'))
    expect(nameKey('Ángel')).toBe(nameKey('ANGEL'))
  })

  it('distingue la ñ', () => {
    expect(nameKey('Begoña')).not.toBe(nameKey('Begona'))
  })

  const profiles = [
    { id: 'a', name: 'Lucía' },
    { id: 'b', name: 'lucia' },
    { id: 'c', name: 'Hugo' },
  ]

  it('detecta un nombre ya usado', () => {
    expect(isNameTaken('LUCIA', profiles)).toBe(true)
    expect(isNameTaken('Sara', profiles)).toBe(false)
  })

  it('deja que un perfil conserve su nombre, incluso si estaba repetido', () => {
    expect(isNameTaken('Lucía', profiles, profiles[0])).toBe(false)
    expect(isNameTaken('Hugo', profiles, profiles[0])).toBe(true)
  })
})
