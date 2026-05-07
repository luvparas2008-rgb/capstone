export const requests = {
  trending: '/trending/movie/week',
  topRated: '/movie/top_rated',
  originals: '/discover/tv?with_networks=213',
  action: '/discover/movie?with_genres=28',
  comedy: '/discover/movie?with_genres=35',
  horror: '/discover/movie?with_genres=27',
  romance: '/discover/movie?with_genres=10749',
  documentaries: '/discover/movie?with_genres=99',
  genres: '/genre/movie/list',
  search: '/search/movie'
};

export const genreMap = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' }
];
