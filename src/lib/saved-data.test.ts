import { describe, expect, it } from 'vitest'
import { completeModule, completedIds, EMPTY, isComplete, readSaved, saveProfile } from './saved-data'

const details = { name: 'Ana', gender: 'girl', color: '#5B3FD9', course: 3 } as const

const v1 = JSON.stringify({
  profiles: [{ id: 'a', name: 'Ana', color: '#5B3FD9' }],
  currentId: 'a',
  done: { a: ['c3-numeros'] },
})

function dataOf(raw: string) {
  const result = readSaved(raw)
  if (result.kind === 'newer') throw new Error('no esperado')
  return result.data
}

describe('readSaved', () => {
  it('migra la primera versión conservando perfiles y cromos', () => {
    expect(readSaved(v1).kind).toBe('ok')
    const [profile] = dataOf(v1).profiles
    expect(profile).toMatchObject({ id: 'a', name: 'Ana', gender: null, course: null })
    expect(profile.modules).toEqual({ 'c3-numeros': { completed: true, completedAt: null } })
    expect(isComplete(profile)).toBe(false)
  })

  it('lee sin cambios lo que ella misma escribe', () => {
    const data = completeModule(saveProfile(EMPTY, 'a', details), 'a', 'c3-numeros', '2026-11-29')
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
  })

  it('conserva campos que no conoce', () => {
    const raw = JSON.stringify({ version: 2, profiles: [{ id: 'a', ...details, modules: {}, extra: 7 }] })
    expect(dataOf(raw).profiles[0]).toHaveProperty('extra', 7)
  })

  it.each(['{roto', 'null', '[]', '"hola"', '{}', '{"version":"2"}', '{"version":2,"profiles":{}}'])(
    'marca como dañado: %s',
    (raw) => {
      expect(readSaved(raw)).toEqual({ kind: 'damaged', data: EMPTY })
    },
  )

  it('rescata los perfiles sanos junto a uno dañado', () => {
    const raw = JSON.stringify({ version: 2, profiles: [{ id: 'a', ...details, modules: {} }, { id: 'b' }] })
    expect(readSaved(raw).kind).toBe('damaged')
    expect(dataOf(raw).profiles.map((p) => p.id)).toEqual(['a'])
  })

  it('no interpreta datos de una versión posterior', () => {
    expect(readSaved('{"version":3,"profiles":[]}')).toEqual({ kind: 'newer' })
  })
})

describe('saveProfile', () => {
  it('crea una sola vez y después actualiza sin perder el progreso', () => {
    let data = saveProfile(EMPTY, 'a', details)
    data = completeModule(data, 'a', 'c3-numeros', '2026-11-29')
    data = saveProfile(data, 'a', { ...details, course: 4 })
    expect(data.profiles).toHaveLength(1)
    expect(data.profiles[0].course).toBe(4)
    expect(completedIds(data.profiles[0])).toEqual(['c3-numeros'])
  })
})

describe('completeModule', () => {
  it('afecta solo a su perfil y conserva la primera fecha', () => {
    let data = saveProfile(saveProfile(EMPTY, 'a', details), 'b', details)
    data = completeModule(data, 'a', 'c3-numeros', '2026-11-29')
    data = completeModule(data, 'a', 'c3-numeros', '2026-12-05')
    expect(data.profiles[0].modules['c3-numeros'].completedAt).toBe('2026-11-29')
    expect(completedIds(data.profiles[1])).toEqual([])
  })
})
