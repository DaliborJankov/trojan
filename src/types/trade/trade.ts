// Nested types for transaction token and currency
export interface TransactionToken {
  name: string;
  symbol: string;
  address: string;
  logoUrl: string;
  supply: number;
  variant: string;
}

export interface TransactionCurrencyToken {
  name: string;
  symbol: string;
  address: string;
  supply: number;
}

export type TransactionType = 'buy' | 'sell';

export interface Transaction {
  transactionHash: string;
  ixIndex: number;
  txPositionScore: number;
  walletAddress: string;
  type: TransactionType;
  token: TransactionToken;
  amountTokens: number;
  tokenUsdPrice: number;
  tokenUsdValue: number;
  currencyToken: TransactionCurrencyToken;
  amountCurrency: number;
  from: string;
  to: string;
  poolAddress: string;
  dex: string;
  platform: string;
  createdAt: string; // ISO 8601, e.g. "2026-01-29T11:30:56.963Z"
}

export interface TransactionsResponse {
  data: Transaction[];
  hasMore?: boolean;
}
