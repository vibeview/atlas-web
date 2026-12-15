import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { findDestination } from '../data/destinations';
import { nightsBetween } from '../lib/dates';
import { roundCents, TAX_RATE } from '../lib/money';
import { readJSON, writeJSON } from '../lib/storage';

export interface TripItem {
  id: string;
  slug: string;
  checkIn: string;
  checkOut: string;
  travellers: number;
}

export interface Totals {
  subtotal: number;
  taxes: number;
  total: number;
}

export const MAX_TRAVELLERS = 8;

export function lineAmount(item: TripItem): number {
  const destination = findDestination(item.slug);
  if (!destination) return 0;
  return destination.pricePerNight * nightsBetween(item.checkIn, item.checkOut) * item.travellers;
}

export function computeTotals(items: TripItem[]): Totals {
  const subtotal = roundCents(items.reduce((sum, item) => sum + lineAmount(item), 0));
  const taxes = roundCents(subtotal * TAX_RATE);
  return { subtotal, taxes, total: roundCents(subtotal + taxes) };
}

interface TripValue {
  items: TripItem[];
  add: (item: Omit<TripItem, 'id'>) => void;
  setTravellers: (id: string, travellers: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const TRIP_KEY = 'atlas.trip';
const TripContext = createContext<TripValue | null>(null);

function newId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function TripProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<TripItem[]>(() => readJSON<TripItem[]>(TRIP_KEY, []));

  useEffect(() => {
    writeJSON(TRIP_KEY, items);
  }, [items]);

  const add = useCallback((item: Omit<TripItem, 'id'>) => {
    setItems((current) => [...current, { ...item, id: newId() }]);
  }, []);

  const setTravellers = useCallback((id: string, travellers: number) => {
    const clamped = Math.min(MAX_TRAVELLERS, Math.max(1, Math.round(travellers)));
    setItems((current) => current.map((item) => (item.id === id ? { ...item, travellers: clamped } : item)));
  }, []);

  const remove = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => ({ items, add, setTravellers, remove, clear }), [items, add, setTravellers, remove, clear]);
  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip(): TripValue {
  const value = useContext(TripContext);
  if (!value) throw new Error('useTrip outside TripProvider');
  return value;
}
