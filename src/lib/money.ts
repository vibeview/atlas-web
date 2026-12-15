export const TAX_RATE = 0.12;

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatMoney(amount: number): string {
  return usd.format(amount);
}

export function roundCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}
