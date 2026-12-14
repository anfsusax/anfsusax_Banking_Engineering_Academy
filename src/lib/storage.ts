const PREFIX = 'anf-susax'
const VERSION = 'v1'

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(`${PREFIX}:${key}:${VERSION}`)
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`${PREFIX}:${key}:${VERSION}`, JSON.stringify(value))
  } catch {
    // The interface remains usable when storage is unavailable.
  }
}
