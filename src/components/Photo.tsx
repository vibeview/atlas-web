import type { Destination } from '../data/destinations';

interface PhotoProps {
  destination: Destination;
  variant?: 0 | 1 | 2;
  className?: string;
  label?: string;
}

const silhouettes = {
  mountain: [
    'M0 150 L70 70 L110 110 L170 40 L240 120 L300 80 L320 100 L320 200 L0 200 Z',
    'M0 170 L60 120 L120 150 L190 95 L260 140 L320 115 L320 200 L0 200 Z',
  ],
  sea: [
    'M0 140 C60 125 100 150 160 138 C220 126 260 150 320 135 L320 200 L0 200 Z',
    'M0 165 C70 155 120 175 180 162 C240 150 280 170 320 160 L320 200 L0 200 Z',
  ],
  city: [
    'M0 150 L0 110 L30 110 L30 85 L55 85 L55 120 L80 120 L80 70 L95 55 L110 70 L110 125 L140 125 L140 95 L170 95 L170 60 L185 60 L185 120 L215 120 L215 90 L240 90 L240 115 L270 115 L270 80 L295 80 L295 130 L320 130 L320 200 L0 200 Z',
    'M0 175 L320 175 L320 200 L0 200 Z',
  ],
} as const;

const angles = [160, 200, 120];

export function Photo({ destination, variant = 0, className, label }: PhotoProps) {
  const [from, to] = destination.colors;
  const id = `g-${destination.slug}-${variant}`;
  const [back, front] = silhouettes[destination.scene];
  const sunX = [250, 70, 160][variant];
  return (
    <svg
      className={className ? `photo ${className}` : 'photo'}
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label ?? `Illustration of ${destination.name}, ${destination.country}`}
    >
      <defs>
        <linearGradient id={id} gradientTransform={`rotate(${angles[variant] - 90} 0.5 0.5)`}>
          <stop offset="0" stopColor={to} />
          <stop offset="1" stopColor={from} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`} />
      <circle cx={sunX} cy="55" r="22" fill="#FFF7E8" opacity="0.75" />
      <path d={back} fill={from} opacity="0.55" />
      <path d={front} fill={from} opacity="0.9" />
    </svg>
  );
}
