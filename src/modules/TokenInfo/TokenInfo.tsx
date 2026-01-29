import { useEffect, useMemo } from 'react';
import { useSetAtom } from 'jotai';

import { Badge, Card } from '@/components';
import { useTokenInfo } from '@/hooks';
import { searchHistoryAtom } from '@/store';
import { formatAddress, formatCurrency, formatNumber } from '@/utils';

interface TokenInfoProps {
  tokenAddress: string;
}

export const TokenInfo = ({ tokenAddress }: TokenInfoProps) => {
  const { data } = useTokenInfo(tokenAddress);
  const setHistory = useSetAtom(searchHistoryAtom);

  useEffect(() => {
    // After successful data fetch, add to search history
    if (data) {
      setHistory((prev) => [
        ...prev,
        {
          address: data.address,
          symbol: data.symbol,
          name: data.name,
          timestamp: Date.now(),
        },
      ]);
    }
  }, [data, setHistory]);

  const resolvedMetrics = useMemo(
    () => ({
      marketCap: data.pools?.[0]?.fdvUsd ?? 0,
      allTimeHigh: data.pools?.[0]?.athUsd ?? 0,
      volume24h: data.pools?.[0]?.volume24h ?? 0,
      holders: data.numHolders,
    }),
    [data.pools, data.numHolders],
  );

  return (
    <Card
      variant="elevated"
      header={
        <div className="flex items-center gap-3">
          {data.logoUrl ? (
            <img src={data.logoUrl} alt={data.name} className="h-10 w-10 rounded-full" />
          ) : (
            <div className="h-10 w-10 rounded-full bg-gray-200" />
          )}
          <div>
            <div className="text-base font-semibold text-gray-200">{data.symbol}</div>
            <div className="text-xs text-gray-300">{data.name}</div>
          </div>
          <Badge className="ml-auto" copyToClipboard={data.address}>
            {formatAddress(data.address)}
          </Badge>
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        <div>
          <div className="text-xs text-gray-400">Market Cap</div>
          <div className="font-semibold text-gray-200">
            {formatCurrency(resolvedMetrics.marketCap)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400">ATH</div>
          <div className="font-semibold text-gray-200">
            {formatCurrency(resolvedMetrics.allTimeHigh)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400">24h Volume</div>
          <div className="font-semibold text-gray-200">
            {formatNumber(resolvedMetrics.volume24h)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400">Holders</div>
          <div className="font-semibold text-gray-200">
            {formatNumber(resolvedMetrics.holders, 0)}
          </div>
        </div>
      </div>
    </Card>
  );
};
