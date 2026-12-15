import { readJSON, writeJSON } from '../lib/storage';
import type { Totals, TripItem } from './trip';

export interface Booking {
  reference: string;
  email: string;
  createdAt: string;
  items: TripItem[];
  totals: Totals;
  cardLast4: string;
}

const BOOKINGS_KEY = 'atlas.bookings';

function allBookings(): Booking[] {
  return readJSON<Booking[]>(BOOKINGS_KEY, []);
}

export function bookingsFor(email: string): Booking[] {
  return allBookings()
    .filter((b) => b.email === email)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function findBooking(reference: string | undefined, email: string): Booking | undefined {
  return allBookings().find((b) => b.reference === reference && b.email === email);
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function newReference(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `ATL-${Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('')}`;
}

export function saveBooking(booking: Booking): void {
  writeJSON(BOOKINGS_KEY, [...allBookings(), booking]);
}
