import { describe, expect, it } from 'vitest'
import { backupFileName, readBackup, serializeBackup } from './backup'
import { EMPTY, saveProfile, setCalm } from './saved-data'

const data = setCalm(saveProfile(EMPTY, 'a', { name: 'Ana', gender: 'girl', color: '#5B3FD9', course: 3 }), true)

describe('copia de seguridad', () => {
  it('lo exportado se puede importar igual', () => {
    expect(readBackup(serializeBackup(data))).toEqual({ kind: 'ok', data })
  })

  it.each([
    'hola',
    '{}',
    '{"profiles":[]}',
    serializeBackup(EMPTY),
    '{"version":8,"profiles":[{"id":"a","name":"Ana"},{"id":"b"}]}',
  ])('rechaza lo que no es una copia entera: %s', (text) => {
    expect(readBackup(text)).toEqual({ kind: 'invalid' })
  })

  it('distingue una copia de una versión posterior', () => {
    expect(readBackup('{"version":99,"profiles":[]}')).toEqual({ kind: 'newer' })
  })

  it('pone la fecha en el nombre del archivo', () => {
    expect(backupFileName(new Date(2026, 0, 5))).toBe('maty-copia-2026-01-05.json')
  })
})
