import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('useUmami', () => {
  const umami = { track: vi.fn(), identify: vi.fn(), captureException: vi.fn() }

  beforeEach(() => {
    vi.stubGlobal('window', { umami })
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  it('forwards track, identify and captureException', async () => {
    const { useUmami } = await import('../../app/composables/useUmami')
    const u = useUmami()
    u.track('room-created', { 'max-players': 6, host: true })
    u.identify({ lang: 'fr', theme: 'dark' })
    const err = new Error('x')
    u.captureException(err, { fingerprint: ['socket', 'unknown'] })
    expect(umami.track).toHaveBeenCalledWith('room-created', { 'max-players': 6, host: true })
    expect(umami.identify).toHaveBeenCalledWith({ lang: 'fr', theme: 'dark' })
    expect(umami.captureException).toHaveBeenCalledWith(err, { fingerprint: ['socket', 'unknown'] })
  })

  it('is a no-op when the tracker is missing', async () => {
    vi.stubGlobal('window', {})
    const { useUmami } = await import('../../app/composables/useUmami')
    expect(() => useUmami().track('room-created')).not.toThrow()
  })
})
