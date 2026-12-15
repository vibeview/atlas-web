import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

export function SearchBox({ initial = '', size = 'normal' }: { initial?: string; size?: 'normal' | 'large' }) {
  const [query, setQuery] = useState(initial);
  const navigate = useNavigate();

  function submit(event: FormEvent) {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form role="search" className={`search search-${size}`} onSubmit={submit} data-testid="search-form">
      <label htmlFor={`search-${size}`} className="visually-hidden">
        Search destinations
      </label>
      <input
        id={`search-${size}`}
        type="search"
        placeholder="Search a city, country or activity"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        data-testid="search-input"
      />
      <button type="submit" className="btn btn-primary" data-testid="search-submit">
        Search
      </button>
    </form>
  );
}
