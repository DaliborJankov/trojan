import { ErrorBoundary } from '@/components'

import { SearchBar } from './SearchBar'

const SearchBarError = () => (
  <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
    Failed to load search bar.
  </div>
)

export const SearchBarModule = () => (
  <ErrorBoundary fallback={<SearchBarError />}>
    <SearchBar />
  </ErrorBoundary>
)

export { SearchBar }
