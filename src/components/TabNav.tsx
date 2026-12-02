import { messages, type Lang } from '../i18n'
import { TABS, type Tab } from '../types'
import './TabNav.css'

/** Icons decided in docs/base-requirements.md (タブのアイコンと文字). */
const ICONS: Record<Tab, string> = {
  home: '🏠',
  calendar: '📅',
  search: '🔍',
}

type TabNavProps = {
  current: Tab
  lang: Lang
  onChange: (tab: Tab) => void
}

/** The 3 tabs. Bottom of the screen on phones, top on wide screens (see TabNav.css). */
export function TabNav({ current, lang, onChange }: TabNavProps) {
  const t = messages[lang]

  return (
    <nav className="tabnav" aria-label="Menu">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          className="tab"
          aria-current={tab === current ? 'page' : undefined}
          onClick={() => onChange(tab)}
        >
          {/* The icon is decoration; screen readers read only the label. */}
          <span className="tab-icon" aria-hidden="true">
            {ICONS[tab]}
          </span>
          <span className="tab-label">{t.tabs[tab]}</span>
        </button>
      ))}
    </nav>
  )
}
