import { describe, expect, it } from 'vitest'
import {
  BEFORE_SEND_GLOBAL,
  BEFORE_SEND_SOURCE,
  computeAccuracy,
  createDedup,
  stripRoomCode,
} from '../../app/utils/analytics'

function loadBeforeSend() {
  const win: Record<string, unknown> = {}
  new Function('window', BEFORE_SEND_SOURCE)(win)
  return win[BEFORE_SEND_GLOBAL] as (type: string, payload: any) => any
}

describe('before-send hook (inline source)', () => {
  const beforeSend = loadBeforeSend()

  it('rewrites the room code in url', () => {
    const out = beforeSend('event', { url: '/join?code=33E38D' })
    expect(out.url).toBe('/join?code=*')
  })

  it('keeps UTMs and other params, in any position', () => {
    expect(beforeSend('event', { url: '/join?utm_source=chatgpt.com&code=ABC123&x=1' }).url)
      .toBe('/join?utm_source=chatgpt.com&code=*&x=1')
    expect(beforeSend('event', { url: '/join?code=ABC123#top' }).url).toBe('/join?code=*#top')
  })

  it('rewrites the referrer', () => {
    const out = beforeSend('pageview', { url: '/', referrer: 'https://wordus.xyz/join?code=96AC7C' })
    expect(out.referrer).toBe('https://wordus.xyz/join?code=*')
  })

  it('leaves payloads without code or url untouched', () => {
    expect(beforeSend('event', { url: '/game' }).url).toBe('/game')
    expect(beforeSend('identify', { data: { lang: 'fr' } })).toEqual({ data: { lang: 'fr' } })
    expect(beforeSend('event', undefined)).toBeUndefined()
  })

  it('matches stripRoomCode', () => {
    const url = '/join?code=ABCDEF&utm_medium=social'
    expect(beforeSend('event', { url }).url).toBe(stripRoomCode(url))
  })
})

describe('createDedup', () => {
  it('skips an identical key within the window and resends after it', () => {
    let now = 1000
    const should = createDedup(60_000, () => now)
    expect(should('a')).toBe(true)
    now += 59_999
    expect(should('a')).toBe(false)
    expect(should('b')).toBe(true)
    now += 2
    expect(should('a')).toBe(true)
  })
})

describe('computeAccuracy', () => {
  it('is 0..1 and 0 when nothing happened', () => {
    expect(computeAccuracy(0, 0)).toBe(0)
    expect(computeAccuracy(3, 1)).toBe(0.75)
    expect(computeAccuracy(5, 0)).toBe(1)
    expect(computeAccuracy(1, 2)).toBe(0.33)
  })
})
