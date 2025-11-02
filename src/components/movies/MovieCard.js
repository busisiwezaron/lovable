import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => (
  <div className="card bg-dark text-light border-warning">
    <img src={movie.Poster} className="card-img-top" alt={movie.Title} />
    <div className="card-body">
      <h5 className="card-title text-warning">{movie.Title}</h5>
      <Link to={`/movie/${movie.imdbID}`} className="btn btn-danger btn-sm">View Details</Link>
    </div>
  </div>
);
export default MovieCard;
