import type { Area } from '../types'

// Every entry carries a TODO(verify) until its schedule is checked against
// Katsushika City's official information (葛飾区公式).
//
// Weekday: 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
export const areas: Area[] = [
  // TODO(verify): Schedule copied from docs/base-requirements.md. That data came from
  // an unofficial site and has NOT been checked against the official calendar.
  {
    id: 'kanamachi-4-5',
    name: {
      ja: '金町4・5丁目',
      en: 'Kanamachi 4-chome & 5-chome',
      // TODO(verify): Mongolian wording not checked by a native speaker.
      mn: 'Канамачи 4, 5-р чомэ',
    },
    rules: [
      { type: 'resource', weekdays: [1] }, // 月: 資源ごみ
      { type: 'burnable', weekdays: [2, 5] }, // 火・金: 可燃ごみ
      { type: 'plastic', weekdays: [4] }, // 木: プラスチック製容器包装
      { type: 'nonBurnable', weekdays: [6], weeksOfMonth: [1, 3] }, // 第1・第3土: 不燃ごみ
    ],
  },
]
