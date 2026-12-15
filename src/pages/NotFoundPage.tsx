import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="container section narrow center-text" data-testid="not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="muted">The page you were looking for isn't here.</p>
      <Link to="/" className="btn btn-primary" data-testid="not-found-home">
        Back to home
      </Link>
    </div>
  );
}
