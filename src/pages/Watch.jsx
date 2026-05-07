import { Maximize, Pause, Play } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import ReactPlayer from 'react-player/youtube';
import { useParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { CardSkeleton } from '../components/Skeleton';
import { useUser } from '../context/UserContext';
import { getImage, movieApi } from '../utils/api';

const fallbackTrailer = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

export default function Watch() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const playerRef = useRef(null);
  const playerShellRef = useRef(null);
  const { getProgress, saveProgress } = useUser();
  const savedProgress = useMemo(() => getProgress(id), [getProgress, id]);

  useEffect(() => {
    let mounted = true;
    async function loadWatchPage() {
      const [details, recs] = await Promise.all([movieApi.getDetails(id), movieApi.getRecommendations(id)]);
      if (mounted) {
        setMovie(details);
        setRecommendations(details.recommendations?.results?.length ? details.recommendations.results : recs);
      }
    }
    loadWatchPage();
    return () => {
      mounted = false;
    };
  }, [id]);

  const trailer = useMemo(() => {
    const video = movie?.videos?.results?.find((item) => item.site === 'YouTube' && item.type === 'Trailer');
    return video ? `https://www.youtube.com/watch?v=${video.key}` : fallbackTrailer;
  }, [movie]);

  const handleReady = () => {
    setReady(true);
    const seconds = savedProgress.playedSeconds || 0;
    if (seconds > 5) playerRef.current?.seekTo(seconds, 'seconds');
  };

  const handleProgress = (state) => {
    saveProgress(id, {
      playedSeconds: state.playedSeconds,
      played: state.played
    });
  };

  const fullscreen = () => {
    playerShellRef.current?.requestFullscreen?.();
  };

  if (!movie) {
    return (
      <main className="min-h-screen px-4 pt-28 md:px-10">
        <div className="aspect-video w-full animate-pulse rounded bg-neutral-900" />
        <div className="mt-8">
          <CardSkeleton />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-16 pt-16">
      <section className="grid gap-8 px-4 py-8 md:px-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div ref={playerShellRef} className="relative aspect-video overflow-hidden rounded bg-black shadow-2xl">
            {!ready ? (
              <img src={getImage(movie.backdrop_path || movie.poster_path)} alt="" className="absolute inset-0 h-full w-full animate-pulse object-cover opacity-45" />
            ) : null}
            <ReactPlayer
              ref={playerRef}
              url={trailer}
              width="100%"
              height="100%"
              playing={playing}
              controls
              onReady={handleReady}
              onProgress={handleProgress}
              progressInterval={1500}
            />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setPlaying((current) => !current)} className="inline-flex items-center gap-2 rounded bg-white px-4 py-2 font-bold text-black">
              {playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button onClick={fullscreen} className="inline-flex items-center gap-2 rounded bg-white/10 px-4 py-2 font-bold hover:bg-white/20">
              <Maximize size={18} />
              Fullscreen
            </button>
          </div>
        </div>
        <aside className="self-start">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-netflix-red">Now Playing</p>
          <h1 className="mt-2 text-3xl font-black md:text-5xl">{movie.title || movie.name}</h1>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-neutral-300">
            <span>{Math.round((movie.vote_average || 0) * 10)}% Match</span>
            <span>{movie.release_date?.slice(0, 4) || 'New'}</span>
            <span>{movie.runtime ? `${movie.runtime} min` : 'Trailer'}</span>
          </div>
          <p className="mt-5 leading-7 text-neutral-300">{movie.overview}</p>
          {savedProgress.played > 0 ? (
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-xs text-neutral-400">
                <span>Resume progress</span>
                <span>{Math.round(savedProgress.played * 100)}%</span>
              </div>
              <div className="h-1.5 rounded bg-neutral-800">
                <div className="h-full rounded bg-netflix-red" style={{ width: `${Math.min(savedProgress.played * 100, 100)}%` }} />
              </div>
            </div>
          ) : null}
        </aside>
      </section>
      <section className="px-4 py-6 md:px-10">
        <h2 className="mb-4 text-2xl font-bold">Recommended Movies</h2>
        <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-4">
          {recommendations.slice(0, 12).map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
