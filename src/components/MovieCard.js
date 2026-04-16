import './MovieCard.css';

// OMDB returns a "N/A" string when data is missing, so we need a fallback image.
const PLACEHOLDER = 'https://via.placeholder.com/300x445?text=No+Poster';

// MovieCard receives a single `movie` prop — one item from the OMDB search array.
// The shape looks like: { Title, Year, imdbID, Type, Poster, imdbRating }
function MovieCard({ movie }) {
  const posterSrc = movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER;

  return (
    <div className="movie-card">
      <div className="movie-poster-wrapper">
        <img
          src={posterSrc}
          alt={`${movie.Title} poster`}
          className="movie-poster"
        />
        {/* The rating badge sits in the top-right corner via absolute positioning */}
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <span className="movie-rating">★ {movie.imdbRating}</span>
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
