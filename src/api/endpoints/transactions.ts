import { apiClient } from '@/api/client'
import type { TransactionsResponse } from '@/types'

export interface TradesRequest {
  chain: 'solana'
  limit: number
  order: 'desc' | 'asc'
  tokenAddress: string
  type: Array<'buy' | 'sell'>
  poolAddress: string[]
  offset?: number
}

export const fetchTrades = (payload: TradesRequest) => {
  return apiClient<TransactionsResponse>('/tokens/transactions', {
    method: 'POST',
    body: payload,
  })
}
