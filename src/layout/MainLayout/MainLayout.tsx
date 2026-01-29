import {
  RecentSearchesModule,
  SearchBarModule,
  TokenInfoModule,
  TradesTableModule,
} from '@/modules';

export const MainLayout = () => {
  return (
    <div className="bg-gray-900 ">
      <main className="mx-auto grid h-screen w-full max-w-5xl grid-rows-[auto_auto_minmax(auto,1fr)_auto] gap-6 px-4 py-8">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">Token Analytics</h1>
          <p className="text-sm text-gray-200">Search for any Solana token to view live metrics.</p>
        </header>

        <SearchBarModule />

        <section className="space-y-4 overflow-y-auto">
          <div className="sticky top-0 z-10 bg-gray-900">
            <TokenInfoModule />
          </div>
          <TradesTableModule />
        </section>

        <section>
          <RecentSearchesModule />
        </section>
      </main>
    </div>
  );
};
