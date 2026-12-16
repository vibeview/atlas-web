import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { destinations, inPriceBand, priceBands, regions, type PriceBand } from '../data/destinations';

const PAGE_SIZE = 8;

export function DestinationsPage() {
  const [params, setParams] = useSearchParams();
  const region = params.get('region') ?? 'all';
  const price = (params.get('price') ?? 'any') as PriceBand;
  const [visible, setVisible] = useState(PAGE_SIZE);

  function update(key: 'region' | 'price', value: string, empty: string) {
    const next = new URLSearchParams(params);
    if (value === empty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
    setVisible(PAGE_SIZE);
  }

  const inRegion = useMemo(
    () => destinations.filter((d) => region === 'all' || d.region === region),
    [region],
  );
  const matching = inRegion.filter((d) => inPriceBand(d.pricePerNight, price));
  const shown = matching.slice(0, visible);
  const hasMore = matching.length > visible;

  return (
    <div className="container section">
      <h1>Destinations</h1>
      <form className="filters" aria-label="Filter destinations" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="filter-region">Region</label>
          <select id="filter-region" value={region} onChange={(e) => update('region', e.target.value, 'all')} data-testid="filter-region">
            <option value="all">All regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="filter-price">Price</label>
          <select id="filter-price" value={price} onChange={(e) => update('price', e.target.value, 'any')} data-testid="filter-price">
            {priceBands.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}
              </option>
            ))}
          </select>
        </div>
        {(region !== 'all' || price !== 'any') && (
          <button type="button" className="btn btn-ghost" onClick={() => { setParams(new URLSearchParams(), { replace: true }); setVisible(PAGE_SIZE); }} data-testid="filter-clear">
            Clear filters
          </button>
        )}
      </form>
      {shown.length === 0 ? (
        <div className="empty" data-testid="destinations-empty">
          <h2>No destinations match these filters</h2>
          <p className="muted">Try another region or price range.</p>
        </div>
      ) : (
        <ul className="grid" data-testid="destinations-list">
          {shown.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </ul>
      )}
      {hasMore && (
        <div className="center">
          <button type="button" className="btn btn-secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)} data-testid="destinations-show-more">
            Show more
          </button>
        </div>
      )}
    </div>
  );
}
