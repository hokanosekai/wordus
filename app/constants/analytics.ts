export const AnalyticsEvent = {
  ROOM_CREATED: 'room-created',
  ROOM_JOINED: 'room-joined',
  GAME_STARTED: 'game-started',
  GAME_ENDED: 'game-ended',
  INVITE_COPIED: 'invite-copied',
  SESSION_RESTORED: 'session-restored',
  SOCKET_ERROR: 'socket-error',
} as const

export type AnalyticsEventName = (typeof AnalyticsEvent)[keyof typeof AnalyticsEvent]

export const KNOWN_SOCKET_ERRORS: Record<string, string> = {
  'User not found': 'user-not-found',
  'Room not found or full': 'room-not-found-or-full',
  'Room not found': 'room-not-found',
  'Invalid input': 'invalid-input',
  'not found in room': 'not-found-in-room',
  'Failed to rejoin room': 'rejoin-failed',
}

/** Expected business errors, tracked as `socket-error` events. */
export const BUSINESS_SOCKET_ERRORS = [
  'user-not-found',
  'room-not-found-or-full',
  'room-not-found',
  'not-found-in-room',
] as const

/** Unexpected errors, reported through captureException. */
export const EXCEPTION_SOCKET_ERRORS = ['unknown', 'rejoin-failed'] as const

/** Identical socket errors are reported at most once per window. */
export const SOCKET_ERROR_DEDUP_MS = 60_000
