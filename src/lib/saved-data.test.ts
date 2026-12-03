import { describe, expect, it } from 'vitest'
import { record, startSession, toStage } from './module-session'
import {
  adoptAchievement,
  completeModule,
  completedIds,
  deleteProfile,
  EMPTY,
  isComplete,
  markSeen,
  readSaved,
  recordAccount,
  recordFact,
  resetProgress,
  saveProfile,
  saveSession,
  setCalm,
  setSound,
  setSubtraction,
  setTheme,
  unlockAchievements,
  unseenAchievements,
  wearReward,
} from './saved-data'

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

  it.each([2, 3, 4, 5, 6, 7])('actualiza la versión %i sin perder nada', (version) => {
    const modules = { 'c3-numeros': { completed: true, completedAt: null } }
    const raw = JSON.stringify({ version, profiles: [{ id: 'a', ...details, modules }] })
    expect(readSaved(raw).kind).toBe('ok')
    expect(dataOf(raw)).toMatchObject({
      version: 8,
      settings: { calm: false },
      profiles: [{ modules, sound: true, subtraction: 'add-to-subtrahend', arithmetic: {}, facts: {}, achievements: {} }],
    })
  })

  it('descarta una serie de cuentas ilegible sin perder los aciertos', () => {
    const arithmetic = { sum: { attempted: 3, correct: 2, session: { level: 9 } } }
    const raw = JSON.stringify({ version: 6, profiles: [{ id: 'a', ...details, modules: {}, arithmetic }] })
    expect(readSaved(raw).kind).toBe('damaged')
    expect(dataOf(raw).profiles[0].arithmetic).toEqual({ sum: { attempted: 3, correct: 2 } })
  })

  it('descarta una serie de un nivel que la operación no tiene', () => {
    const session = { level: 1, seed: 1, results: [] }
    const arithmetic = { division: { attempted: 0, correct: 0, session } }
    const raw = JSON.stringify({ version: 6, profiles: [{ id: 'a', ...details, modules: {}, arithmetic }] })
    expect(readSaved(raw).kind).toBe('damaged')
  })

  it('descarta una sesión ilegible sin perder el cromo', () => {
    const modules = { m: { completed: true, completedAt: null, session: { stage: 'x' } } }
    const raw = JSON.stringify({ version: 3, profiles: [{ id: 'a', ...details, modules }] })
    expect(readSaved(raw).kind).toBe('damaged')
    expect(dataOf(raw).profiles[0].modules.m).toEqual({ completed: true, completedAt: null })
  })

  it('conserva campos que no conoce', () => {
    const raw = JSON.stringify({ version: 2, profiles: [{ id: 'a', ...details, modules: {}, extra: 7 }] })
    expect(dataOf(raw).profiles[0]).toHaveProperty('extra', 7)
  })

  it.each(['{roto', 'null', '[]', '"hola"', '{}', '{"version":"2"}', '{"version":8,"profiles":{}}'])(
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
    expect(readSaved('{"version":9,"profiles":[]}')).toEqual({ kind: 'newer' })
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

describe('saveSession', () => {
  const practice = (correct: number) =>
    Array.from({ length: 10 }, (_, i) => i < correct).reduce(record, toStage(startSession(1), 'practice'))
  const save = (data: typeof EMPTY, session: ReturnType<typeof practice> | null, date = '2026-11-30') =>
    saveSession(data, 'a', 'm', session, date)
  const progress = (data: typeof EMPTY) => data.profiles[0].modules.m
  const empty = saveProfile(EMPTY, 'a', details)

  it('guarda la sesión y se puede releer', () => {
    const data = save(empty, record(toStage(startSession(1), 'practice'), true))
    expect(progress(data)).toMatchObject({ completed: false, session: { results: [true] } })
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
  })

  it('completa el módulo solo al superar la serie', () => {
    expect(progress(save(empty, practice(7))).completed).toBe(false)
    expect(progress(save(empty, practice(8)))).toMatchObject({
      completed: true,
      completedAt: '2026-11-30',
      bestScore: 8,
    })
  })

  it('al repasar conserva el cromo, la fecha y la mejor nota', () => {
    let data = save(empty, practice(10))
    data = save(data, practice(8), '2026-12-09')
    data = save(data, practice(2), '2026-12-10')
    data = save(data, null)
    expect(progress(data)).toEqual({ completed: true, completedAt: '2026-11-30', bestScore: 10 })
  })
})

describe('recordAccount', () => {
  const session = (results: boolean[]) => ({ level: 3 as const, seed: 7, results })
  const empty = saveProfile(EMPTY, 'a', details)

  it('suma los totales, guarda la serie y se puede releer', () => {
    let data = recordAccount(empty, 'a', 'sum', session([true]), true)
    data = recordAccount(data, 'a', 'sum', session([true, false]), false)
    expect(data.profiles[0].arithmetic.sum).toEqual({ attempted: 2, correct: 1, session: session([true, false]) })
    expect(data.profiles[0].arithmetic.subtraction).toBeUndefined()
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
  })

  it('cierra la serie al llegar a 10', () => {
    const data = recordAccount(empty, 'a', 'subtraction', session(Array(10).fill(true)), true)
    expect(data.profiles[0].arithmetic.subtraction).toEqual({ attempted: 1, correct: 1 })
  })
})

describe('recordFact', () => {
  const empty = saveProfile(EMPTY, 'a', details)

  it('cuenta aciertos hasta dominar, sin importar el orden, y se puede releer', () => {
    let data = recordFact(empty, 'a', 7, 3, true)
    data = recordFact(data, 'a', 3, 7, true)
    data = recordFact(data, 'a', 3, 7, true)
    expect(data.profiles[0].facts).toEqual({ '3x7': 2 })
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
  })

  it('un fallo no quita nada', () => {
    const data = recordFact(recordFact(empty, 'a', 2, 2, true), 'a', 2, 2, false)
    expect(data.profiles[0].facts).toEqual({ '2x2': 1 })
  })

  it('descarta resultados ilegibles sin perder los demás', () => {
    const facts = { '2x3': 2, '3x2': 1, '4x4': 'x' }
    const raw = JSON.stringify({ version: 6, profiles: [{ id: 'a', ...details, modules: {}, facts }] })
    expect(readSaved(raw).kind).toBe('damaged')
    expect(dataOf(raw).profiles[0].facts).toEqual({ '2x3': 2 })
  })
})

describe('setSubtraction', () => {
  it('recuerda el método del perfil', () => {
    const data = setSubtraction(saveProfile(EMPTY, 'a', details), 'a', 'borrow')
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
    expect(data.profiles[0].subtraction).toBe('borrow')
  })
})

describe('setSound', () => {
  it('cambia solo ese perfil', () => {
    const data = setSound(saveProfile(saveProfile(EMPTY, 'a', details), 'b', details), 'a', false)
    expect(data.profiles.map((p) => p.sound)).toEqual([false, true])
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

describe('logros', () => {
  const empty = saveProfile(EMPTY, 'a', details)
  const solved = recordAccount(empty, 'a', 'sum', { level: 3, seed: 1, results: [true] }, true)
  const unlock = (data: typeof EMPTY, date = '2026-12-03') => unlockAchievements(data, 'a', date)

  it('no cambia nada si no hay nada nuevo', () => {
    expect(unlock(empty)).toBe(empty)
    const data = unlock(solved)
    expect(unlock(data, '2026-12-09')).toBe(data)
  })

  it('anota el logro por celebrar y recuerda que ya se vio', () => {
    let data = unlock(solved)
    expect(unseenAchievements(data.profiles[0]).map((a) => a.id)).toEqual(['sum-1'])
    data = markSeen(data, 'a', ['sum-1'])
    expect(unseenAchievements(data.profiles[0])).toEqual([])
    expect(data.profiles[0].achievements['sum-1']).toEqual({ unlockedAt: '2026-12-03', seen: true })
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
  })

  it('solo deja ponerse recompensas conseguidas, y se pueden quitar', () => {
    const data = unlock(solved)
    expect(wearReward(data, 'a', 'head-crown').profiles[0].look.head).toBeNull()
    const worn = wearReward(data, 'a', 'background-meadow')
    expect(worn.profiles[0].look.background).toBe('background-meadow')
    expect(readSaved(JSON.stringify(worn))).toEqual({ kind: 'ok', data: worn })
    expect(wearReward(worn, 'a', 'background-meadow').profiles[0].look.background).toBeNull()
  })

  it('descarta una pieza puesta en un sitio que no es el suyo', () => {
    const raw = JSON.stringify({
      version: 7,
      profiles: [{ id: 'a', ...details, modules: {}, look: { head: 'color-gold', color: 'color-gold' } }],
    })
    expect(readSaved(raw).kind).toBe('damaged')
    expect(dataOf(raw).profiles[0].look).toMatchObject({ head: null, color: 'color-gold' })
  })
})

describe('gestión de perfiles', () => {
  let data = saveProfile(saveProfile(EMPTY, 'a', details), 'b', { ...details, name: 'Leo' })
  data = setSound(completeModule(data, 'a', 'c3-numeros', '2026-12-03'), 'a', false)
  data = unlockAchievements(recordFact(data, 'a', 2, 2, true), 'a', '2026-12-03')

  it('reiniciar borra lo practicado y conserva el perfil y sus preferencias', () => {
    const [ana] = resetProgress(data, 'a').profiles
    expect(ana).toMatchObject({ ...details, sound: false, modules: {}, facts: {}, achievements: {} })
    expect(resetProgress(data, 'a').profiles[1]).toBe(data.profiles[1])
  })

  it('borrar quita solo ese perfil', () => {
    expect(deleteProfile(data, 'a').profiles.map((p) => p.id)).toEqual(['b'])
  })

  it('recuerda el ajuste de movimiento del dispositivo', () => {
    const calm = setCalm(data, true)
    expect(calm.settings.calm).toBe(true)
    expect(readSaved(JSON.stringify(calm))).toEqual({ kind: 'ok', data: calm })
  })
})

describe('temas', () => {
  const empty = saveProfile(EMPTY, 'a', details)
  const legend = unlockAchievements(
    { ...empty, profiles: [{ ...empty.profiles[0], arithmetic: { sum: { attempted: 500, correct: 500 } } }] },
    'a',
    '2026-12-03',
  )

  it('empieza en invierno y se puede cambiar de estación', () => {
    expect(empty.profiles[0].theme).toBe('winter')
    const data = setTheme(empty, 'a', 'autumn')
    expect(readSaved(JSON.stringify(data))).toEqual({ kind: 'ok', data })
    expect(data.profiles[0].theme).toBe('autumn')
  })

  it('un tema secreto pide su logro', () => {
    expect(setTheme(empty, 'a', 'treasure').profiles[0].theme).toBe('winter')
    expect(setTheme(legend, 'a', 'treasure').profiles[0].theme).toBe('treasure')
  })

  it('estrenar un logro secreto pone la recompensa y el tema, y lo da por visto', () => {
    const [ana] = adoptAchievement(legend, 'a', 'sum-500').profiles
    expect(ana).toMatchObject({ theme: 'treasure', look: { color: 'color-gold' } })
    expect(ana.achievements['sum-500'].seen).toBe(true)
  })

  it('estrenar un logro sin ganar no regala nada', () => {
    const [ana] = adoptAchievement(empty, 'a', 'sum-500').profiles
    expect(ana).toMatchObject({ theme: 'winter', look: { color: null } })
  })

  it('al reiniciar se pierde el tema secreto, no la estación', () => {
    expect(resetProgress(setTheme(legend, 'a', 'treasure'), 'a').profiles[0].theme).toBe('winter')
    expect(resetProgress(setTheme(legend, 'a', 'spring'), 'a').profiles[0].theme).toBe('spring')
  })
})
