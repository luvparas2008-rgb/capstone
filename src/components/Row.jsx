import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { movieApi } from '../utils/api';
import { useUser } from '../context/UserContext';
import MovieCard from './MovieCard';
import { CardSkeleton } from './Skeleton';

export default function Row({ title, fetcher, variant = 'poster', movies: providedMovies }) {
  const [movies, setMovies] = useState(providedMovies || []);
  const [loading, setLoading] = useState(!providedMovies);
  const rowRef = useRef(null);
  const { getAllProgress, getMyList } = useUser();
  const progress = getAllProgress();
  const myList = getMyList();

  useEffect(() => {
    let mounted = true;
    if (providedMovies) {
      setMovies(providedMovies);
      setLoading(false);
      return undefined;
    }

    async function loadMovies() {
      setLoading(true);
      const data = await (fetcher ? fetcher() : movieApi.getTrending());
      if (mounted) {
        setMovies(data);
        setLoading(false);
      }
    }

    loadMovies();
    return () => {
      mounted = false;
    };
  }, [fetcher, providedMovies]);

  const slide = (direction) => {
    rowRef.current?.scrollBy({
      left: direction * (window.innerWidth < 768 ? 300 : 720),
      behavior: 'smooth'
    });
  };

  if (!loading && movies.length === 0) return null;

  return (
    <section className="relative px-4 py-5 md:px-10">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold md:text-2xl">{title}</h2>
        <div className="hidden gap-2 md:flex">
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20" onClick={() => slide(-1)} aria-label="Scroll left">
            <ChevronLeft size={18} />
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20" onClick={() => slide(1)} aria-label="Scroll right">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      {loading ? (
        <CardSkeleton />
      ) : (
        <div ref={rowRef} className="scrollbar-hide flex gap-3 overflow-x-auto pb-4 pt-2">
          {movies.map((movie) => (
            <MovieCard
              key={`${title}-${movie.id}`}
              movie={movie}
              variant={variant}
              progress={progress[movie.id]?.played || 0}
              inList={myList.some((item) => item.id === movie.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
