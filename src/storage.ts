// Remembers the user's choices in the browser (localStorage), so the selected
// area and language are still there next time (F1, F4).
//
// The storage is passed in as a parameter, so tests can use a fake one.

export const STORAGE_KEYS = {
  area: 'gomi-day:area',
  lang: 'gomi-day:lang',
} as const

/**
 * Read a saved value. Returns `fallback` if nothing is saved, the saved value is
 * no longer allowed (e.g. an area was removed), or storage is blocked.
 */
export function loadChoice<T extends string>(
  storage: Pick<Storage, 'getItem'>,
  key: string,
  allowed: readonly T[],
  fallback: T,
): T {
  try {
    const saved = storage.getItem(key)
    return allowed.find((value) => value === saved) ?? fallback
  } catch {
    return fallback // e.g. storage disabled in private browsing
  }
}

/** Save a value. Failing to save is not an error: the app still works. */
export function saveChoice(storage: Pick<Storage, 'setItem'>, key: string, value: string): void {
  try {
    storage.setItem(key, value)
  } catch {
    // Ignore: the choice just won't be remembered.
  }
}
