import React, { useState, useEffect } from "react";
import { fetchMovies } from "../api";
import MovieCard from "../components/movies/MovieCard";

const Home = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch default movies when page loads
  useEffect(() => {
    const loadDefaultMovies = async () => {
      setLoading(true);
      const data = await fetchMovies("avengers"); // You can replace with any keyword
      setMovies(data || []);
      setLoading(false);
    };
    loadDefaultMovies();
  }, []);

  // Real-time search
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (search.trim() !== "") {
        setLoading(true);
        const data = await fetchMovies(search);
        setMovies(data || []);
        setLoading(false);
      }
    }, 800); // waits 800ms after typing stops

    return () => clearTimeout(delayDebounce);
  }, [search]);

  return (
    <div className="text-center container mt-4">
      <h1 className="text-warning fw-bold mb-4">🍿 PopcornHub</h1>

      <input
        className="form-control w-50 mx-auto mb-4"
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p className="text-light">Loading movies...</p>}

      <div className="row justify-content-center">
        {!loading && movies.length > 0 ? (
          movies.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.imdbID}>
              <MovieCard movie={movie} />
            </div>
          ))
        ) : (
          !loading && <p className="text-secondary">No movies found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
