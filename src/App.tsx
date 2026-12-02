import { useState } from 'react'
import './App.css'
import { Calendar } from './components/Calendar'
import { Home } from './components/Home'
import { TabNav } from './components/TabNav'
import { areas } from './data/areas'
import { LANGS, messages, type Lang } from './i18n'
import { STORAGE_KEYS, loadChoice, saveChoice } from './storage'
import type { Tab } from './types'

const AREA_IDS = areas.map((a) => a.id)

export default function App() {
  // F1, F4: start from the saved choice, or the default if nothing is saved.
  const [lang, setLang] = useState<Lang>(() =>
    loadChoice(localStorage, STORAGE_KEYS.lang, LANGS, 'ja'),
  )
  const [areaId, setAreaId] = useState(() =>
    loadChoice(localStorage, STORAGE_KEYS.area, AREA_IDS, AREA_IDS[0]),
  )
  // Not saved: the app always opens on 今日・明日 (docs/home-requirements.md).
  const [tab, setTab] = useState<Tab>('home')

  function changeLang(next: Lang) {
    setLang(next)
    saveChoice(localStorage, STORAGE_KEYS.lang, next)
  }

  function changeArea(next: string) {
    setAreaId(next)
    saveChoice(localStorage, STORAGE_KEYS.area, next)
  }

  const t = messages[lang]
  const area = areas.find((a) => a.id === areaId) ?? areas[0]

  return (
    <div lang={lang}>
      <TabNav current={tab} lang={lang} onChange={setTab} />
      <main className="app">
        <header className="header">
          <h1>Gomi Day</h1>
          {/* F4: language switch */}
          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                className="lang"
                aria-pressed={l === lang}
                onClick={() => changeLang(l)}
              >
                {messages[l].languageName}
              </button>
            ))}
          </div>
        </header>

        {tab === 'home' ? (
          // F1, F2: area select and today/tomorrow
          <Home area={area} lang={lang} onAreaChange={changeArea} />
        ) : tab === 'calendar' ? (
          // F8: this month's calendar for the chosen area
          <Calendar area={area} lang={lang} />
        ) : (
          // F6 (search) is not built yet.
          <section className="coming-soon">
            <h2>{t.tabs[tab]}</h2>
            <p>{t.comingSoon}</p>
          </section>
        )}

        <p className="unofficial">{t.unofficial}</p>
      </main>
    </div>
  )
}
