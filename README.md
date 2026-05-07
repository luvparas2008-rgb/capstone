# Deployed to vercel

[https://capstone-rho-eight.vercel.app/login](https://capstone-rho-eight.vercel.app/)

# StreamVault - Advanced Netflix Clone

Production-ready portfolio OTT UI built with React, Vite, Tailwind CSS, React Router, Axios, Framer Motion, React Player, and an optional Express/Mongoose backend.

## Features

- Netflix-inspired dark responsive UI
- Hero banner, sticky navbar, horizontal movie rows, and animated movie cards
- Categories grid with genre filtering and infinite scroll
- Watch page with React Player, play/pause/fullscreen controls, recommendations, and resume playback
- Profile switching with separate local watch history per profile
- Continue Watching row with progress bars
- Debounced live search
- Skeleton loading states
- Protected routes and local demo authentication
- My List saved titles
- TMDB integration with fallback sample data
- Optional JWT, Express, MongoDB backend structure

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

The app works without a TMDB key by using sample data. For live data, add your TMDB key:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

## Optional Backend

Set `MONGO_URI` and `JWT_SECRET` in `.env`, then run:

```bash
npm run server
```

The API starts at `http://localhost:5000`.

## Main Structure

```text
src/
  components/
    Banner.jsx
    MovieCard.jsx
    Navbar.jsx
    ProtectedRoute.jsx
    Row.jsx
    Skeleton.jsx
  context/
    AuthContext.jsx
    UserContext.jsx
  hooks/
    useDebounce.js
  pages/
    Categories.jsx
    Home.jsx
    Login.jsx
    MyList.jsx
    Profile.jsx
    Search.jsx
    Watch.jsx
  styles/
    index.css
  utils/
    api.js
    requests.js
    sampleMovies.js
    storage.js
server/
  index.js
  middleware/
  models/
  routes/
```

## Production Notes

- Replace local demo auth with Firebase or the included JWT backend.
- Store profile progress and My List in MongoDB for cross-device sync.
- Add TMDB attribution if deploying publicly.
- Use real licensed trailers or video assets for a commercial OTT product.
