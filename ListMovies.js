import React, { useEffect, useState } from "react";
import "./App.css";

function ListMovies() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
      })
      .catch((err) => console.log(err));
  }, []);

  if (selectedMovie) {
    return (
      <div className="container">
        <button onClick={() => setSelectedMovie(null)}>
          Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => {
          if (key === "release_date" && value) {
            value = new Date(value).toLocaleDateString();
          }

          if (key === "runtime" && value) {
            value = `${value} minutes`;
          }

          return (
            <p key={key}>
              <strong>{key}:</strong> {String(value)}
            </p>
          );
        })}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="card"
            onClick={() => setSelectedMovie(movie)}
          >
            <h3>{movie.title}</h3>

            <p>{movie.tagline}</p>

            <p>
              Rating: {movie.vote_average}/10
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListMovies;