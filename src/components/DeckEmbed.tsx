'use client'

interface DeckEmbedProps {
  deckCode: string
  height?: number
}

export function DeckEmbed({ deckCode, height = 650 }: DeckEmbedProps) {
  const embedUrl = `https://shadowverse-planetarium.cn/deck?code=${encodeURIComponent(deckCode)}`
  const portalUrl = `https://shadowverse-portal.com/deck/${deckCode}`

  return (
    <div className="w-full">
      <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <iframe
          src={embedUrl}
          width="100%"
          height={height}
          loading="lazy"
          title="Shadowverse Deck"
          allow="accelerometer; clipboard-write"
          className="block"
        />
      </div>
      <div className="mt-3 flex justify-between items-center">
        <a
          href={portalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          在 shadowverse-portal.com 查看 ↗
        </a>
        <button
          onClick={() => navigator.clipboard.writeText(deckCode)}
          className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded transition"
        >
          复制牌组代码
        </button>
      </div>
    </div>
  )
}
