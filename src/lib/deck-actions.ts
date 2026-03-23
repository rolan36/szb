'use server'

import { createClient } from '@/lib/supabase/server'
import { parseDeckCode } from '@/lib/deck-parser'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function uploadDeck(formData: FormData): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const deckCode = formData.get('deckCode') as string
  const format = (formData.get('format') as string) || 'standard'

  const parsed = parseDeckCode(deckCode)
  if (!parsed.isValid) {
    throw new Error(`无效的牌组代码: ${parsed.error}`)
  }

  const { data, error } = await supabase
    .from('decks')
    .insert({
      user_id: user.id,
      name,
      description: description || null,
      deck_code: deckCode,
      format,
      is_public: true
    })
    .select()
    .single()

  if (error) {
    throw new Error(`上传失败: ${error.message}`)
  }

  revalidatePath('/')
  revalidatePath('/decks')
  redirect('/decks')
}

export async function getUserDecks() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('decks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return data || []
}

export async function getPublicDecks() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('decks')
    .select('*, profiles:user_id(username)')
    .eq('is_public', true)
    .order('created_at', { ascending: false })

  return data || []
}

export async function getDeckById(id: string) {
  const supabase = await createClient()
  const { data: deck, error } = await supabase
    .from('decks')
    .select('*, profiles:user_id(username)')
    .eq('id', id)
    .single()

  if (error || !deck) return null

  const { data: { user } } = await supabase.auth.getUser()
  const isOwner = user?.id === deck.user_id

  if (!deck.is_public && !isOwner) return null

  return deck
}

export async function deleteDeck(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('decks')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/')
  revalidatePath('/decks')
  return { success: true }
}