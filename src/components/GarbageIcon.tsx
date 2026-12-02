import { IconBottle, IconFlame, IconFlameOff, IconRecycle } from '@tabler/icons-react'
import type { GarbageType } from '../types'
import './GarbageIcon.css'

/** F3: one icon per garbage type, from Tabler Icons (https://tabler.io/icons). */
const ICONS = {
  burnable: IconFlame,
  plastic: IconBottle,
  resource: IconRecycle,
  nonBurnable: IconFlameOff,
}

/** The icon for one garbage type. Used on the home screen and the calendar. */
export function GarbageIcon({ type }: { type: GarbageType }) {
  const Icon = ICONS[type]
  // The icon takes the text color, and 1.2em = a bit bigger than the text next to it.
  return <Icon className="garbage-icon" size="1.2em" aria-hidden="true" />
}
