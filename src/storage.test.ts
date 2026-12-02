import { describe, expect, it } from 'vitest'
import { loadChoice, saveChoice } from './storage'

/** A tiny in-memory stand-in for localStorage. */
function fakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  }
}

/** A storage that always throws, like a browser that blocks localStorage. */
const brokenStorage = {
  getItem: (): string | null => {
    throw new Error('blocked')
  },
  setItem: (): void => {
    throw new Error('blocked')
  },
}

const LANGS = ['ja', 'en', 'mn'] as const

describe('loadChoice', () => {
  it('returns the saved value', () => {
    expect(loadChoice(fakeStorage({ lang: 'mn' }), 'lang', LANGS, 'ja')).toBe('mn')
  })

  it('returns the fallback when nothing is saved', () => {
    expect(loadChoice(fakeStorage(), 'lang', LANGS, 'ja')).toBe('ja')
  })

  it('returns the fallback when the saved value is not allowed', () => {
    expect(loadChoice(fakeStorage({ lang: 'fr' }), 'lang', LANGS, 'ja')).toBe('ja')
  })

  it('returns the fallback when storage throws', () => {
    expect(loadChoice(brokenStorage, 'lang', LANGS, 'ja')).toBe('ja')
  })
})

describe('saveChoice', () => {
  it('saves a value that loadChoice can read back', () => {
    const storage = fakeStorage()
    saveChoice(storage, 'lang', 'en')
    expect(loadChoice(storage, 'lang', LANGS, 'ja')).toBe('en')
  })

  it('does not throw when storage throws', () => {
    expect(() => saveChoice(brokenStorage, 'lang', 'en')).not.toThrow()
  })
})
