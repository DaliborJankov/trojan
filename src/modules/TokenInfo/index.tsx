import { Suspense } from 'react';
import { useAtomValue } from 'jotai';

import { Card, ErrorBoundary } from '@/components';
import { currentTokenAtom } from '@/store';

import { TokenInfo } from './TokenInfo';
import { TokenInfoSkeleton } from './TokenInfoSkeleton';

const TokenInfoError = () => (
  <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
    Failed to load token information.
  </div>
);

export const TokenInfoModule = () => {
  const tokenAddress = useAtomValue(currentTokenAtom);

  if (!tokenAddress) {
    return (
      <Card variant="bordered" className="text-center text-sm text-gray-700">
        Search for a token address to see analytics.
      </Card>
    );
  }

  return (
    <ErrorBoundary fallback={<TokenInfoError />}>
      <Suspense fallback={<TokenInfoSkeleton />}>
        <TokenInfo tokenAddress={tokenAddress} />
      </Suspense>
    </ErrorBoundary>
  );
};

export { TokenInfo };
