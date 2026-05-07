import { motion } from 'framer-motion';
import { Check, Info, Plus, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getImage } from '../utils/api';
import { useUser } from '../context/UserContext';

export default function MovieCard({ movie, variant = 'poster', progress = 0, onListChange, inList = false, className = '' }) {
  const { toggleMyList } = useUser();
  const imageType = variant === 'backdrop' ? 'backdrop' : 'poster';
  const imagePath = variant === 'backdrop' ? movie.backdrop_path || movie.poster_path : movie.poster_path || movie.backdrop_path;
  const title = movie.title || movie.name;

  const handleMyList = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const nextList = toggleMyList(movie);
    onListChange?.(nextList);
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -8, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group relative shrink-0 overflow-hidden rounded bg-neutral-900 shadow-lg ${
        className || (variant === 'backdrop' ? 'w-72 md:w-96' : 'w-36 sm:w-40 md:w-44')
      }`}
    >
      <Link to={`/watch/${movie.id}`} aria-label={`Watch ${title}`}>
        <img
          src={getImage(imagePath, imageType)}
          alt={title}
          loading="lazy"
          className={
            variant === 'backdrop'
              ? 'aspect-video w-full object-cover'
              : 'aspect-[2/3] w-full object-cover'
          }
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <div className="mb-2 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-black">
              <Play size={16} fill="currentColor" />
            </span>
            <button
              type="button"
              onClick={handleMyList}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/50 bg-black/50 text-white transition hover:border-white"
              aria-label={inList ? 'Remove from My List' : 'Add to My List'}
            >
              {inList ? <Check size={16} /> : <Plus size={16} />}
            </button>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/50 bg-black/50">
              <Info size={16} />
            </span>
          </div>
          <h3 className="line-clamp-1 text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-neutral-300">
            {Math.round((movie.vote_average || 0) * 10)}% Match
          </p>
        </div>
        {progress > 0 ? (
          <div className="absolute inset-x-0 bottom-0 h-1 bg-neutral-700">
            <div className="h-full bg-netflix-red" style={{ width: `${Math.min(progress * 100, 100)}%` }} />
          </div>
        ) : null}
      </Link>
    </motion.article>
  );
}
