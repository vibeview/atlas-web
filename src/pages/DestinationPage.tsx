import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { findDestination } from '../data/destinations';
import { photos, unsplashUrl } from '../data/photos';
import { addDays, nightsBetween, parseISODate, toISODate, todayISO } from '../lib/dates';
import { formatMoney } from '../lib/money';
import { useToast } from '../state/toasts';
import { MAX_TRAVELLERS, useTrip } from '../state/trip';
import { NotFoundPage } from './NotFoundPage';

const MAX_NIGHTS = 30;

function validate(checkIn: string, checkOut: string): string | null {
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  if (!start || !end) return 'Choose both dates.';
  if (checkIn < todayISO()) return 'Check-in can’t be in the past.';
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return 'Check-out must be after check-in.';
  if (nights > MAX_NIGHTS) return `Trips can be up to ${MAX_NIGHTS} nights.`;
  return null;
}

export function DestinationPage() {
  const { slug } = useParams();
  const destination = findDestination(slug);
  const { add } = useTrip();
  const toast = useToast();
  const [checkIn, setCheckIn] = useState(() => toISODate(addDays(new Date(), 14)));
  const [checkOut, setCheckOut] = useState(() => toISODate(addDays(new Date(), 21)));
  const [travellers, setTravellers] = useState(2);
  const [error, setError] = useState<string | null>(null);

  if (!destination) return <NotFoundPage />;

  const photo = photos[destination.slug];

  const nights = Math.max(0, nightsBetween(checkIn, checkOut));
  const estimate = destination.pricePerNight * nights * travellers;

  function addToTrip() {
    const problem = validate(checkIn, checkOut);
    setError(problem);
    if (problem || !destination) return;
    add({ slug: destination.slug, checkIn, checkOut, travellers });
    toast(`${destination.name} added to your trip`);
  }

  function changeTravellers(value: number) {
    if (Number.isNaN(value)) return;
    setTravellers(Math.min(MAX_TRAVELLERS, Math.max(1, Math.round(value))));
  }

  return (
    <div className="container section destination" data-testid="destination-page">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link to="/destinations" data-testid="breadcrumb-destinations">
          Destinations
        </Link>{' '}
        / <span aria-current="page">{destination.name}</span>
      </nav>
      <div className="gallery" data-testid="destination-gallery">
        <Photo destination={destination} className="gallery-main" sizes="(max-width: 1200px) 100vw, 1152px" priority />
        {photo && (
          <p className="photo-credit">
            Photo:{' '}
            <a href={unsplashUrl(photo.id)} target="_blank" rel="noopener noreferrer">
              {photo.photographer}
            </a>{' '}
            on Unsplash
          </p>
        )}
      </div>
      <div className="destination-layout">
        <div className="destination-info">
          <p className="eyebrow">
            {destination.country} · {destination.region}
          </p>
          <h1 data-testid="destination-name">{destination.name}</h1>
          <p className="lead">{destination.tagline}</p>
          <p className="rating" aria-label={`Rated ${destination.rating} out of 5`}>
            ★ {destination.rating.toFixed(1)}
          </p>
          <ul className="tags" aria-label="Tags">
            {destination.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
          <p>{destination.description}</p>
          <dl className="facts">
            <div>
              <dt>Best months</dt>
              <dd>{destination.bestMonths}</dd>
            </div>
            <div>
              <dt>Getting there</dt>
              <dd>{destination.airport}</dd>
            </div>
          </dl>
          <h2>Top experiences</h2>
          <ul className="experiences">
            {destination.experiences.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span className="muted">{e.line}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="booking-card" aria-labelledby="booking-heading">
          <h2 id="booking-heading">
            {formatMoney(destination.pricePerNight)} <span className="muted small">a night per traveller</span>
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addToTrip();
            }}
            noValidate
          >
            <div className="date-row">
              <div className="field">
                <label htmlFor="check-in">Check-in</label>
                <input id="check-in" type="date" min={todayISO()} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} data-testid="check-in" />
              </div>
              <div className="field">
                <label htmlFor="check-out">Check-out</label>
                <input id="check-out" type="date" min={checkIn || todayISO()} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} data-testid="check-out" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="travellers">Travellers</label>
              <div className="stepper">
                <button type="button" aria-label="Fewer travellers" onClick={() => changeTravellers(travellers - 1)} disabled={travellers <= 1} data-testid="travellers-decrease">
                  −
                </button>
                <input id="travellers" type="number" min={1} max={MAX_TRAVELLERS} value={travellers} onChange={(e) => changeTravellers(e.target.valueAsNumber)} data-testid="travellers" />
                <button type="button" aria-label="More travellers" onClick={() => changeTravellers(travellers + 1)} disabled={travellers >= MAX_TRAVELLERS} data-testid="travellers-increase">
                  +
                </button>
              </div>
            </div>
            {error && (
              <p className="form-error" role="alert" data-testid="booking-error">
                {error}
              </p>
            )}
            <p className="estimate" data-testid="booking-estimate">
              {nights > 0 ? (
                <>
                  {nights} {nights === 1 ? 'night' : 'nights'} × {travellers} {travellers === 1 ? 'traveller' : 'travellers'} ={' '}
                  <strong>{formatMoney(estimate)}</strong>
                </>
              ) : (
                'Choose your dates to see the price'
              )}
            </p>
            <button type="submit" className="btn btn-primary btn-block add-inline" data-testid="add-to-trip">
              Add to trip
            </button>
          </form>
        </aside>
      </div>
      <div className="mobile-bar" data-testid="mobile-booking-bar">
        <div>
          <strong>{nights > 0 ? formatMoney(estimate) : formatMoney(destination.pricePerNight)}</strong>
          <span className="muted small">{nights > 0 ? ` · ${nights} nights` : ' a night'}</span>
        </div>
        <button type="button" className="btn btn-primary" onClick={addToTrip} data-testid="add-to-trip-bar">
          Add to trip
        </button>
      </div>
    </div>
  );
}
