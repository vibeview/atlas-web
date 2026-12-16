import { Link } from 'react-router-dom';
import type { Destination } from '../data/destinations';
import { formatMoney } from '../lib/money';
import { Photo } from './Photo';

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <li className="card" data-testid={`destination-card-${destination.slug}`}>
      <Link
        to={`/destinations/${destination.slug}`}
        className="card-link"
        data-testid={`destination-link-${destination.slug}`}
        aria-label={`${destination.name}, ${destination.country}, from ${formatMoney(destination.pricePerNight)} a night`}
      >
        <div className="card-media">
          <Photo destination={destination} className="card-photo" />
        </div>
        <div className="card-body">
          <div className="card-title-row">
            <h3 className="card-title">{destination.name}</h3>
            <span className="rating" aria-label={`Rated ${destination.rating} out of 5`}>
              ★ {destination.rating.toFixed(1)}
            </span>
          </div>
          <p className="card-sub">
            {destination.country} · {destination.region}
          </p>
          <p className="card-tagline">{destination.tagline}</p>
          <p className="card-price">
            from <strong>{formatMoney(destination.pricePerNight)}</strong> a night
          </p>
        </div>
      </Link>
    </li>
  );
}
