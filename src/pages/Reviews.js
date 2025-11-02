import React, { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Real-time Firestore listener, sorted by rating first, then newest
    const q = query(collection(db, "reviews"), orderBy("rating", "desc"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(fetched);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-warning text-center mb-5 display-5 fw-bold">
        🌟 Top Reviews
      </h2>

      {reviews.length === 0 ? (
        <p className="text-center text-secondary">No reviews yet. Be the first to share your thoughts!</p>
      ) : (
        <div className="row justify-content-center">
          {reviews.map((r) => (
            <div key={r.id} className="col-md-4 mb-4">
              <div
                className="review-card p-4 rounded-4 text-light position-relative"
                style={{
                  background: "rgba(255,23,68,0.1)",
                  border: "1px solid rgba(255,23,68,0.3)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                {/* Top badge for highest rating */}
                {r.rating >= 5 && (
                  <span
                    className="badge bg-warning text-dark position-absolute"
                    style={{ top: "10px", right: "10px" }}
                  >
                    🔥 Top Rated
                  </span>
                )}

                <div className="d-flex align-items-center mb-2">
                  {r.userPhoto && (
                    <img
                      src={r.userPhoto}
                      alt={r.user}
                      className="rounded-circle me-2"
                      width="45"
                      height="45"
                    />
                  )}
                  <strong className="text-warning">{r.user}</strong>
                </div>

                <p className="mb-1">⭐ {r.rating}</p>
                <p className="mb-2 fst-italic">"{r.text}"</p>
                {r.genre && <small className="text-secondary">🎬 {r.genre}</small>}
                {r.movieTitle && <p className="text-warning mt-2"><strong>{r.movieTitle}</strong></p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reviews;
