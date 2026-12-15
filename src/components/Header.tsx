import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth';
import { useTrip } from '../state/trip';

export function Header() {
  const { user, signOut } = useAuth();
  const { items } = useTrip();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" data-testid="nav-home" onClick={close}>
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="currentColor" />
            <path d="M8 23l8-14 8 14z" fill="#fff" />
            <circle cx="22" cy="10" r="3" fill="#F2A541" />
          </svg>
          <span>Atlas</span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
          data-testid="nav-menu-toggle"
        >
          <span className="visually-hidden">Menu</span>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? 'main-nav open' : 'main-nav'}>
          <NavLink to="/destinations" onClick={close} data-testid="nav-destinations">
            Destinations
          </NavLink>
          <NavLink to="/trip" onClick={close} data-testid="nav-trip">
            Trip
            {items.length > 0 && (
              <span className="badge" data-testid="trip-count" aria-label={`${items.length} items`}>
                {items.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/bookings" onClick={close} data-testid="nav-bookings">
            My bookings
          </NavLink>
          {user ? (
            <div className="nav-user">
              <span className="nav-user-name" data-testid="nav-user-name">
                {user.name}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-small"
                onClick={() => {
                  signOut();
                  close();
                  navigate('/');
                }}
                data-testid="nav-sign-out"
              >
                Sign out
              </button>
            </div>
          ) : (
            <NavLink to="/sign-in" onClick={close} className="btn btn-primary btn-small" data-testid="nav-sign-in">
              Sign in
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
