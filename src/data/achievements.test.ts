import { describe, expect, it } from 'vitest'
import { achievementProgress, ACHIEVEMENTS, isEarned, type Practice } from './achievements'
import { LESSON_IDS, MODULES } from './curriculum'
import { DEFAULT_LOOK, isEquipped, REWARDS, toggleLook } from './rewards'
import { FACT_KEYS, FACTORS, factKey, MASTERY } from './times-table'

const nothing: Practice = { modules: {}, arithmetic: {}, facts: {} }
const done = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, { completed: true, completedAt: null }]))
const earned = (practice: Practice) => ACHIEVEMENTS.filter((a) => isEarned(practice, a)).map((a) => a.id)
const find = (id: string) => ACHIEVEMENTS.find((a) => a.id === id)!

describe('catálogo', () => {
  it('cada logro tiene id propio y entrega una recompensa distinta, sin sobrar ninguna', () => {
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(ACHIEVEMENTS.length)
    expect(ACHIEVEMENTS.map((a) => a.reward).sort()).toEqual(REWARDS.map((r) => r.id).sort())
  })

  it('solo los de 500 son secretos', () => {
    expect(ACHIEVEMENTS.filter((a) => a.secret).map((a) => a.id)).toEqual([
      'sum-500',
      'subtraction-500',
      'multiplication-500',
      'division-500',
    ])
  })

  it('los dibujos tienen filas del mismo ancho y colores definidos', () => {
    for (const reward of REWARDS) {
      if (!('art' in reward)) continue
      const { rows, palette } = reward.art
      expect(new Set(rows.map((r) => r.length)).size, reward.id).toBe(1)
      for (const key of rows.join('').replaceAll('.', '')) expect(palette, reward.id).toHaveProperty(key)
    }
  })
})

describe('logros de módulos', () => {
  const third = MODULES[3].map((m) => m.id)

  it('no hay ninguno sin haber practicado', () => {
    expect(earned(nothing)).toEqual([])
  })

  it('se ganan con 1, 5 y todos los de un curso', () => {
    expect(earned({ ...nothing, modules: done(third.slice(0, 1)) })).toEqual(['modules-1'])
    expect(earned({ ...nothing, modules: done(third.slice(0, 5)) })).toEqual(['modules-1', 'modules-5'])
    expect(earned({ ...nothing, modules: done(third) })).toEqual(['modules-1', 'modules-5', 'modules-course'])
  })

  it('no cuentan los módulos de ejemplo', () => {
    expect(earned({ ...nothing, modules: done(MODULES[1].map((m) => m.id)) })).toEqual([])
  })

  it('dice cuánto falta para el curso', () => {
    const practice = { ...nothing, modules: done(third.slice(0, 3)) }
    expect(achievementProgress(practice, find('modules-course'))).toEqual({ current: 3, goal: LESSON_IDS.size })
  })
})

describe('logros de la tabla', () => {
  const mastered = (keys: string[]) => Object.fromEntries(keys.map((k) => [k, MASTERY]))

  it('cuenta tablas dominadas enteras', () => {
    const one = mastered(FACTORS.map((n) => factKey(7, n)))
    expect(earned({ ...nothing, facts: one })).toEqual(['tables-1'])
    expect(earned({ ...nothing, facts: mastered(FACT_KEYS) })).toEqual(['tables-1', 'tables-5', 'tables-all'])
  })

  it('una tabla con un resultado a medias no cuenta', () => {
    const facts = { ...mastered(FACTORS.map((n) => factKey(7, n))), [factKey(7, 7)]: 1 }
    expect(earned({ ...nothing, facts })).toEqual([])
  })
})

describe('logros de cuentas', () => {
  it('cuentan los aciertos de su operación', () => {
    const arithmetic = { division: { attempted: 30, correct: 10 } }
    expect(earned({ ...nothing, arithmetic })).toEqual(['division-1', 'division-5', 'division-10'])
  })

  it('el progreso no pasa de la meta', () => {
    const arithmetic = { sum: { attempted: 600, correct: 600 } }
    expect(achievementProgress({ ...nothing, arithmetic }, find('sum-5'))).toEqual({ current: 5, goal: 5 })
    expect(earned({ ...nothing, arithmetic })).toContain('sum-500')
  })
})

describe('toggleLook', () => {
  const [crown, cap] = ['head-crown', 'head-cap'].map((id) => REWARDS.find((r) => r.id === id)!)

  it('cambia la pieza del mismo sitio y la quita al repetir', () => {
    const look = toggleLook(toggleLook(DEFAULT_LOOK, crown), cap)
    expect(look.head).toBe('head-cap')
    expect(isEquipped(look, crown)).toBe(false)
    expect(toggleLook(look, cap)).toEqual(DEFAULT_LOOK)
  })
})
