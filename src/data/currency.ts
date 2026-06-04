// Currency config for the footer currency selector (MUR-817).
//
// Conversion is by FIXED configured rate (no live FX API). Update the rate and
// rounding here and every displayed price re-rates site-wide. PHP price points
// are kept as clean marketing numbers via rounding (e.g. $49 → ₱2,800,
// $59 → ₱3,400).

export type CurrencyCode = 'USD' | 'PHP';

export interface CurrencyDef {
  code: CurrencyCode;
  symbol: string;
  label: string; // shown in the footer selector + menu
}

export const CURRENCIES: Record<CurrencyCode, CurrencyDef> = {
  USD: { code: 'USD', symbol: '$', label: 'US$ USD' },
  PHP: { code: 'PHP', symbol: '₱', label: '₱ PHP' },
};

// Order shown in the footer dropdown.
export const CURRENCY_ORDER: CurrencyCode[] = ['USD', 'PHP'];

export const STORAGE_KEY = 'linkage-currency';

// ── Fixed conversion (the one place to update rates) ────────────────────────
export const PHP_RATE = 57; // ₱ per US$1
export const PHP_ROUND = 100; // round PHP amounts to the nearest ₱100

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return value === 'USD' || value === 'PHP';
}

export function convertFromUsd(usd: number, code: CurrencyCode): number {
  if (code === 'PHP') {
    return Math.round((usd * PHP_RATE) / PHP_ROUND) * PHP_ROUND;
  }
  return usd;
}

export function formatPrice(usd: number, code: CurrencyCode): string {
  const def = CURRENCIES[code];
  const amount = convertFromUsd(usd, code);
  return def.symbol + amount.toLocaleString('en-US');
}
