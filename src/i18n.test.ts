import { describe, expect, it } from 'vitest'
import { LANGS, messages } from './i18n'
import { GARBAGE_TYPES, TABS } from './types'

describe('messages', () => {
  describe.each(LANGS)('%s', (lang) => {
    const t = messages[lang]

    it('has no empty text', () => {
      const { garbage, tabs, ...rest } = t
      const texts = [...Object.values(rest), ...Object.values(garbage), ...Object.values(tabs)]
      for (const text of texts) {
        expect(text.trim()).not.toBe('')
      }
    })

    it('names every garbage type', () => {
      expect(Object.keys(t.garbage).sort()).toEqual([...GARBAGE_TYPES].sort())
    })

    it('names every tab', () => {
      expect(Object.keys(t.tabs).sort()).toEqual([...TABS].sort())
    })
  })
})
