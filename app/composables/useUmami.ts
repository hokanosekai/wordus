// Typed wrapper around the standard Umami tracker (`window.umami`), which is
// injected at runtime by app/plugins/umami.ts. Gives components a clean,
// auto-imported API for custom events while keeping analytics config 100%
// runtime (no build-time coupling). No-op on the server and when the tracker
// isn't loaded (analytics disabled / not yet ready), so calls are always safe.
import type { AnalyticsEventName } from '~/constants/analytics'

export type UmamiEventData = Record<string, string | number | boolean>

export interface UmamiExceptionOptions {
  tags?: Record<string, string>
  fingerprint?: string[]
  release?: string
  environment?: string
}

declare global {
  interface Window {
    umami?: {
      track: {
        (eventName: string, eventData?: UmamiEventData): void;
        (): void;
      };
      identify?: (data: UmamiEventData) => void;
      captureException?: (error: unknown, options?: UmamiExceptionOptions) => void;
    };
  }
}

export function useUmami() {
  return {
    /**
     * Track a custom event (typed numbers and booleans are kept as such).
     * @example track("room-created", { language: "fr", "max-players": 4 })
     */
    track(eventName: AnalyticsEventName, eventData?: UmamiEventData) {
      if (import.meta.client) window.umami?.track(eventName, eventData)
    },
    /**
     * Attach anonymous session properties (no id, stays cookieless).
     * @example identify({ lang: "fr", theme: "dark" })
     */
    identify(data: UmamiEventData) {
      if (import.meta.client) window.umami?.identify?.(data)
    },
    /** Report a handled error (needs data-errors on the tracker). */
    captureException(error: unknown, options?: UmamiExceptionOptions) {
      if (import.meta.client) window.umami?.captureException?.(error, options)
    },
  }
}
