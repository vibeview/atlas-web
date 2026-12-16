import type { Destination } from '../data/destinations';
import { photos } from '../data/photos';

interface PhotoProps {
  destination: Destination;
  className?: string;
  /** Rendered width in CSS pixels, used to pick the right file. */
  sizes?: string;
  /** Above the fold: load straight away instead of lazily. */
  priority?: boolean;
}

const base = import.meta.env.BASE_URL;

export function photoSrc(slug: string, width: 640 | 1280): string {
  return `${base}photos/${slug}-${width}.webp`;
}

export function Photo({ destination, className, sizes = '(max-width: 720px) 100vw, 400px', priority = false }: PhotoProps) {
  const info = photos[destination.slug];
  const classes = className ? `photo ${className}` : 'photo';
  if (!info) {
    return <div className={`${classes} photo-missing`} role="img" aria-label={`${destination.name}, ${destination.country}`} />;
  }
  return (
    <img
      className={classes}
      src={photoSrc(destination.slug, 640)}
      srcSet={`${photoSrc(destination.slug, 640)} 640w, ${photoSrc(destination.slug, 1280)} 1280w`}
      sizes={sizes}
      width={info.width}
      height={info.height}
      alt={info.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ backgroundColor: destination.colors[0] }}
    />
  );
}
