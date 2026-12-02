import { describe, expect, it } from 'vitest'
import { addDays, isSameDay } from './date'

// Month is 0-based in JavaScript: 11 = December, 0 = January.
describe('addDays', () => {
  it('moves to the next day', () => {
    expect(addDays(new Date(2026, 11, 5), 1)).toEqual(new Date(2026, 11, 6))
  })

  it('crosses the end of the month', () => {
    expect(addDays(new Date(2026, 10, 30), 1)).toEqual(new Date(2026, 11, 1))
  })

  it('crosses the end of the year', () => {
    expect(addDays(new Date(2026, 11, 31), 1)).toEqual(new Date(2027, 0, 1))
  })
})

describe('isSameDay', () => {
  it('is true for the same day at different times', () => {
    expect(isSameDay(new Date(2026, 11, 5, 8, 0), new Date(2026, 11, 5, 23, 59))).toBe(true)
  })

  it('is false for the next day', () => {
    expect(isSameDay(new Date(2026, 11, 5), new Date(2026, 11, 6))).toBe(false)
  })

  it('is false for the same day in another month', () => {
    expect(isSameDay(new Date(2026, 10, 5), new Date(2026, 11, 5))).toBe(false)
  })

  it('is false for the same day in another year', () => {
    expect(isSameDay(new Date(2025, 11, 5), new Date(2026, 11, 5))).toBe(false)
  })
})
