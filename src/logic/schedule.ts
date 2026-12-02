import type { Area, GarbageType, Rule } from '../types'

/** Which occurrence of its weekday this date is: day 1–7 → 1, 8–14 → 2, ... */
export function weekOfMonth(date: Date): number {
  return Math.ceil(date.getDate() / 7)
}

/** Does this rule apply on this date? */
function matches(rule: Rule, date: Date): boolean {
  if (!rule.weekdays.includes(date.getDay())) return false
  if (rule.weeksOfMonth === undefined) return true // every week
  return rule.weeksOfMonth.includes(weekOfMonth(date))
}

/** The garbage types collected in this area on this date. Empty = nothing. */
export function getGarbageFor(area: Area, date: Date): GarbageType[] {
  return area.rules.filter((rule) => matches(rule, date)).map((rule) => rule.type)
}
