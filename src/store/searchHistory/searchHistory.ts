import { atomWithStorage } from "jotai/utils";

export interface SearchHistoryItem {
  address: string;
  symbol: string;
  name: string;
  timestamp: number;
}

export const searchHistoryAtom = atomWithStorage<SearchHistoryItem[]>(
  "trojan-search-history",
  [],
);
