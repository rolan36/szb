import { getPublicDecks } from '@/lib/deck-actions'
import Link from 'next/link'
import { getSession } from '@/lib/auth'

export default async function HomePage() {
  const [decks, session] = await Promise.all([
    getPublicDecks(),
    getSession()
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">影之诗牌组分享</h1>
          {session ? (
            <Link
              href="/decks/upload"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
            >
              上传牌组
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
            >
              登录
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-lg font-semibold mb-4">公开牌组</h2>

        {decks.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg mb-2">暂无公开牌组</p>
            <p className="text-sm">成为第一个上传者！</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {decks.map((deck) => (
              <Link
                key={deck.id}
                href={`/decks/${deck.id}`}
                className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-300 transition"
              >
                <h3 className="font-semibold text-lg mb-1 truncate">{deck.name}</h3>
                {deck.description && (
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">{deck.description}</p>
                )}
                <div className="text-xs text-gray-400 flex gap-2">
                  <span>{deck.profiles?.username || '匿名'}</span>
                  <span>·</span>
                  <span>{deck.format}</span>
                  <span>·</span>
                  <span>{new Date(deck.created_at).toLocaleDateString('zh-CN')}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8 border-t pt-8">
          <Link href="/blacklist" className="text-red-600 hover:underline text-sm">
            BM 玩家黑名单 →
          </Link>
        </div>
      </main>
    </div>
  )
}
