'use client'

import { useState } from 'react'
import { addBanRecord } from '@/lib/blacklist-actions'

export function BanRecordForm() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    const result = await addBanRecord(formData)
    setLoading(false)
    if (result.error) {
      setError(result.error)
    } else {
      window.location.reload()
    }
  }

  return (
    <form action={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          name="playerId"
          required
          placeholder="玩家 ID *"
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        />
        <input
          type="text"
          name="guild"
          placeholder="工会（可选）"
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>
      <input
        type="text"
        name="reason"
        placeholder="原因描述（可选）"
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      />
      {error && (
        <div className="text-red-600 text-sm">{error}</div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50"
      >
        {loading ? '提交中...' : '添加黑名单'}
      </button>
    </form>
  )
}
