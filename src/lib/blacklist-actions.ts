'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Database } from '@/types/database'

type BanRecord = Database['public']['Tables']['ban_records']['Row']

export async function addBanRecord(formData: FormData) {
  const supabase = await createClient()

  const playerId = (formData.get('playerId') as string)?.trim()
  const guild = (formData.get('guild') as string)?.trim()
  const reason = (formData.get('reason') as string)?.trim()

  if (!playerId) {
    return { error: '请输入玩家 ID' }
  }

  const { data: { user } } = await supabase.auth.getUser()
  const reportedBy = user?.id || `anonymous-${Date.now()}`

  const { data, error } = await supabase
    .from('ban_records')
    .insert({
      player_id: playerId,
      guild: guild || null,
      reason: reason || null,
      reporter_id: user?.id || null,
      reported_by: reportedBy
    })
    .select()
    .single()

  if (error) {
    return { error: `添加失败: ${error.message}` }
  }

  revalidatePath('/blacklist')
  return { data }
}

export async function getBanRecords(): Promise<BanRecord[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('ban_records')
    .select('*')
    .order('created_at', { ascending: false })

  return data || []
}

export async function searchBanRecords(query: string): Promise<BanRecord[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('ban_records')
    .select('*')
    .or(`player_id.ilike.%${query}%,guild.ilike.%${query}%`)
    .order('created_at', { ascending: false })

  return data || []
}
