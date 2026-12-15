import { Link } from 'react-router-dom';
import { findDestination } from '../data/destinations';
import { formatLong } from '../lib/dates';
import { formatMoney } from '../lib/money';
import { useAuth } from '../state/auth';
import { bookingsFor } from '../state/bookings';

export function BookingsPage() {
  const { user } = useAuth();
  if (!user) return null;
  const bookings = bookingsFor(user.email);

  return (
    <div className="container section">
      <h1>My bookings</h1>
      {bookings.length === 0 ? (
        <div className="empty" data-testid="bookings-empty">
          <p className="muted">You have no bookings yet.</p>
          <Link to="/destinations" className="btn btn-primary">
            Find a destination
          </Link>
        </div>
      ) : (
        <ul className="bookings" data-testid="bookings-list">
          {bookings.map((booking) => (
            <li key={booking.reference} className="booking" data-testid={`booking-${booking.reference}`}>
              <div className="booking-head">
                <h2>{booking.reference}</h2>
                <span className="status">Confirmed</span>
              </div>
              <ul>
                {booking.items.map((item) => (
                  <li key={item.id}>
                    <strong>{findDestination(item.slug)?.name ?? item.slug}</strong>{' '}
                    <span className="muted">
                      {formatLong(item.checkIn)} to {formatLong(item.checkOut)} · {item.travellers}{' '}
                      {item.travellers === 1 ? 'traveller' : 'travellers'}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="booking-total">
                Total paid <strong>{formatMoney(booking.totals.total)}</strong>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
