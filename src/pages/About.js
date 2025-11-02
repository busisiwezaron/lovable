import React from "react";
import { FaFilm, FaStar, FaUsers } from "react-icons/fa";

const About = () => {
  return (
    <div
      className="about-page text-center text-light p-5"
      style={{
        background: "linear-gradient(135deg, #111, #1a1a1a)",
        minHeight: "80vh",
      }}
    >
      <h2 className="text-warning mb-4 display-5 fw-bold">
        🍿 PopcornHub
      </h2>
      <p className="lead mb-5">
        Dive into the world of movies! Discover, review, and share your favorite films with a
        community of film lovers. Powered by the OMDb API and Firebase for real-time reviews.
      </p>

      <div className="row justify-content-center mt-4">
        <div className="col-md-3 mb-4">
          <div className="feature-card p-4 rounded-4 shadow text-warning" style={{backgroundColor: "rgba(255,23,68,0.1)"}}>
            <FaFilm size={40} className="mb-3" />
            <h5>Explore Movies</h5>
            <p>Search and find any movie from the OMDb database with ease.</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="feature-card p-4 rounded-4 shadow text-warning" style={{backgroundColor: "rgba(255,23,68,0.1)"}}>
            <FaStar size={40} className="mb-3" />
            <h5>Rate & Review</h5>
            <p>Share your thoughts and ratings, and read reviews from the community.</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="feature-card p-4 rounded-4 shadow text-warning" style={{backgroundColor: "rgba(255,23,68,0.1)"}}>
            <FaUsers size={40} className="mb-3" />
            <h5>Connect & Share</h5>
            <p>Engage with other movie enthusiasts and show off your cine-badges.</p>
          </div>
        </div>
      </div>

      <p className="mt-5 fst-italic text-secondary">
        🎬 “Movies bring people together, and PopcornHub brings the movie lovers together.”
      </p>
    </div>
  );
};

export default About;
