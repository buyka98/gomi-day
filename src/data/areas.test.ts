import { describe, expect, it } from 'vitest'
import { areas } from './areas'

describe('areas data', () => {
  it('has unique ids', () => {
    const ids = areas.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('uses valid weekdays (0-6) and weeks of month (1-5)', () => {
    for (const area of areas) {
      for (const rule of area.rules) {
        expect(rule.weekdays.length).toBeGreaterThan(0)
        for (const d of rule.weekdays) expect(d).toBeGreaterThanOrEqual(0)
        for (const d of rule.weekdays) expect(d).toBeLessThanOrEqual(6)
        for (const w of rule.weeksOfMonth ?? []) expect([1, 2, 3, 4, 5]).toContain(w)
      }
    }
  })

  it('has a name in ja, en and mn', () => {
    for (const area of areas) {
      expect(area.name.ja).not.toBe('')
      expect(area.name.en).not.toBe('')
      expect(area.name.mn).not.toBe('')
    }
  })
})
