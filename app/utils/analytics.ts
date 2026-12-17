// Pure analytics helpers (no Nuxt/Vue deps, unit-testable).

/**
 * Source of the Umami `data-before-send` hook, injected inline in <head> by
 * app/plugins/umami.ts (it must exist before the tracker runs). It rewrites the
 * room code of invite links (`?code=ABC123`) to `code=*` in the tracked url and
 * referrer, keeping every other query param (UTMs) intact.
 */
export const BEFORE_SEND_GLOBAL = 'wordusBeforeSend'

export const BEFORE_SEND_SOURCE = `window.${BEFORE_SEND_GLOBAL}=function(t,p){`
  + `var r=/([?&]code=)[^&#]*/i;`
  + `if(p&&typeof p.url==='string'){p.url=p.url.replace(r,'$1*');}`
  + `if(p&&typeof p.referrer==='string'){p.referrer=p.referrer.replace(r,'$1*');}`
  + `return p;};`

/** Same rewrite as the inline hook, for tests and server-side use. */
export function stripRoomCode(value: string): string {
  return value.replace(/([?&]code=)[^&#]*/i, '$1*')
}

/**
 * Skip an identical key seen within `windowMs`. Returns true when the key
 * should be sent (first time, or the window elapsed).
 */
export function createDedup(windowMs: number, now: () => number = Date.now) {
  const seen = new Map<string, number>()
  return (key: string): boolean => {
    const t = now()
    const last = seen.get(key)
    if (last !== undefined && t - last < windowMs) return false
    seen.set(key, t)
    return true
  }
}

/** Accuracy in 0..1 (2 decimals): correct words over correct words + misses. */
export function computeAccuracy(wordsTyped: number, misses: number): number {
  const total = wordsTyped + misses
  return total === 0 ? 0 : Math.round((wordsTyped / total) * 100) / 100
}
