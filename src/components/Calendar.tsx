import { useState } from 'react'
import { messages, type Lang } from '../i18n'
import { getGarbageFor } from '../logic/schedule'
import type { Area } from '../types'
import { GarbageIcon } from './GarbageIcon'
import './Calendar.css'

type CalendarProps = {
  area: Area
  lang: Lang
}

/** True if both dates are the same day. */
function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

/** F8: one month of garbage days for an area. */
export function Calendar({ area, lang }: CalendarProps) {
  const t = messages[lang]
  const today = new Date()

  // The month on screen, kept as its 1st day. Starts at this month.
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const year = month.getFullYear()
  const monthIndex = month.getMonth() // 0 = January

  function moveMonth(step: number) {
    setMonth(new Date(year, monthIndex + step, 1))
  }

  // Heading, e.g. "2026年12月" / "December 2026".
  const title = month.toLocaleDateString(t.dateLocale, { year: 'numeric', month: 'long' })

  // Weekday names Mon..Sun. 2024-01-01 was a Monday, so use Jan 1..7 of 2024.
  const weekdayNames = [1, 2, 3, 4, 5, 6, 7].map((day) =>
    new Date(2024, 0, day).toLocaleDateString(t.dateLocale, { weekday: 'short' }),
  )

  // Empty cells before the 1st, so the 1st sits under its weekday.
  // getDay(): 0 = Sunday. The week starts on Monday, so Monday → 0 blanks, Sunday → 6.
  const blanks = (month.getDay() + 6) % 7

  // Day 0 of the next month = the last day of this month.
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < blanks; i++) {
    cells.push(<div key={`blank-${i}`} className="cal-cell" />)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, monthIndex, day)
    const types = getGarbageFor(area, date)
    const isToday = isSameDay(date, today)

    cells.push(
      <div key={day} className={isToday ? 'cal-cell cal-today' : 'cal-cell'}>
        <span className="cal-day">{day}</span>
        {/* One icon per garbage type. No garbage = no icons. */}
        <span className="cal-icons">
          {types.map((type) => (
            <span key={type} role="img" title={t.garbage[type]} aria-label={t.garbage[type]}>
              <GarbageIcon type={type} />
            </span>
          ))}
        </span>
      </div>,
    )
  }

  return (
    <section className="cal">
      <div className="cal-header">
        <button type="button" aria-label={t.prevMonth} onClick={() => moveMonth(-1)}>
          ‹
        </button>
        <h2>{title}</h2>
        <button type="button" aria-label={t.nextMonth} onClick={() => moveMonth(1)}>
          ›
        </button>
      </div>

      <div className="cal-grid">
        {weekdayNames.map((name) => (
          <div key={name} className="cal-weekday">
            {name}
          </div>
        ))}
        {cells}
      </div>
    </section>
  )
}
