import raw from './destinations.json';

export type Region = 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';
export type Scene = 'city' | 'sea' | 'mountain';

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: Region;
  tagline: string;
  description: string;
  tags: string[];
  bestMonths: string;
  airport: string;
  rating: number;
  pricePerNight: number;
  featured: boolean;
  colors: [string, string];
  scene: Scene;
  experiences: { title: string; line: string }[];
}

export const destinations = raw as Destination[];

export const regions: Region[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export type PriceBand = 'any' | 'under-150' | '150-300' | 'over-300';

export const priceBands: { id: PriceBand; label: string }[] = [
  { id: 'any', label: 'Any price' },
  { id: 'under-150', label: 'Under $150 a night' },
  { id: '150-300', label: '$150 to $300 a night' },
  { id: 'over-300', label: 'Over $300 a night' },
];

export function inPriceBand(price: number, band: PriceBand): boolean {
  switch (band) {
    case 'under-150':
      return price < 150;
    case '150-300':
      return price >= 150 && price <= 300;
    case 'over-300':
      return price > 300;
    default:
      return true;
  }
}

export function findDestination(slug: string | undefined): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

export function searchDestinations(query: string): Destination[] {
  const q = fold(query.trim());
  if (!q) return [];
  return destinations.filter((d) =>
    [d.name, d.country, d.region, d.tagline, ...d.tags].some((field) => fold(field).includes(q)),
  );
}
