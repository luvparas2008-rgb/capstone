import { Search as SearchIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import { GridSkeleton } from '../components/Skeleton';
import { useDebounce } from '../hooks/useDebounce';
import { movieApi } from '../utils/api';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    let mounted = true;
    async function runSearch() {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      const data = await movieApi.search(debouncedQuery);
      if (mounted) {
        setResults(data);
        setLoading(false);
      }
    }
    runSearch();
    return () => {
      mounted = false;
    };
  }, [debouncedQuery]);

  return (
    <main className="min-h-screen px-4 pb-16 pt-28 md:px-10">
      <div className="relative max-w-3xl">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={22} />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search movies, shows, genres"
          className="w-full rounded bg-neutral-900 py-4 pl-12 pr-4 text-lg text-white outline-none ring-1 ring-white/10 focus:ring-netflix-red"
        />
      </div>
      <div className="mt-8">
        {loading ? <GridSkeleton /> : null}
        {!loading && results.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} className="w-full" />
            ))}
          </div>
        ) : null}
        {!loading && debouncedQuery && results.length === 0 ? (
          <p className="text-neutral-400">No titles found for &quot;{debouncedQuery}&quot;.</p>
        ) : null}
      </div>
    </main>
  );
}
