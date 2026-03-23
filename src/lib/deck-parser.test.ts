import { describe, it, expect } from 'vitest'
import { parseDeckCode, toPlanetariumEmbedUrl, getPortalDeckUrl } from './deck-parser'

const VALID_DECK = '1.7.6N9tI.6N9tI.6N9tI.6Qzmg.6Qzmg.6Qzmg.6V8e.6V8e.6V8e.6V8e.6V8e.6MaS.6MaS.6MaS.6MaS.6MaS.6Qxys.6Qxys.6Qxys.6Qxys.6Uj6.6Uj6.6Uj6.6Uj6.6Uj6.6D5l.6D5l.6D5l.6D5l.6D5l.6MHo.6MHo.6MHo.6MHo.6Z0c.6Z0c.6Z0c.6Z0c.6Z0c.6Z0c'

describe('parseDeckCode', () => {
  it('parses valid deck code', () => {
    const result = parseDeckCode(VALID_DECK)
    expect(result.isValid).toBe(true)
    expect(result.version).toBe(1)
    expect(result.classId).toBe(7)
    expect(result.cardIds.length).toBe(40)
  })

  it('returns invalid for empty string', () => {
    const result = parseDeckCode('')
    expect(result.isValid).toBe(false)
    expect(result.error).toBe('Empty input')
  })

  it('returns invalid for malformed code', () => {
    const result = parseDeckCode('not-a-deck')
    expect(result.isValid).toBe(false)
  })

  it('returns invalid for wrong card count', () => {
    const result = parseDeckCode('1.7.6N9tI.6N9tI.6N9tI')
    expect(result.isValid).toBe(false)
    expect(result.error).toContain('Expected 40 cards')
  })
})

describe('toPlanetariumEmbedUrl', () => {
  it('generates embed URL for valid deck', () => {
    const url = toPlanetariumEmbedUrl(VALID_DECK)
    expect(url).toContain('shadowverse-planetarium.cn')
    expect(url).toContain('code=')
  })

  it('returns empty string for invalid deck', () => {
    const url = toPlanetariumEmbedUrl('invalid')
    expect(url).toBe('')
  })
})

describe('getPortalDeckUrl', () => {
  it('generates portal URL', () => {
    const url = getPortalDeckUrl('1.7.test')
    expect(url).toBe('https://shadowverse-portal.com/deck/1.7.test')
  })
})