import { describe, expect, it } from 'vitest'
import { LANGS, messages } from './i18n'
import { GARBAGE_TYPES } from './types'

describe('messages', () => {
  describe.each(LANGS)('%s', (lang) => {
    const t = messages[lang]

    it('has no empty text', () => {
      const { garbage, ...rest } = t
      for (const text of [...Object.values(rest), ...Object.values(garbage)]) {
        expect(text.trim()).not.toBe('')
      }
    })

    it('names every garbage type', () => {
      expect(Object.keys(t.garbage).sort()).toEqual([...GARBAGE_TYPES].sort())
    })
  })
})
