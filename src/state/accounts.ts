import { readJSON, writeJSON } from '../lib/storage';

export interface Account {
  email: string;
  name: string;
  passwordHash: string;
  twoFactor: boolean;
}

export const DEMO_EMAIL = 'demo@atlas.test';
export const DEMO_PASSWORD = 'Atlas-Demo-2026';

const ACCOUNTS_KEY = 'atlas.accounts';

export async function hashPassword(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`atlas-web:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function storedAccounts(): Account[] {
  return readJSON<Account[]>(ACCOUNTS_KEY, []);
}

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function checkCredentials(email: string, password: string): Promise<Account | null> {
  const address = normaliseEmail(email);
  if (address === DEMO_EMAIL) {
    return password === DEMO_PASSWORD
      ? { email: DEMO_EMAIL, name: 'Demo Traveller', passwordHash: '', twoFactor: true }
      : null;
  }
  const account = storedAccounts().find((a) => a.email === address);
  if (!account) return null;
  return account.passwordHash === (await hashPassword(password)) ? account : null;
}

export function emailTaken(email: string): boolean {
  const address = normaliseEmail(email);
  return address === DEMO_EMAIL || storedAccounts().some((a) => a.email === address);
}

export async function createAccount(name: string, email: string, password: string): Promise<Account | null> {
  const address = normaliseEmail(email);
  const domain = address.split('@')[1] ?? '';
  if (!domain.includes('.')) return null;
  const account: Account = {
    email: address,
    name: name.trim(),
    passwordHash: await hashPassword(password),
    twoFactor: false,
  };
  writeJSON(ACCOUNTS_KEY, [...storedAccounts(), account]);
  return account;
}
