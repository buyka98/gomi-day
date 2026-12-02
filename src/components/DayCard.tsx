import { messages, type Lang } from '../i18n'
import { getGarbageFor } from '../logic/schedule'
import type { Area } from '../types'
import { GarbageIcon } from './GarbageIcon'
import './DayCard.css'

type DayCardProps = {
  /** "Today" or "Tomorrow", already translated. */
  label: string
  date: Date
  area: Area
  lang: Lang
}

/** F2: one day's garbage for an area, or "None". */
export function DayCard({ label, date, area, lang }: DayCardProps) {
  const t = messages[lang]
  const types = getGarbageFor(area, date)
  const dateText = date.toLocaleDateString(t.dateLocale, {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  })

  return (
    <section className="day">
      <h2>
        {label} <span className="date">{dateText}</span>
      </h2>
      {types.length === 0 ? (
        <p className="none">{t.none}</p>
      ) : (
        <ul className="garbage-list">
          {types.map((type) => (
            <li key={type} className={`garbage garbage--${type}`}>
              <span aria-hidden="true">
                <GarbageIcon type={type} />
              </span>{' '}
              {t.garbage[type]}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
