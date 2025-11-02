import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieDetail } from "../../api";
import { useAuth } from "../../contexts/AuthContext";
import { db } from "../../firebase";
import {
  addDoc,
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

const MovieDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState("");
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);

  useEffect(() => {
    fetchMovieDetail(id).then(setMovie);
  }, [id]);

  useEffect(() => {
    const q = query(collection(db, "reviews"), where("movieId", "==", id));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setReviews(fetched);
    });
    return () => unsubscribe();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("You must be signed in to review.");

    if (editingReview) {
      const ref = doc(db, "reviews", editingReview.id);
      await updateDoc(ref, {
        text: reviewText,
        rating: Number(rating),
        updatedAt: serverTimestamp(),
      });
      setEditingReview(null);
    } else {
      await addDoc(collection(db, "reviews"), {
        movieId: id,
        movieTitle: movie.Title,
        genre: movie.Genre?.split(",")[0] || "Unknown",
        userId: user.uid,
        user: user.displayName,
        userPhoto: user.photoURL,
        text: reviewText,
        rating: Number(rating),
        createdAt: serverTimestamp(),
      });
    }

    setReviewText("");
    setRating("");
  };

  const handleDelete = async (reviewId) => {
    if (window.confirm("Delete this review?")) {
      await deleteDoc(doc(db, "reviews", reviewId));
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review);
    setReviewText(review.text);
    setRating(review.rating);
  };

  if (!movie) return <p>Loading movie details...</p>;

  return (
    <div className="container my-5 text-center">
      <div
        className="movie-detail p-4 rounded-4 mx-auto shadow-lg"
        style={{
          background: "linear-gradient(135deg, #ffeff8, #ffe3f0)",
          maxWidth: "700px",
        }}
      >
        <h2 className="text-pink fw-bold mb-3">{movie.Title}</h2>
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="img-fluid mb-3 rounded shadow"
          style={{ width: "250px" }}
        />
        <p>{movie.Plot}</p>
        <p>
          <strong>Genre:</strong> 🎬 {movie.Genre}
        </p>
        <p>
          <strong>Year:</strong> 🗓️ {movie.Year}
        </p>

        {user ? (
          <form onSubmit={handleSubmit} className="my-4 text-start">
            <textarea
              className="form-control mb-2"
              placeholder="Write your review... 💌"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              required
              style={{
                backgroundColor: "rgba(255,111,145,0.1)",
                border: "1px solid #ff6f91",
                color: "#4b2e83",
              }}
            />
            <select
              className="form-select mb-3"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
              style={{
                backgroundColor: "rgba(255,111,145,0.1)",
                border: "1px solid #ff6f91",
                color: "#4b2e83",
              }}
            >
              <option value="">Rate this movie</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {`⭐`.repeat(n)} ({n})
                </option>
              ))}
            </select>

            <button
              className="btn btn-pink me-2"
              type="submit"
              style={{ backgroundColor: "#ff6f91", color: "#fff" }}
            >
              {editingReview ? "Update Review" : "Submit Review"}
            </button>
            {editingReview && (
              <button
                className="btn btn-outline-purple"
                type="button"
                onClick={() => {
                  setEditingReview(null);
                  setReviewText("");
                  setRating("");
                }}
                style={{ borderColor: "#4b2e83", color: "#4b2e83" }}
              >
                Cancel
              </button>
            )}
          </form>
        ) : (
          <p className="text-purple">
            Sign in with Google to add a review. 💖
          </p>
        )}

        <h4 className="text-pink mt-4 mb-3">User Reviews</h4>
        {reviews.length > 0 ? (
          <div className="text-start">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="review-card p-3 mb-3 rounded-3"
                style={{
                  backgroundColor: "rgba(255,111,145,0.15)",
                  border: "1px solid rgba(255,111,145,0.3)",
                }}
              >
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <div className="d-flex align-items-center gap-2">
                    {r.userPhoto && (
                      <img
                        src={r.userPhoto}
                        alt={r.user}
                        className="rounded-circle"
                        width="35"
                        height="35"
                      />
                    )}
                    <strong className="text-purple">{r.user}</strong>
                  </div>
                  <span>⭐ {r.rating}</span>
                </div>
                <p className="mb-2 fst-italic">"{r.text}"</p>
                {user && r.userId === user.uid && (
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-purple btn-sm"
                      onClick={() => handleEdit(r)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-outline-pink btn-sm"
                      onClick={() => handleDelete(r.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-purple">
            No reviews yet. Be the first to spread the love! 💖
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
