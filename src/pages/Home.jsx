import { useEffect, useState } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import { movieApi } from '../utils/api';
import { requests } from '../utils/requests';
import { sampleMovies } from '../utils/sampleMovies';
import { useUser } from '../context/UserContext';

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [continueWatching, setContinueWatching] = useState([]);
  const { getAllProgress } = useUser();

  useEffect(() => {
    async function loadFeatured() {
      const movies = await movieApi.getTrending();
      setFeatured(movies[Math.floor(Math.random() * movies.length)] || sampleMovies[0]);
    }
    loadFeatured();
  }, []);

  useEffect(() => {
    const progress = getAllProgress();
    const items = Object.keys(progress)
      .map((id) => sampleMovies.find((movie) => String(movie.id) === String(id)))
      .filter(Boolean);
    setContinueWatching(items);
  }, [getAllProgress]);

  return (
    <main>
      <Banner movie={featured} />
      {continueWatching.length ? (
        <Row title="Continue Watching" movies={continueWatching} variant="backdrop" />
      ) : null}
      <Row title="Trending Now" fetcher={movieApi.getTrending} variant="backdrop" />
      <Row title="Top Rated" fetcher={movieApi.getTopRated} />
      <Row title="StreamVault Originals" fetcher={movieApi.getOriginals} variant="backdrop" />
      <Row title="Action Hits" fetcher={() => movieApi.getRow(requests.action)} />
      <Row title="Comedies" fetcher={() => movieApi.getRow(requests.comedy)} />
      <Row title="Documentaries" fetcher={() => movieApi.getRow(requests.documentaries)} />
    </main>
  );
}
