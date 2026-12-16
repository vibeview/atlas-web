import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">Atlas</p>
          <p className="muted">Find a place, plan a trip. A demo site: nothing here is a real booking.</p>
          <p className="muted footer-credit">
            Photos:{' '}
            <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" data-testid="footer-photo-credits">
              Unsplash
            </a>
            , credited on each destination page.
          </p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          <Link to="/about" data-testid="footer-about">
            About
          </Link>
          <Link to="/help" data-testid="footer-help">
            Help
          </Link>
          <Link to="/privacy" data-testid="footer-privacy">
            Privacy
          </Link>
          <Link to="/destinations" data-testid="footer-destinations">
            All destinations
          </Link>
        </nav>
      </div>
    </footer>
  );
}
