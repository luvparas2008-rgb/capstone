export const sampleMovies = [
  {
    id: 823464,
    title: 'Godzilla x Kong: The New Empire',
    name: 'Godzilla x Kong: The New Empire',
    overview:
      'Two ancient titans collide with a hidden civilization, forcing unlikely allies to face a world-ending threat.',
    backdrop_path: '/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg',
    poster_path: '/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg',
    vote_average: 7.1,
    release_date: '2024-03-27',
    genre_ids: [28, 12, 878],
    media_type: 'movie'
  },
  {
    id: 693134,
    title: 'Dune: Part Two',
    name: 'Dune: Part Two',
    overview:
      'Paul Atreides joins Chani and the Fremen while seeking revenge against those who destroyed his family.',
    backdrop_path: '/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    poster_path: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    vote_average: 8.2,
    release_date: '2024-02-27',
    genre_ids: [878, 12],
    media_type: 'movie'
  },
  {
    id: 1011985,
    title: 'Kung Fu Panda 4',
    name: 'Kung Fu Panda 4',
    overview:
      'Po prepares to become the spiritual leader of the Valley of Peace and trains a new Dragon Warrior.',
    backdrop_path: '/kYgQzzjNis5jJalYtIHgrom0gOx.jpg',
    poster_path: '/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg',
    vote_average: 7,
    release_date: '2024-03-02',
    genre_ids: [16, 28, 35],
    media_type: 'movie'
  },
  {
    id: 872585,
    title: 'Oppenheimer',
    name: 'Oppenheimer',
    overview:
      'The story of J. Robert Oppenheimer and the creation of the atomic bomb during World War II.',
    backdrop_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    poster_path: '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    vote_average: 8.1,
    release_date: '2023-07-19',
    genre_ids: [18, 36],
    media_type: 'movie'
  },
  {
    id: 940721,
    title: 'Godzilla Minus One',
    name: 'Godzilla Minus One',
    overview:
      'Postwar Japan faces a new crisis when a massive creature rises from the sea.',
    backdrop_path: '/fY3lD0jM5AoHJMunjGWqJ0hRteI.jpg',
    poster_path: '/hkxxMIGaiCTmrEArK7J56JTKUlB.jpg',
    vote_average: 7.7,
    release_date: '2023-11-03',
    genre_ids: [28, 27, 878],
    media_type: 'movie'
  },
  {
    id: 558449,
    title: 'Gladiator II',
    name: 'Gladiator II',
    overview:
      'Years after witnessing Maximus die, Lucius is forced to enter the Colosseum and reclaim honor for Rome.',
    backdrop_path: '/euYIwmwkmz95mnXvufEmbL6ovhZ.jpg',
    poster_path: '/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg',
    vote_average: 6.8,
    release_date: '2024-11-13',
    genre_ids: [28, 18, 12],
    media_type: 'movie'
  },
  {
    id: 1022789,
    title: 'Inside Out 2',
    name: 'Inside Out 2',
    overview:
      'Riley enters her teenage years as new emotions arrive and change the headquarters inside her mind.',
    backdrop_path: '/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg',
    poster_path: '/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',
    vote_average: 7.6,
    release_date: '2024-06-11',
    genre_ids: [16, 35, 18],
    media_type: 'movie'
  },
  {
    id: 519182,
    title: 'Despicable Me 4',
    name: 'Despicable Me 4',
    overview:
      'Gru and his family face a glamorous new nemesis while welcoming a mischievous new member.',
    backdrop_path: '/lgkPzcOSnTvjeMnuFzozRO5HHw1.jpg',
    poster_path: '/wWba3TaojhK7NdycRhoQpsG0FaH.jpg',
    vote_average: 7.1,
    release_date: '2024-06-20',
    genre_ids: [16, 35, 10751],
    media_type: 'movie'
  }
];

export const sampleByGenre = (genreId) =>
  sampleMovies.filter((movie) => !genreId || movie.genre_ids?.includes(Number(genreId)));
