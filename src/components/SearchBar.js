import { useState } from 'react';
import './SearchBar.css';

// SearchBar receives one prop: onSearch, which is a function defined in App.js.
// When the user clicks Search (or presses Enter), we call that function with the
// current query string. SearchBar never fetches data itself — it just tells its
// parent "the user wants to search for THIS".
function SearchBar({ onSearch }) {
  // useState gives us a piece of state called `query` and a setter `setQuery`.
  // React re-renders this component whenever setQuery is called.
  const [query, setQuery] = useState('');

  function handleSubmit(e) {
    // Prevent the browser's default form behaviour (page reload).
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSearch(trimmed); // bubble the value up to App.js
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Search for a movie…"
        value={query}
        // Every keystroke updates `query` so the input stays in sync with state.
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="search-btn">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
