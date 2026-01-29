import { apiClient } from '@/api/client'
import type { TokenInfoResponse } from '@/types'

export const fetchTokenInfo = (tokenAddress: string) => {
  return apiClient<{ data: TokenInfoResponse }>(`/tokens/${tokenAddress}?chain=solana`).then(
    (response) => response.data,
  )
}
