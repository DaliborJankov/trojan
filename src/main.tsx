import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as JotaiProvider } from 'jotai';

import { ErrorBoundary } from '@/components';
import './index.css';
import { App } from './App';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={
        <div className="mx-auto mt-10 max-w-md rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          Something went wrong. Please refresh the page.
        </div>
      }
    >
      <QueryClientProvider client={queryClient}>
        <JotaiProvider>
          <App />
        </JotaiProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
);
