// Types from docs/base-requirements.md, section "データと制約・前提".

/** 可燃 / プラスチック製容器包装 / 資源 / 不燃 */
export const GARBAGE_TYPES = ['burnable', 'plastic', 'resource', 'nonBurnable'] as const

export type GarbageType = (typeof GARBAGE_TYPES)[number]

export type Rule = {
  type: GarbageType
  /** 0 = Sunday (日) ... 6 = Saturday (土), same as Date#getDay(). */
  weekdays: number[]
  /**
   * Optional. Collect only on the Nth occurrence of the weekday in the month.
   * Example: weekdays [6] + weeksOfMonth [1, 3] = 1st and 3rd Saturday (第1・第3土曜).
   * "Nth occurrence" means day 1–7 is the 1st, day 8–14 is the 2nd, and so on.
   * It is not the row of the calendar grid.
   * Omitted = every week.
   */
  weeksOfMonth?: number[]
}

export type Area = {
  id: string
  name: { ja: string; en: string; mn: string }
  rules: Rule[]
}

/** The 3 nav tabs: 今日・明日 / カレンダー / 分別検索 (docs/base-requirements.md, 画面構成). */
export const TABS = ['home', 'calendar', 'search'] as const

export type Tab = (typeof TABS)[number]
