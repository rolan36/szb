import { getBanRecords } from '@/lib/blacklist-actions'
import { BanRecordForm } from './form'
import Link from 'next/link'

export default async function BlacklistPage() {
  const records = await getBanRecords()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <h1 className="text-xl font-bold">BM 玩家黑名单</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="font-semibold mb-3">添加记录</h2>
          <BanRecordForm />
        </div>

        <h2 className="font-semibold mb-4">记录列表 ({records.length})</h2>

        {records.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            暂无记录
          </div>
        ) : (
          <div className="space-y-3">
            {records.map((record) => (
              <div key={record.id} className="p-4 bg-white border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{record.player_id}</div>
                    {record.guild && (
                      <div className="text-sm text-gray-600">工会：{record.guild}</div>
                    )}
                    {record.reason && (
                      <div className="text-sm text-gray-500 mt-1">原因：{record.reason}</div>
                    )}
                  </div>
                  <div className="text-xs text-gray-400 whitespace-nowrap">
                    {new Date(record.created_at).toLocaleDateString('zh-CN')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            ← 返回首页
          </Link>
        </div>
      </main>
    </div>
  )
}
