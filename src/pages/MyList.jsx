import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import { useUser } from '../context/UserContext';

export default function MyList() {
  const { getMyList, getAllProgress } = useUser();
  const [movies, setMovies] = useState([]);
  const progress = getAllProgress();

  useEffect(() => {
    setMovies(getMyList());
  }, [getMyList]);

  return (
    <main className="min-h-screen px-4 pb-16 pt-28 md:px-10">
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-netflix-red">Saved</p>
      <h1 className="mt-2 text-3xl font-black md:text-5xl">My List</h1>
      {movies.length ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              className="w-full"
              progress={progress[movie.id]?.played || 0}
              inList
              onListChange={setMovies}
            />
          ))}
        </div>
      ) : (
        <p className="mt-8 max-w-xl text-neutral-400">Your saved titles will appear here after you add movies from the home page or category grid.</p>
      )}
    </main>
  );
}
