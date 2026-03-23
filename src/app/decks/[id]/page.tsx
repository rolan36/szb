import { getDeckById } from '@/lib/deck-actions'
import { DeckEmbed } from '@/components/DeckEmbed'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const deck = await getDeckById(id)

  if (!deck) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{deck.name}</h1>
        {deck.description && (
          <p className="text-gray-600 mt-2">{deck.description}</p>
        )}
        <div className="text-sm text-gray-500 mt-2 flex gap-4">
          <span>上传者：{deck.profiles?.username || '匿名'}</span>
          <span>赛制：{deck.format}</span>
          <span>创建：{new Date(deck.created_at).toLocaleDateString('zh-CN')}</span>
        </div>
      </div>

      <DeckEmbed deckCode={deck.deck_code} height={650} />

      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">牌组代码</span>
          <CopyButton deckCode={deck.deck_code} />
        </div>
        <pre className="text-xs overflow-x-auto font-mono break-all">{deck.deck_code}</pre>
      </div>

      <div className="mt-4">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← 返回牌组列表
        </Link>
      </div>
    </div>
  )
}

function CopyButton({ deckCode }: { deckCode: string }) {
  return (
    <button
      onClick={() => navigator.clipboard.writeText(deckCode)}
      className="text-sm px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded transition"
    >
      复制
    </button>
  )
}