import { Link, useParams } from 'react-router-dom';
import { findDestination } from '../data/destinations';
import { formatShort } from '../lib/dates';
import { formatMoney } from '../lib/money';
import { useAuth } from '../state/auth';
import { findBooking } from '../state/bookings';
import { NotFoundPage } from './NotFoundPage';

export function CheckoutSuccessPage() {
  const { reference } = useParams();
  const { user } = useAuth();
  const booking = user ? findBooking(reference, user.email) : undefined;
  if (!booking) return <NotFoundPage />;

  return (
    <div className="container section narrow" data-testid="checkout-success">
      <div className="success-icon" aria-hidden="true">
        ✓
      </div>
      <h1 className="center-text">Your trip is booked</h1>
      <p className="center-text">
        Booking reference <strong data-testid="booking-reference">{booking.reference}</strong>
      </p>
      <p className="muted center-text">
        A test-mode payment of {formatMoney(booking.totals.total)} was taken from the card ending {booking.cardLast4}.
      </p>
      <ul className="success-items" data-testid="success-items">
        {booking.items.map((item) => (
          <li key={item.id} data-testid={`success-item-${item.slug}`}>
            <strong>{findDestination(item.slug)?.name ?? item.slug}</strong>
            <span>
              Check-in <span data-testid={`success-check-in-${item.slug}`}>{formatShort(item.checkIn)}</span>, check-out{' '}
              <span data-testid={`success-check-out-${item.slug}`}>{formatShort(item.checkOut)}</span> · {item.travellers}{' '}
              {item.travellers === 1 ? 'traveller' : 'travellers'}
            </span>
          </li>
        ))}
      </ul>
      <div className="center gap">
        <Link to="/bookings" className="btn btn-primary" data-testid="success-view-bookings">
          View my bookings
        </Link>
        <Link to="/destinations" className="btn btn-secondary" data-testid="success-keep-exploring">
          Keep exploring
        </Link>
      </div>
    </div>
  );
}
