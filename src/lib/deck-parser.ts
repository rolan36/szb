export interface ParsedDeck {
  version: number
  classId: number
  cardIds: string[]
  isValid: boolean
  error?: string
}

export function parseDeckCode(deckCode: string): ParsedDeck {
  const cleaned = deckCode.trim()
  if (!cleaned) {
    return { version: 0, classId: 0, cardIds: [], isValid: false, error: 'Empty input' }
  }

  const parts = cleaned.split('.')
  if (parts.length < 3) {
    return { version: 0, classId: 0, cardIds: [], isValid: false, error: 'Invalid format: too few parts' }
  }

  const version = parseInt(parts[0], 10)
  if (isNaN(version)) {
    return { version: 0, classId: 0, cardIds: [], isValid: false, error: 'Invalid version' }
  }

  const classId = parseInt(parts[1], 10)
  if (isNaN(classId)) {
    return { version, classId: 0, cardIds: [], isValid: false, error: 'Invalid class ID' }
  }

  const cardIds = parts.slice(2).filter(id => id.length > 0)
  const isValid = cardIds.length === 40 && cardIds.every(id => id.length > 0)

  return { version, classId, cardIds, isValid, error: isValid ? undefined : `Expected 40 cards, got ${cardIds.length}` }
}

export function toPlanetariumEmbedUrl(deckCode: string): string {
  const parsed = parseDeckCode(deckCode)
  if (!parsed.isValid) return ''
  return `https://shadowverse-planetarium.cn/deck?code=${encodeURIComponent(deckCode)}`
}

export function getPortalDeckUrl(deckCode: string): string {
  return `https://shadowverse-portal.com/deck/${deckCode}`
}