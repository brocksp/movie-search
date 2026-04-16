import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import './App.css';

const API_KEY = '8d04480b';

// OMDB's search endpoint returns up to 10 results per page.
// We pass the query as the `s` parameter.
function buildUrl(query) {
  return `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`;
}

// A second OMDB call fetches the individual movie's imdbRating.
// The search endpoint (?s=) doesn't include ratings — only (?i=imdbID) does.
async function fetchRating(imdbID) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=none`
  );
  const data = await res.json();
  return data.imdbRating ?? 'N/A';
}

function App() {
  // --- State ---
  // `searchQuery` is the term we last searched for.
  // Keeping it separate from the input lets us re-trigger useEffect only
  // when the user actually clicks Search, not on every keystroke.
  const [searchQuery, setSearchQuery] = useState('');

  const [movies, setMovies]   = useState([]);   // array of movie objects
  const [loading, setLoading] = useState(false); // true while fetch is running
  const [error, setError]     = useState(null);  // error string or null

  // --- Side effect: fetch movies whenever searchQuery changes ---
  // useEffect runs AFTER the component renders.
  // The dependency array [searchQuery] means "only re-run when searchQuery changes".
  useEffect(() => {
    // If the query is empty (first render), do nothing.
    if (!searchQuery) return;

    // `async` functions can't be the direct callback of useEffect,
    // so we define one inside and call it immediately.
    async function fetchMovies() {
      setLoading(true);
      setError(null);
      setMovies([]);

      try {
        const res  = await fetch(buildUrl(searchQuery));
        const data = await res.json();

        if (data.Response === 'False') {
          // OMDB returns { Response: "False", Error: "Movie not found!" } on misses.
          setError(data.Error || 'No results found.');
          return;
        }

        // data.Search is the array of movies from the search endpoint.
        // We enrich each movie with its rating via a second fetch.
        // Promise.all runs all the rating fetches in parallel — much faster
        // than fetching one-by-one in a loop.
        const withRatings = await Promise.all(
          data.Search.map(async (movie) => {
            const imdbRating = await fetchRating(movie.imdbID);
            return { ...movie, imdbRating }; // spread operator merges the rating in
          })
        );

        setMovies(withRatings);
      } catch (err) {
        setError('Something went wrong. Check your connection and try again.');
      } finally {
        // `finally` runs whether the try succeeded or the catch fired.
        setLoading(false);
      }
    }

    fetchMovies();
  }, [searchQuery]); // <-- dependency array

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Movie Search</h1>
        {/* SearchBar calls this function when the user hits Search */}
        <SearchBar onSearch={setSearchQuery} />
      </header>

      <main className="app-main">
        <ResultsList movies={movies} loading={loading} error={error} />
      </main>
    </div>
  );
}

export default App;
