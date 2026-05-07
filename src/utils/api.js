import axios from 'axios';
import { genreMap, requests } from './requests';
import { sampleByGenre, sampleMovies } from './sampleMovies';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';

export const imageBase = import.meta.env.VITE_TMDB_IMAGE_BASE || 'https://image.tmdb.org/t/p/original';
export const posterBase = import.meta.env.VITE_TMDB_POSTER_BASE || 'https://image.tmdb.org/t/p/w500';

const tmdb = axios.create({
  baseURL: BASE_URL,
  timeout: 10000
});

tmdb.interceptors.request.use((config) => {
  if (API_KEY) {
    config.params = {
      api_key: API_KEY,
      language: 'en-US',
      ...config.params
    };
  }
  return config;
});

const normalizeResults = (results = []) =>
  results.filter((item) => item?.backdrop_path || item?.poster_path).map((item) => ({
    ...item,
    title: item.title || item.name || item.original_title || item.original_name || 'Untitled',
    name: item.name || item.title || item.original_name || item.original_title || 'Untitled'
  }));

async function requestOrFallback(path, params, fallback) {
  if (!API_KEY) return fallback;

  try {
    const { data } = await tmdb.get(path, { params });
    return normalizeResults(data.results || data.genres || []);
  } catch (error) {
    console.warn('TMDB request failed, using fallback data:', error.message);
    return fallback;
  }
}

export const movieApi = {
  getRow: (path) => requestOrFallback(path, {}, sampleMovies),
  getTrending: () => requestOrFallback(requests.trending, {}, sampleMovies),
  getTopRated: () => requestOrFallback(requests.topRated, {}, [...sampleMovies].reverse()),
  getOriginals: () => requestOrFallback(requests.originals, {}, sampleMovies.slice(1)),
  getGenres: () => requestOrFallback(requests.genres, {}, genreMap),
  getByGenre: (genreId, page = 1) =>
    requestOrFallback('/discover/movie', { with_genres: genreId || undefined, page }, sampleByGenre(genreId)),
  search: (query) =>
    query?.trim()
      ? requestOrFallback(requests.search, { query: query.trim(), page: 1 }, sampleMovies.filter((movie) =>
          movie.title.toLowerCase().includes(query.trim().toLowerCase())
        ))
      : Promise.resolve([]),
  getDetails: async (id) => {
    if (!API_KEY) return sampleMovies.find((movie) => String(movie.id) === String(id)) || sampleMovies[0];

    try {
      const { data } = await tmdb.get(`/movie/${id}`, {
        params: { append_to_response: 'videos,recommendations' }
      });
      return data;
    } catch (error) {
      console.warn('TMDB detail request failed, using fallback data:', error.message);
      return sampleMovies.find((movie) => String(movie.id) === String(id)) || sampleMovies[0];
    }
  },
  getRecommendations: (id) => requestOrFallback(`/movie/${id}/recommendations`, {}, sampleMovies)
};

export function getImage(path, type = 'backdrop') {
  if (!path) return '/placeholder-backdrop.svg';
  const base = type === 'poster' ? posterBase : imageBase;
  return `${base}${path}`;
}
