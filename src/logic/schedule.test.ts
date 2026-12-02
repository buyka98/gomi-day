import { describe, expect, it } from 'vitest'
import { areas } from '../data/areas'
import { addDays, getGarbageFor, weekOfMonth } from './schedule'

// Month is 0-based in JavaScript: 11 = December, 0 = January.
const kanamachi = areas.find((a) => a.id === 'kanamachi-4-5')!

describe('weekOfMonth', () => {
  it.each([
    [1, 1],
    [7, 1],
    [8, 2],
    [14, 2],
    [15, 3],
    [29, 5],
    [31, 5],
  ])('day %i → week %i', (day, week) => {
    expect(weekOfMonth(new Date(2026, 11, day))).toBe(week)
  })
})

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

// December 2026 starts on a Tuesday.
describe('getGarbageFor kanamachi-4-5', () => {
  it.each([
    ['Mon Dec 7', new Date(2026, 11, 7), ['resource']],
    ['Tue Dec 1', new Date(2026, 11, 1), ['burnable']],
    ['Wed Dec 2', new Date(2026, 11, 2), []],
    ['Thu Dec 3', new Date(2026, 11, 3), ['plastic']],
    ['Fri Dec 4', new Date(2026, 11, 4), ['burnable']],
    ['Sun Dec 6', new Date(2026, 11, 6), []],
    ['1st Sat Dec 5', new Date(2026, 11, 5), ['nonBurnable']],
    ['2nd Sat Dec 12', new Date(2026, 11, 12), []],
    ['3rd Sat Dec 19', new Date(2026, 11, 19), ['nonBurnable']],
    ['4th Sat Dec 26', new Date(2026, 11, 26), []],
    ['5th Sat Jan 30 2027', new Date(2027, 0, 30), []],
  ])('%s', (_label, date, expected) => {
    expect(getGarbageFor(kanamachi, date)).toEqual(expected)
  })
})
