import { ErrorBoundary } from '@/components'

import { RecentSearches } from './RecentSearches'

const RecentSearchesError = () => (
  <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
    Failed to load recent searches.
  </div>
)

export const RecentSearchesModule = () => (
  <ErrorBoundary fallback={<RecentSearchesError />}>
    <RecentSearches />
  </ErrorBoundary>
)

export { RecentSearches }
