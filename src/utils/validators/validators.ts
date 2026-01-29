const base58Regex = /^[1-9A-HJ-NP-Za-km-z]+$/;

export const isValidSolanaAddress = (address: string) => {
  if (!address) return false;
  if (address.length < 32 || address.length > 44) return false;
  return base58Regex.test(address);
};
