import { useMemo } from 'react';

import { Badge, Card, Table } from '@/components';
import { useTokenInfo, useTokenTrades } from '@/hooks';
import { formatAddress, formatNumber, formatTime } from '@/utils';

interface TradesTableProps {
  tokenAddress: string;
}

export const TradesTable = ({ tokenAddress }: TradesTableProps) => {
  const { data: tokenInfo } = useTokenInfo(tokenAddress);
  const poolAddress = tokenInfo.pools?.map((pool) => pool.address) ?? [];
  const tradesQuery = useTokenTrades({ tokenAddress, poolAddress, limit: 100 });

  const trades = useMemo(
    () => tradesQuery.data?.pages.flatMap((page) => page.data ?? []) ?? [],
    [tradesQuery.data],
  );

  if (!poolAddress.length) {
    return (
      <Card variant="bordered" className="text-center text-sm text-gray-500">
        No pools found for this token yet.
      </Card>
    );
  }

  return (
    <Card
      variant="bordered"
      header={<span className="text-sm font-semibold text-gray-400">Recent Trades</span>}
    >
      <div className="space-y-3">
        <Table headers={['Time', 'Trader', 'Side', 'SOL Amount', 'Token Price']}>
          {trades.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-xs text-gray-500">
                No trades available.
              </td>
            </tr>
          ) : (
            trades.map((tx) => (
              <tr key={`${tx.transactionHash}-${tx.createdAt}`} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-xs text-gray-300">{formatTime(tx.createdAt)}</td>
                <td className="px-4 py-3 text-xs text-gray-200">
                  {formatAddress(tx.walletAddress)}
                </td>
                <td className="px-4 py-3">
                  <Badge variant={tx.type === 'buy' ? 'success' : 'error'}>{tx.type}</Badge>
                </td>
                <td className="px-4 py-3 text-xs text-gray-200">
                  {formatNumber(tx.amountCurrency, 4)}
                </td>
                <td className="px-4 py-3 text-xs text-gray-200">
                  {formatNumber(tx.tokenUsdPrice, 6)}
                </td>
              </tr>
            ))
          )}
        </Table>
      </div>
    </Card>
  );
};
