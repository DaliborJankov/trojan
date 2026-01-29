export const env = {
  apiKey: import.meta.env.VITE_X_API_KEY,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  wsBaseUrl: import.meta.env.VITE_WS_BASE_URL,
} as const;

if (!env.apiKey) {
  throw new Error('VITE_X_API_KEY is required');
}

if (!env.apiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is required');
}

if (!env.wsBaseUrl) {
  throw new Error('VITE_WS_BASE_URL is required');
}
