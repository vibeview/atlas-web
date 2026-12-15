export const TEST_CARD_SUCCESS = '4242424242424242';
export const TEST_CARD_DECLINE = '4000000000000002';

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatCardNumber(value: string): string {
  return digitsOnly(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function luhnValid(number: string): boolean {
  let sum = 0;
  let double = false;
  for (let i = number.length - 1; i >= 0; i--) {
    let digit = Number(number[i]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  return number.length > 0 && sum % 10 === 0;
}

/** Expiry as MM/YY; valid through the last day of that month. */
export function expiryValid(value: string, now = new Date()): boolean {
  const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const endOfMonth = new Date(year, month, 0, 23, 59, 59);
  return endOfMonth >= now;
}

export function formatExpiry(value: string): string {
  const digits = digitsOnly(value).slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

export type ChargeResult = { ok: true } | { ok: false; message: string };

/** Test-mode charge: no payment provider is called. */
export function testCharge(cardNumber: string): ChargeResult {
  const number = digitsOnly(cardNumber);
  if (number === TEST_CARD_SUCCESS) return { ok: true };
  if (number === TEST_CARD_DECLINE) {
    console.warn('[atlas] payment declined (test card)');
    return { ok: false, message: 'Your card was declined. Try a different card.' };
  }
  return {
    ok: false,
    message: 'Test mode accepts only the test cards listed above. No real card is ever charged.',
  };
}
