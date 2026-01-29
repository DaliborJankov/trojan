export interface CurrencyToken {
  name: string
  symbol: string
  address: string
  logoUrl: string
  supply: number
}

export interface DexScreenerLink {
  url: string
  label?: string
  type?: string
}

export interface DexScreenerEnhanced {
  enhanced: boolean
  previousEnhancements: unknown[]
  icon: string
  header: string
  description: string
  links: DexScreenerLink[]
  isCto: boolean
  timestamp: number
}

export interface PumpfunLivestream {
  replyCount: number
  lastReply: number
  nsfw: boolean
  isCurrentlyLive: boolean
  username: string | null
  profileImage: string | null
  thumbnail: string
  numParticipants: number
}

export interface PreMigrationPool {
  address: string
  dex: string
}

export interface DexInfo {
  pumpfun?: {
    creatorFeeReceiver: string
  }
  metadata?: {
    isMayhemMode: boolean
  }
}

export interface TokenPool {
  chain: string
  address: string
  dex: string
  currencyToken: CurrencyToken
  tokenPrice: number
  tokenPriceUsd: number
  currencyLiquidityUsd: number
  liquidityUsd: number
  fdvUsd: number
  totalTradeVolumeUsd: number
  totalGasFees: number
  totalTradingAppFees: number
  athUsd: number
  athUsdUpdatedAt: string
  atlUsd: number
  atlUsdUpdatedAt: string
  supply: number
  minted: number
  burnt: number
  burnRatio: number
  totalLockedLiquidity: number
  tokenReserve: number
  currencyReserve: number
  migrationProgress: number
  amountSniped: number
  amountBundled: number
  preMigrationPool?: PreMigrationPool
  numSwaps1d: number
  priceChange1h: number
  priceChange1d: number
  volume24h: number
  createdAt: string
  updatedAt: string
  dexInfo?: DexInfo
}

export interface TokenInfoResponse {
  name: string
  symbol: string
  description: string
  address: string
  decimals: number
  programId: string
  logoUrl: string
  websiteUrl: string
  twitterUrl: string
  supply: number
  mintable: boolean
  freezable: boolean
  tokenDataMutable: boolean
  deployerAddress: string
  variant: string
  numHolders: number
  numFrozenAccounts: number
  numTokenInteractions: number
  devBalance: number
  top10HoldersBalance: number
  snipersBalance: number
  insidersBalance: number
  bundlersBalance: number
  createdAt: string
  updatedAt: string
  dexScreenerEnhanced?: DexScreenerEnhanced
  pumpfunLivestream?: PumpfunLivestream
  pools: TokenPool[]
}
