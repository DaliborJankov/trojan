import { Suspense } from 'react'
import { useAtomValue } from 'jotai'

import { Card, ErrorBoundary } from '@/components'
import { currentTokenAtom } from '@/store'

import { TradesTable } from './TradesTable'
import { TradesTableSkeleton } from './TradesTableSkeleton'

const TradesTableError = () => (
  <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
    Failed to load trades.
  </div>
)

export const TradesTableModule = () => {
  const tokenAddress = useAtomValue(currentTokenAtom)

  if (!tokenAddress) {
    return (
      <Card variant="bordered" className="text-center text-sm text-gray-500">
        Recent trades will appear here after searching for a token.
      </Card>
    )
  }

  return (
    <ErrorBoundary fallback={<TradesTableError />}>
      <Suspense fallback={<TradesTableSkeleton />}>
        <TradesTable tokenAddress={tokenAddress} />
      </Suspense>
    </ErrorBoundary>
  )
}

export { TradesTable }
