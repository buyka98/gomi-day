import { areas } from '../data/areas'
import { messages, type Lang } from '../i18n'
import { addDays } from '../logic/schedule'
import type { Area } from '../types'
import { DayCard } from './DayCard'
import './Home.css'

type HomeProps = {
  area: Area
  lang: Lang
  /** Called with the new area id. App keeps the choice, because the calendar uses it too. */
  onAreaChange: (areaId: string) => void
}

/** The 今日・明日 tab: area select (F1) and today/tomorrow cards (F2). */
export function Home({ area, lang, onAreaChange }: HomeProps) {
  const t = messages[lang]
  const today = new Date()

  return (
    <>
      {/* F1: area select */}
      <label className="area">
        {t.area}
        <select value={area.id} onChange={(e) => onAreaChange(e.target.value)}>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name[lang]}
            </option>
          ))}
        </select>
      </label>

      {/* F2: today and tomorrow */}
      <DayCard label={t.today} date={today} area={area} lang={lang} />
      <DayCard label={t.tomorrow} date={addDays(today, 1)} area={area} lang={lang} />
    </>
  )
}
