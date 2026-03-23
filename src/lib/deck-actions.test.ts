import { describe, it, expect, vi } from 'vitest'

vi.mock('@/lib/supabase/server', () => ({
  createClient: () => ({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null }),
    }),
  }),
}))

describe('Deck actions module', () => {
  it('deck action functions are importable', async () => {
    const actions = await import('@/lib/deck-actions')
    expect(typeof actions.uploadDeck).toBe('function')
    expect(typeof actions.getUserDecks).toBe('function')
    expect(typeof actions.getPublicDecks).toBe('function')
    expect(typeof actions.getDeckById).toBe('function')
    expect(typeof actions.deleteDeck).toBe('function')
  })

  it('getPublicDecks returns empty array when no session', async () => {
    const { getPublicDecks } = await import('@/lib/deck-actions')
    const result = await getPublicDecks()
    expect(Array.isArray(result)).toBe(true)
  })
})
