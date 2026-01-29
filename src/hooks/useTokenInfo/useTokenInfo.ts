import { useSuspenseQuery } from '@tanstack/react-query';

import { fetchTokenInfo } from '@/api';

export const useTokenInfo = (tokenAddress: string) => {
  return useSuspenseQuery({
    queryKey: ['token', tokenAddress],
    queryFn: () => fetchTokenInfo(tokenAddress),
    staleTime: 30_000,
  });
};
