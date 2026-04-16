import MovieCard from './MovieCard';
import './ResultsList.css';

// ResultsList receives three props from App.js:
//   movies  — array of movie objects (may be empty)
//   loading — boolean, true while the fetch is in-flight
//   error   — string with an error message, or null
function ResultsList({ movies, loading, error }) {
  // Show a spinner while we wait for the API response.
  if (loading) {
    return <p className="status-message">Searching…</p>;
  }

  // Show the error if something went wrong.
  if (error) {
    return <p className="status-message error">{error}</p>;
  }

  // Show a friendly message before the user has searched yet.
  if (movies.length === 0) {
    return <p className="status-message">Type a movie name above and hit Search.</p>;
  }

  return (
    // The CSS grid lives on this container; the cards flow into it automatically.
    <div className="results-grid">
      {movies.map((movie) => (
        // Each child in a list needs a unique `key` so React can track it.
        // imdbID is perfect — it's guaranteed unique by OMDB.
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default ResultsList;
