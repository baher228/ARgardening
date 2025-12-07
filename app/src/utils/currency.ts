// Currency configuration
const CURRENCY_CONFIG = {
  locale: "en-GB",
  currency: "GBP",
  symbol: "£",
} as const;

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(CURRENCY_CONFIG.locale, {
    style: "currency",
    currency: CURRENCY_CONFIG.currency,
  }).format(amount);
}

export function parseCurrency(value: string): number {
  return parseFloat(value.replace(/[^0-9.-]+/g, ""));
}

export function getCurrencySymbol(): string {
  return CURRENCY_CONFIG.symbol;
}

export function formatPrice(amount: number): string {
  return `${CURRENCY_CONFIG.symbol}${amount.toFixed(2)}`;
}
