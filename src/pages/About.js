import React from "react";
import { FaFilm, FaStar, FaUsers } from "react-icons/fa";

const About = () => {
  return (
    <div
      className="about-page text-center p-5"
      style={{
        background: "linear-gradient(135deg, #ffeef2, #ffd6e0)",
        minHeight: "80vh",
      }}
    >
      <h2 className="text-pink mb-4 display-5 fw-bold">
        💖 Lovable
      </h2>
      <p className="lead mb-5 text-purple">
        Lovable is your heartwarming movie hub! Discover movies, share your reviews,
        and connect with friends in a friendly, cozy community. Powered by the OMDb API and Firebase for real-time reviews.
      </p>

      <div className="row justify-content-center mt-4">
        <div className="col-md-3 mb-4">
          <div
            className="feature-card p-4 rounded-4 shadow text-purple"
            style={{ backgroundColor: "rgba(255, 111, 145, 0.1)" }}
          >
            <FaFilm size={40} className="mb-3" />
            <h5>Explore Movies</h5>
            <p>Find your next favorite movie and enjoy a cozy watchlist.</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div
            className="feature-card p-4 rounded-4 shadow text-purple"
            style={{ backgroundColor: "rgba(255, 111, 145, 0.1)" }}
          >
            <FaStar size={40} className="mb-3" />
            <h5>Rate & Review</h5>
            <p>Share your thoughts and spread the love for movies you adore.</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div
            className="feature-card p-4 rounded-4 shadow text-purple"
            style={{ backgroundColor: "rgba(255, 111, 145, 0.1)" }}
          >
            <FaUsers size={40} className="mb-3" />
            <h5>Connect & Share</h5>
            <p>Engage with friends and movie lovers, and celebrate shared favorites!</p>
          </div>
        </div>
      </div>

      <p className="mt-5 fst-italic text-purple">
        🎬 “Movies bring hearts together, and Lovable brings movie lovers closer.”
      </p>
    </div>
  );
};

export default About;
