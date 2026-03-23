import { describe, it, expect, vi } from 'vitest'

vi.mock('@/lib/supabase/server', () => ({
  createClient: () => ({
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
      getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
      signInWithPassword: vi.fn().mockResolvedValue({ error: null }),
      signUp: vi.fn().mockResolvedValue({ error: null }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
    from: vi.fn().mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null }),
    }),
  }),
}))

describe('Auth module', () => {
  it('auth functions are importable', async () => {
    const auth = await import('@/lib/auth')
    expect(typeof auth.getSession).toBe('function')
    expect(typeof auth.signIn).toBe('function')
    expect(typeof auth.signUp).toBe('function')
    expect(typeof auth.signOut).toBe('function')
  })
})
