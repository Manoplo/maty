import { describe, expect, it } from 'vitest'
import { saveProfile } from './saved-data'
import { BACKUP_KEY, commit, KEY, LEGACY_KEY, load, type Store } from './storage'

const details = { name: 'Ana', gender: 'girl', color: '#5B3FD9', course: 3 } as const
const add = (id: string) => (data: Parameters<typeof saveProfile>[0]) => saveProfile(data, id, details)

function memory(initial: Record<string, string> = {}, { full = false } = {}) {
  const items = new Map(Object.entries(initial))
  const store: Store = {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => {
      if (full) throw new Error('QuotaExceededError')
      items.set(key, value)
    },
  }
  return { store, items }
}

describe('load', () => {
  it('empieza vacío sin avisos cuando no hay nada', () => {
    expect(load(memory().store)).toMatchObject({ status: 'ok', data: { profiles: [] } })
  })

  it('copia los datos dañados una sola vez antes de seguir', () => {
    const { store, items } = memory({ [KEY]: '{roto' })
    expect(load(store).status).toBe('recovered')
    expect(load(store).status).toBe('recovered')
    expect([...items.keys()]).toEqual([KEY, `${BACKUP_KEY}-1`])
    expect(items.get(`${BACKUP_KEY}-1`)).toBe('{roto')
  })

  it('no pisa una copia anterior distinta', () => {
    const { store, items } = memory({ [KEY]: '{nuevo', [`${BACKUP_KEY}-1`]: '{viejo' })
    load(store)
    expect(items.get(`${BACKUP_KEY}-1`)).toBe('{viejo')
    expect(items.get(`${BACKUP_KEY}-2`)).toBe('{nuevo')
  })

  it('no permite guardar si no pudo hacer la copia', () => {
    const { store, items } = memory({ [KEY]: '{roto' }, { full: true })
    const loaded = load(store)
    expect(loaded.status).toBe('unsaved')
    commit(loaded, add('a'), store)
    expect(items.get(KEY)).toBe('{roto')
  })
})

describe('commit', () => {
  it('guarda la migración sin borrar los datos antiguos', () => {
    const old = JSON.stringify({ profiles: [{ id: 'a', name: 'Ana', color: '#000' }], done: {} })
    const { store, items } = memory({ [LEGACY_KEY]: old })
    commit(load(store), add('b'), store)
    expect(load(store).data.profiles.map((p) => p.id)).toEqual(['a', 'b'])
    expect(items.get(LEGACY_KEY)).toBe(old)
  })

  it('no pierde lo que guardó otra pestaña', () => {
    const { store } = memory()
    const first = load(store)
    const second = load(store)
    commit(first, add('a'), store)
    commit(second, add('b'), store)
    expect(load(store).data.profiles.map((p) => p.id)).toEqual(['a', 'b'])
  })

  it('nunca escribe sobre datos de una versión posterior', () => {
    const { store, items } = memory()
    const before = load(store)
    items.set(KEY, '{"version":99}')
    expect(commit(before, add('a'), store).status).toBe('newer')
    expect(items.get(KEY)).toBe('{"version":99}')
  })

  it('sigue en memoria si deja de poder guardar', () => {
    const { store } = memory({}, { full: true })
    const first = commit(load(store), add('a'), store)
    const second = commit(first, add('b'), store)
    expect(second.status).toBe('unsaved')
    expect(second.data.profiles.map((p) => p.id)).toEqual(['a', 'b'])
  })
})
