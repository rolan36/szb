import { uploadDeck } from '@/lib/deck-actions'
import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function UploadPage() {
  const session = await getSession()
  if (!session) {
    redirect('/auth/login')
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">上传牌组</h1>
      <form action={uploadDeck} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            牌组名称 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            maxLength={100}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="例如：精灵速攻"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            描述
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            maxLength={500}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="简要说明牌组策略..."
          />
        </div>
        <div>
          <label htmlFor="deckCode" className="block text-sm font-medium text-gray-700 mb-1">
            牌组代码 <span className="text-red-500">*</span>
          </label>
          <textarea
            id="deckCode"
            name="deckCode"
            required
            rows={5}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="粘贴 Shadowverse 牌组代码，例如：1.7.6N9tI.6N9tI..."
          />
        </div>
        <div>
          <label htmlFor="format" className="block text-sm font-medium text-gray-700 mb-1">
            赛制
          </label>
          <select
            id="format"
            name="format"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="standard">标准</option>
            <option value="grandmaster">宗师</option>
            <option value="open">公开</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          上传牌组
        </button>
      </form>
    </div>
  )
}
