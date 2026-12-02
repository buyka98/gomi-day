import type { GarbageType, Tab } from './types'

export const LANGS = ['ja', 'en', 'mn'] as const

export type Lang = (typeof LANGS)[number]

/** Every language must provide every one of these keys (TypeScript checks it). */
type Messages = {
  /** Shown on the language buttons, in its own language. */
  languageName: string
  /** For Date#toLocaleDateString. */
  dateLocale: string
  area: string
  today: string
  tomorrow: string
  none: string
  unofficial: string
  garbage: Record<GarbageType, string>
  /** Labels on the nav tabs. Keep them short: all 3 must fit on one line on a phone. */
  tabs: Record<Tab, string>
  /** Shown on tabs whose screen is not built yet (F6, F8). */
  comingSoon: string
  /** Calendar buttons (F8), read by screen readers. */
  prevMonth: string
  nextMonth: string
}

export const messages: Record<Lang, Messages> = {
  ja: {
    languageName: '日本語',
    dateLocale: 'ja-JP',
    area: '地域',
    today: '今日',
    tomorrow: '明日',
    none: 'なし',
    unofficial: '非公式です。必ず葛飾区の公式の収集カレンダーも確認してください。',
    garbage: {
      burnable: '可燃ごみ',
      plastic: 'プラスチック製容器包装',
      resource: '資源ごみ',
      nonBurnable: '不燃ごみ',
    },
    tabs: {
      home: '今日・明日',
      calendar: 'カレンダー',
      search: '分別検索',
    },
    comingSoon: '準備中です。',
    prevMonth: '前の月',
    nextMonth: '次の月',
  },
  en: {
    languageName: 'English',
    dateLocale: 'en-US',
    area: 'Area',
    today: 'Today',
    tomorrow: 'Tomorrow',
    none: 'None',
    unofficial: 'Unofficial. Always check the official Katsushika City collection calendar.',
    garbage: {
      burnable: 'Burnable',
      plastic: 'Plastic containers & packaging',
      resource: 'Recyclables',
      nonBurnable: 'Non-burnable',
    },
    tabs: {
      home: 'Today',
      calendar: 'Calendar',
      search: 'Search',
    },
    comingSoon: 'Coming soon.',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
  },
  // TODO(verify): Mongolian wording not checked by a native speaker
  // (requirements: "モンゴル語のごみの名前は自分で確認する").
  mn: {
    languageName: 'Монгол',
    dateLocale: 'mn-MN',
    area: 'Бүс',
    today: 'Өнөөдөр',
    tomorrow: 'Маргааш',
    none: 'Байхгүй',
    unofficial:
      'Албан бус мэдээлэл. Кацушика дүүргийн албан ёсны хог хаягдлын хуанлийг заавал шалгана уу.',
    garbage: {
      burnable: 'Шатдаг хог',
      plastic: 'Хуванцар сав, баглаа боодол',
      resource: 'Дахин боловсруулах хог',
      nonBurnable: 'Шатдаггүй хог',
    },
    tabs: {
      home: 'Өнөөдөр',
      calendar: 'Хуанли',
      search: 'Хайх',
    },
    comingSoon: 'Удахгүй.',
    prevMonth: 'Өмнөх сар',
    nextMonth: 'Дараагийн сар',
  },
}
