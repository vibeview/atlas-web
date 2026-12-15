import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Field } from '../components/Field';
import { findDestination } from '../data/destinations';
import { formatLong } from '../lib/dates';
import { digitsOnly, expiryValid, formatCardNumber, formatExpiry, luhnValid, testCharge } from '../lib/card';
import { formatMoney } from '../lib/money';
import { useAuth } from '../state/auth';
import { newReference, saveBooking } from '../state/bookings';
import { computeTotals, useTrip } from '../state/trip';

interface Errors {
  name?: string;
  number?: string;
  expiry?: string;
  cvc?: string;
}

export function CheckoutPage() {
  const { user } = useAuth();
  const { items, clear } = useTrip();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name ?? '');
  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [declined, setDeclined] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!user) return null;

  if (items.length === 0) {
    return (
      <div className="container section narrow center-text" data-testid="checkout-empty">
        <h1>Checkout</h1>
        <p className="muted">There is nothing in your trip to pay for.</p>
        <Link to="/destinations" className="btn btn-primary">
          Browse destinations
        </Link>
      </div>
    );
  }

  const totals = computeTotals(items);

  function validate(): Errors {
    const found: Errors = {};
    if (!name.trim()) found.name = 'Enter the name on the card.';
    const digits = digitsOnly(number);
    if (digits.length !== 16 || !luhnValid(digits)) found.number = 'Enter a valid 16-digit card number.';
    if (!expiryValid(expiry)) found.expiry = 'Enter a future expiry date as MM/YY.';
    if (!/^\d{3,4}$/.test(cvc)) found.cvc = 'Enter the 3 or 4 digit security code.';
    return found;
  }

  function pay(event: FormEvent) {
    event.preventDefault();
    setDeclined(null);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0 || !user) return;
    setBusy(true);
    window.setTimeout(() => {
      const result = testCharge(number);
      if (!result.ok) {
        setBusy(false);
        setDeclined(result.message);
        return;
      }
      const reference = newReference();
      saveBooking({
        reference,
        email: user.email,
        createdAt: new Date().toISOString(),
        items,
        totals,
        cardLast4: digitsOnly(number).slice(-4),
      });
      clear();
      navigate(`/checkout/success/${reference}`, { replace: true });
    }, 600);
  }

  return (
    <div className="container section">
      <h1>Checkout</h1>
      <div className="trip-layout">
        <section className="payment" aria-labelledby="payment-heading">
          <div className="test-mode" role="note" data-testid="test-mode-banner">
            <strong>TEST MODE</strong>
            <span>
              No real card is charged. Use <code>4242 4242 4242 4242</code> with any future expiry and any CVC. Card{' '}
              <code>4000 0000 0000 0002</code> is always declined.
            </span>
          </div>
          <h2 id="payment-heading">Payment</h2>
          <form onSubmit={pay} noValidate data-testid="payment-form">
            <Field id="card-name" label="Name on card" autoComplete="cc-name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} data-testid="card-name" />
            <Field
              id="card-number"
              label="Card number"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="1234 1234 1234 1234"
              value={number}
              onChange={(e) => setNumber(formatCardNumber(e.target.value))}
              error={errors.number}
              data-testid="card-number"
            />
            <div className="date-row">
              <Field
                id="card-expiry"
                label="Expiry (MM/YY)"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                error={errors.expiry}
                data-testid="card-expiry"
              />
              <Field
                id="card-cvc"
                label="CVC"
                inputMode="numeric"
                autoComplete="cc-csc"
                maxLength={4}
                value={cvc}
                onChange={(e) => setCvc(digitsOnly(e.target.value))}
                error={errors.cvc}
                data-testid="card-cvc"
              />
            </div>
            {declined && (
              <p className="form-error" role="alert" data-testid="payment-error">
                {declined}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-block" disabled={busy} data-testid="pay-button">
              {busy ? 'Processing…' : `Pay ${formatMoney(totals.total)}`}
            </button>
          </form>
        </section>
        <aside className="summary" aria-labelledby="order-heading">
          <h2 id="order-heading">Your trip</h2>
          <ul className="summary-items" data-testid="checkout-items">
            {items.map((item) => {
              const destination = findDestination(item.slug);
              return (
                <li key={item.id}>
                  <strong>{destination?.name ?? item.slug}</strong>
                  <span className="muted small">
                    {formatLong(item.checkIn)} to {formatLong(item.checkOut)} · {item.travellers}{' '}
                    {item.travellers === 1 ? 'traveller' : 'travellers'}
                  </span>
                </li>
              );
            })}
          </ul>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd data-testid="checkout-subtotal">{formatMoney(totals.subtotal)}</dd>
            </div>
            <div>
              <dt>Taxes and fees</dt>
              <dd data-testid="checkout-taxes">{formatMoney(totals.taxes)}</dd>
            </div>
            <div className="summary-total">
              <dt>Total</dt>
              <dd data-testid="checkout-total">{formatMoney(totals.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
