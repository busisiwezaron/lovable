import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => (
  <div
    className="card rounded-4 text-purple mb-3 shadow review-card"
    style={{
      background: "rgba(255,111,145,0.1)",
      border: "1px solid rgba(255,111,145,0.3)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease",
    }}
  >
    <img
      src={movie.Poster}
      className="card-img-top rounded-top-4"
      alt={movie.Title}
      style={{ height: "350px", objectFit: "cover" }}
    />
    <div className="card-body text-center">
      <h5 className="card-title text-pink">{movie.Title}</h5>
      <Link
        to={`/movie/${movie.imdbID}`}
        className="btn btn-outline-pink btn-sm"
        style={{ transition: "0.3s" }}
      >
        💖 View Details
      </Link>
    </div>
  </div>
);

export default MovieCard;
