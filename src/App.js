import React, { useState } from "react";
import { Add } from "iconsax-reactjs";
import "./App.css";
import initialMovies from "./movies";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const addMovie = (movie) => {
    setMovies([...movies, { ...movie, id: Date.now() }]);
    setShowForm(false);
  };

  // movies whose title contains the search text and with at least the chosen rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.trim().toLowerCase()) && movie.rating >= ratingFilter
  );

  return (
    <div className="App">
      <header className="header">
        <div>
          <h1 className="site-title">Ciné-club</h1>
          <p className="site-subtitle">My favorite old movies. All the posters are in the public domain.</p>
        </div>
        {!showForm && (
          <button className="button" onClick={() => setShowForm(true)}>
            <Add size={20} color="currentColor" variant="Linear" />
            Add a movie
          </button>
        )}
      </header>

      {showForm && <AddMovie onAdd={addMovie} onCancel={() => setShowForm(false)} />}

      <Filter
        title={titleFilter}
        rating={ratingFilter}
        onTitleChange={setTitleFilter}
        onRatingChange={setRatingFilter}
      />

      <p className="count">
        {filteredMovies.length} {filteredMovies.length === 1 ? "movie" : "movies"}
      </p>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
