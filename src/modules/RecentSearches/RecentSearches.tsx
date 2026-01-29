import { useMemo } from 'react'
import { useAtom } from 'jotai'

import { Button, Card } from '@/components'
import { currentTokenAtom, searchHistoryAtom } from '@/store'
import { formatAddress } from '@/utils'

export const RecentSearches = () => {
  const [history, setHistory] = useAtom(searchHistoryAtom)
  const [, setCurrentToken] = useAtom(currentTokenAtom)

  // Deduplicate history by address, keeping the most recent entry
  const deduplicatedHistory = useMemo(() => {
    const seen = new Map<string, (typeof history)[0]>()
    for (const item of history) {
      const existing = seen.get(item.address)
      if (!existing || item.timestamp > existing.timestamp) {
        seen.set(item.address, item)
      }
    }
    return Array.from(seen.values())
  }, [history])

  if (!deduplicatedHistory.length) {
    return (
      <Card variant="bordered" className="text-center text-sm text-gray-500">
        No recent searches yet.
      </Card>
    )
  }

  return (
    <Card
      variant="bordered"
      header={
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-400">Recent Searches</span>
          <Button variant="secondary" size="sm" onClick={() => setHistory([])}>
            Clear
          </Button>
        </div>
      }
    >
      <div className="space-y-2">
        {deduplicatedHistory.map((item, index) => (
          <button
            key={`${item.address}-${index}`}
            type="button"
            onClick={() => setCurrentToken(item.address)}
            className="flex w-full items-center justify-between rounded-md border border-gray-100 px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50"
          >
            <span className="flex flex-col">
              <span className="font-medium text-gray-200">{item.symbol}</span>
              <span className="text-[11px] text-gray-400">{item.name}</span>
            </span>
            <span className="text-gray-500">{formatAddress(item.address)}</span>
          </button>
        ))}
      </div>
    </Card>
  )
}
