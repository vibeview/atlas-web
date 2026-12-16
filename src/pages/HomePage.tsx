import { Link } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { SearchBox } from '../components/SearchBox';
import { destinations, regions } from '../data/destinations';

const base = import.meta.env.BASE_URL;

export function HomePage() {
  const featured = destinations.filter((d) => d.featured);
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={`${base}photos/home-hero-1680.webp`}
          srcSet={`${base}photos/lago-di-braies-1280.webp 1280w, ${base}photos/home-hero-1680.webp 1680w`}
          sizes="100vw"
          width={1680}
          height={780}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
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
        <Link to="/destinations/lago-di-braies" className="hero-caption" data-testid="home-hero-caption">
          Lago di Braies, Italy
        </Link>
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
