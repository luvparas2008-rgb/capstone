import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import MovieCard from '../components/MovieCard';
import { GridSkeleton } from '../components/Skeleton';
import { useUser } from '../context/UserContext';
import { movieApi } from '../utils/api';
import { genreMap } from '../utils/requests';

export default function Categories() {
  const [genres, setGenres] = useState(genreMap);
  const [activeGenre, setActiveGenre] = useState('');
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const { getAllProgress, getMyList } = useUser();
  const progress = getAllProgress();
  const myList = useMemo(() => getMyList(), [getMyList]);

  useEffect(() => {
    movieApi.getGenres().then((data) => setGenres(data.length ? data : genreMap));
  }, []);

  useEffect(() => {
    let mounted = true;
    async function loadMovies() {
      setLoading(true);
      const data = await movieApi.getByGenre(activeGenre, 1);
      if (mounted) {
        setMovies(data);
        setPage(1);
        setLoading(false);
      }
    }
    loadMovies();
    return () => {
      mounted = false;
    };
  }, [activeGenre]);

  useEffect(() => {
    const onScroll = async () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 700;
      if (!nearBottom || loading) return;
      setLoading(true);
      const nextPage = page + 1;
      const data = await movieApi.getByGenre(activeGenre, nextPage);
      setMovies((current) => [...current, ...data]);
      setPage(nextPage);
      setLoading(false);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeGenre, loading, page]);

  return (
    <main className="min-h-screen px-4 pb-16 pt-28 md:px-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-netflix-red">Browse</p>
          <h1 className="mt-2 text-3xl font-black md:text-5xl">Categories</h1>
        </div>
        <select
          value={activeGenre}
          onChange={(event) => setActiveGenre(event.target.value)}
          className="w-full rounded bg-neutral-900 px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none focus:ring-netflix-red md:w-64"
        >
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>
      {loading && movies.length === 0 ? (
        <GridSkeleton />
      ) : (
        <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie, index) => (
            <MovieCard
              key={`${movie.id}-${index}`}
              movie={movie}
              className="w-full"
              progress={progress[movie.id]?.played || 0}
              inList={myList.some((item) => item.id === movie.id)}
            />
          ))}
        </motion.div>
      )}
      {loading && movies.length > 0 ? <div className="mt-8"><GridSkeleton count={6} /></div> : null}
    </main>
  );
}
