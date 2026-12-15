import { Link, useSearchParams } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { SearchBox } from '../components/SearchBox';
import { searchDestinations } from '../data/destinations';

export function SearchPage() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const results = searchDestinations(query);

  return (
    <div className="container section">
      <h1>Search</h1>
      <SearchBox key={query} initial={query} />
      {query.trim() === '' ? (
        <p className="muted" data-testid="search-prompt">Type a city, country or activity, such as "hiking" or "Italy".</p>
      ) : results.length === 0 ? (
        <div className="empty" data-testid="search-no-results">
          <h2>No results for "{query}"</h2>
          <p className="muted">
            Check the spelling, or <Link to="/destinations">browse all destinations</Link>.
          </p>
        </div>
      ) : (
        <>
          <p className="muted" data-testid="search-count" aria-live="polite">
            {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
          </p>
          <ul className="grid" data-testid="search-results">
            {results.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
