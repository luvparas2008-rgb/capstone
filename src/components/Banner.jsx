import { motion } from 'framer-motion';
import { Info, Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getImage } from '../utils/api';
import { useUser } from '../context/UserContext';

export default function Banner({ movie }) {
  const { toggleMyList } = useUser();
  if (!movie) return <div className="h-[76vh] animate-pulse bg-neutral-900" />;

  const title = movie.title || movie.name;

  return (
    <header className="relative flex min-h-[76vh] items-end overflow-hidden">
      <img
        src={getImage(movie.backdrop_path || movie.poster_path)}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-netflix-dark to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 w-full max-w-3xl px-4 pb-16 pt-32 md:px-10"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-netflix-red">Now Featured</p>
        <h1 className="text-balance text-4xl font-black leading-none sm:text-5xl md:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-neutral-200 md:text-base">
          {movie.overview}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to={`/watch/${movie.id}`}
            className="inline-flex items-center gap-2 rounded bg-white px-5 py-3 font-bold text-black transition hover:bg-neutral-200"
          >
            <Play size={20} fill="currentColor" />
            Play
          </Link>
          <button
            type="button"
            onClick={() => toggleMyList(movie)}
            className="inline-flex items-center gap-2 rounded bg-white/15 px-5 py-3 font-bold text-white backdrop-blur transition hover:bg-white/25"
          >
            <Plus size={20} />
            My List
          </button>
          <Link
            to={`/watch/${movie.id}`}
            className="inline-flex items-center gap-2 rounded bg-white/15 px-5 py-3 font-bold text-white backdrop-blur transition hover:bg-white/25"
          >
            <Info size={20} />
            Details
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
