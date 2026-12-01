import { describe, expect, it } from 'vitest'
import { GARBAGE_TYPES } from '../types'
import { areas } from './areas'

describe('areas data', () => {
  it('has at least one area', () => {
    expect(areas.length).toBeGreaterThan(0)
  })

  it('has unique ids', () => {
    const ids = areas.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has a name in ja, en and mn', () => {
    for (const area of areas) {
      expect(area.name.ja.trim()).not.toBe('')
      expect(area.name.en.trim()).not.toBe('')
      expect(area.name.mn.trim()).not.toBe('')
    }
  })

  describe.each(areas.map((a) => [a.id, a] as const))('%s', (_id, area) => {
    it('has rules covering every garbage type', () => {
      const covered = new Set(area.rules.map((r) => r.type))
      expect([...covered].sort()).toEqual([...GARBAGE_TYPES].sort())
    })

    it('uses only known garbage types', () => {
      for (const rule of area.rules) expect(GARBAGE_TYPES).toContain(rule.type)
    })

    it('uses integer weekdays 0-6, at least one per rule, no duplicates', () => {
      for (const rule of area.rules) {
        expect(rule.weekdays.length).toBeGreaterThan(0)
        expect(new Set(rule.weekdays).size).toBe(rule.weekdays.length)
        for (const d of rule.weekdays) {
          expect(Number.isInteger(d)).toBe(true)
          expect(d).toBeGreaterThanOrEqual(0)
          expect(d).toBeLessThanOrEqual(6)
        }
      }
    })

    it('uses weeksOfMonth 1-5 when given, non-empty, no duplicates', () => {
      for (const rule of area.rules) {
        if (rule.weeksOfMonth === undefined) continue
        expect(rule.weeksOfMonth.length).toBeGreaterThan(0)
        expect(new Set(rule.weeksOfMonth).size).toBe(rule.weeksOfMonth.length)
        for (const w of rule.weeksOfMonth) expect([1, 2, 3, 4, 5]).toContain(w)
      }
    })
  })
})

// Guards against accidental edits: must match the table in docs/base-requirements.md.
describe('kanamachi-4-5 matches the requirements table', () => {
  const area = areas.find((a) => a.id === 'kanamachi-4-5')!

  it.each([
    ['resource', [1], undefined], // 月: 資源ごみ
    ['burnable', [2, 5], undefined], // 火・金: 可燃ごみ
    ['plastic', [4], undefined], // 木: プラスチック製容器包装
    ['nonBurnable', [6], [1, 3]], // 第1・第3土: 不燃ごみ
  ])('%s', (type, weekdays, weeksOfMonth) => {
    const rules = area.rules.filter((r) => r.type === type)
    expect(rules).toEqual([{ type, weekdays, ...(weeksOfMonth && { weeksOfMonth }) }])
  })
})
