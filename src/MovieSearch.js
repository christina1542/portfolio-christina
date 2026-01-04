import React, { useState } from "react";

export const MovieSearch = () => {
  const moviesData = [
    {
      title: "Inception",
      year: 2010,
      genre: "Sci-Fi",
      rating: "8.8"
    },
    {
      title: "Interstellar",
      year: 2014,
      genre: "Sci-Fi",
      rating: "8.6"
    },
    {
      title: "The Dark Knight",
      year: 2008,
      genre: "Action",
      rating: "9.0"
    },
    {
      title: "Titanic",
      year: 1997,
      genre: "Romance",
      rating: "7.8"
    }
  ];

  const [search, setSearch] = useState("");

  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2> Movie Search App</h2>

      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredMovies.length === 0 && <p>No movies found</p>}

      {filteredMovies.map((movie, index) => (
        <div className="card" key={index}>
          <h3>{movie.title}</h3>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Rating:</strong>  {movie.rating}</p>
        </div>
      ))}
    </div>
  );
};

export default MovieSearch;
