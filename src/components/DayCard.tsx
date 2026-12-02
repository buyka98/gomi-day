import { messages, type Lang } from '../i18n'
import { getGarbageFor } from '../logic/schedule'
import type { Area, GarbageType } from '../types'
import './DayCard.css'

/** F3: an icon per garbage type. The color comes from DayCard.css (.garbage--<type>). */
const ICONS: Record<GarbageType, string> = {
  burnable: '🔥',
  plastic: '🧴',
  resource: '♻️',
  nonBurnable: '🔩',
}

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
              <span aria-hidden="true">{ICONS[type]}</span> {t.garbage[type]}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
