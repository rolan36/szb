import { describe, it, expect, vi } from 'vitest'

vi.mock('@/lib/supabase/server', () => ({
  createClient: () => ({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      or: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null }),
    }),
  }),
}))

describe('Blacklist actions module', () => {
  it('blacklist action functions are importable', async () => {
    const actions = await import('@/lib/blacklist-actions')
    expect(typeof actions.addBanRecord).toBe('function')
    expect(typeof actions.getBanRecords).toBe('function')
    expect(typeof actions.searchBanRecords).toBe('function')
  })

  it('getBanRecords returns empty array when no data', async () => {
    const { getBanRecords } = await import('@/lib/blacklist-actions')
    const result = await getBanRecords()
    expect(Array.isArray(result)).toBe(true)
  })
})
