import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import type { InfiniteData } from '@tanstack/react-query'

import { fetchTrades } from '@/api'
import type { TransactionsResponse } from '@/types'

interface UseTokenTradesOptions {
  tokenAddress: string
  poolAddress: string[]
  limit?: number
}

export const useTokenTrades = ({
  tokenAddress,
  poolAddress,
  limit = 100,
}: UseTokenTradesOptions) => {
  return useSuspenseInfiniteQuery<
    TransactionsResponse,
    Error,
    InfiniteData<TransactionsResponse, number>,
    readonly unknown[],
    number
  >({
    queryKey: ['trades', tokenAddress, poolAddress],
    queryFn: ({ pageParam = 0 }) => {
      if (poolAddress.length === 0) {
        return Promise.resolve({ data: [] })
      }

      return fetchTrades({
        chain: 'solana',
        limit,
        order: 'desc',
        tokenAddress,
        type: ['buy', 'sell'],
        poolAddress,
        offset: pageParam,
      })
    },
    getNextPageParam: (lastPage, pages) => {
      if (poolAddress.length === 0) return undefined
      const dataLength = lastPage?.data?.length ?? 0
      return dataLength < limit ? undefined : pages.length * limit
    },
    initialPageParam: 0,
    staleTime: 15_000,
  })
}
