import React, { useState, useEffect } from "react";
import { fetchMovies } from "../api";
import MovieCard from "../components/movies/MovieCard";

const Home = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch default movies on page load
  useEffect(() => {
    const loadDefaultMovies = async () => {
      setLoading(true);
      const data = await fetchMovies("romance"); // cozy, “lovable” default
      setMovies(data || []);
      setLoading(false);
    };
    loadDefaultMovies();
  }, []);

  // Real-time search with debounce
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (search.trim() !== "") {
        setLoading(true);
        const data = await fetchMovies(search);
        setMovies(data || []);
        setLoading(false);
      }
    }, 800);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  return (
    <div className="text-center container mt-5">
      <h1 className="text-pink fw-bold mb-4 display-4">💖 Lovable</h1>
      <p className="text-purple mb-4">
        Discover your next favorite movie, share your thoughts, and spread the love! 🎬
      </p>

      <input
        className="form-control w-50 mx-auto mb-4"
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          backgroundColor: "#ffeef2",
          border: "1px solid #ff85a2",
          color: "#4b2e83",
        }}
      />

      {loading && <p className="text-purple">Loading movies...</p>}

      <div className="row justify-content-center mt-3">
        {!loading && movies.length > 0 ? (
          movies.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.imdbID}>
              <MovieCard movie={movie} />
            </div>
          ))
        ) : (
          !loading && <p className="text-purple">No movies found. 💔</p>
        )}
      </div>
    </div>
  );
};

export default Home;
