export const formatNumber = (value: number, maximumFractionDigits = 30) => {
  if (!Number.isFinite(value)) return '-';

  if (value < 0) {
    return value.toString();
  }

  if (value >= 1000000000000) {
    return `${Math.round(value / 1000000000000)}T`;
  }

  if (value >= 1000000000) {
    return `${Math.round(value / 1000000000)}B`;
  }

  if (value >= 1000000) {
    return `${Math.round(value / 1000000)}M`;
  }

  if (value >= 10000) {
    return `${Math.round(value / 1000)}K`;
  }

  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits,
  }).format(value);
};

export const formatCurrency = (value: number, currency = 'USD', maximumFractionDigits = 30) => {
  if (!Number.isFinite(value)) return '-';

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits,
  }).format(value);
};

export const formatAddress = (address: string, start = 4, end = 4) => {
  if (!address) return '';
  if (address.length <= start + end) return address;

  return `${address.slice(0, start)}...${address.slice(-end)}`;
};

export const formatDateTime = (timestamp: number) => {
  if (!Number.isFinite(timestamp)) return '-';

  const normalized = timestamp < 1_000_000_000_000 ? timestamp * 1000 : timestamp;
  return new Date(normalized).toLocaleString();
};

/** Accepts Unix timestamp (ms or seconds) or ISO 8601 date string (e.g. from Transaction.createdAt) */
export const formatTime = (value: number | string) => {
  return new Date(value).toLocaleTimeString();
};
