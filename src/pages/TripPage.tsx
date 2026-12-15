import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { findDestination } from '../data/destinations';
import { formatLong, nightsBetween } from '../lib/dates';
import { formatMoney, TAX_RATE } from '../lib/money';
import { computeTotals, lineAmount, MAX_TRAVELLERS, useTrip } from '../state/trip';

export function TripPage() {
  const { items, setTravellers, remove } = useTrip();
  const navigate = useNavigate();
  const totals = useMemo(() => computeTotals(items), [items.length]);

  if (items.length === 0) {
    return (
      <div className="container section narrow center-text" data-testid="trip-empty">
        <h1>Your trip</h1>
        <p className="muted">Your trip is empty. Find a place you like and add it here.</p>
        <Link to="/destinations" className="btn btn-primary" data-testid="trip-browse">
          Browse destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <h1>Your trip</h1>
      <div className="trip-layout">
        <ul className="trip-list" data-testid="trip-list">
          {items.map((item) => {
            const destination = findDestination(item.slug);
            if (!destination) return null;
            const nights = nightsBetween(item.checkIn, item.checkOut);
            return (
              <li key={item.id} className="trip-item" data-testid={`trip-item-${item.slug}`}>
                <Photo destination={destination} className="trip-photo" label="" />
                <div className="trip-item-body">
                  <h2>
                    <Link to={`/destinations/${destination.slug}`}>{destination.name}</Link>
                  </h2>
                  <p className="muted">
                    {formatLong(item.checkIn)} to {formatLong(item.checkOut)} · {nights} {nights === 1 ? 'night' : 'nights'}
                  </p>
                  <div className="trip-item-controls">
                    <div className="field inline">
                      <label htmlFor={`travellers-${item.id}`}>Travellers</label>
                      <select
                        id={`travellers-${item.id}`}
                        value={item.travellers}
                        onChange={(e) => setTravellers(item.id, Number(e.target.value))}
                        data-testid={`trip-travellers-${item.slug}`}
                      >
                        {Array.from({ length: MAX_TRAVELLERS }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-small"
                      onClick={() => remove(item.id)}
                      aria-label={`Remove ${destination.name} from trip`}
                      data-testid={`trip-remove-${item.slug}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="trip-line" data-testid={`trip-line-${item.slug}`}>
                  {formatMoney(lineAmount(item))}
                </p>
              </li>
            );
          })}
        </ul>
        <aside className="summary" aria-labelledby="summary-heading">
          <h2 id="summary-heading">Summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd data-testid="trip-subtotal">{formatMoney(totals.subtotal)}</dd>
            </div>
            <div>
              <dt>Taxes and fees ({Math.round(TAX_RATE * 100)}%)</dt>
              <dd data-testid="trip-taxes">{formatMoney(totals.taxes)}</dd>
            </div>
            <div className="summary-total">
              <dt>Total</dt>
              <dd data-testid="trip-total">{formatMoney(totals.total)}</dd>
            </div>
          </dl>
          <button type="button" className="btn btn-primary btn-block" onClick={() => navigate('/checkout')} data-testid="trip-checkout">
            Check out
          </button>
        </aside>
      </div>
    </div>
  );
}
