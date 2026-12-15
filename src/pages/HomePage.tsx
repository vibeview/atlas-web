import { Link } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { SearchBox } from '../components/SearchBox';
import { destinations, regions } from '../data/destinations';

export function HomePage() {
  const featured = destinations.filter((d) => d.featured);
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Find a place. Plan the trip.</h1>
          <p className="hero-lead">Twenty-four places we love, from Kyoto's temples to the granite towers of Patagonia.</p>
          <SearchBox size="large" />
          <ul className="chips" aria-label="Browse by region">
            {regions.map((region) => (
              <li key={region}>
                <Link to={`/destinations?region=${region}`} className="chip" data-testid={`home-region-${region.toLowerCase()}`}>
                  {region}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container section" aria-labelledby="featured-heading">
        <div className="section-head">
          <h2 id="featured-heading">Popular this week</h2>
          <Link to="/destinations" data-testid="home-see-all">
            See all destinations
          </Link>
        </div>
        <ul className="grid" data-testid="featured-list">
          {featured.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </ul>
      </section>
    </>
  );
}
