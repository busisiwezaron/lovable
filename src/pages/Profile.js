import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

const Profile = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ total: 0, avg: 0, favoriteGenre: "N/A" });

  useEffect(() => {
    const fetchReviews = async () => {
      if (!user) return;
      const q = query(collection(db, "reviews"), where("userId", "==", user.uid));
      const snapshot = await getDocs(q);
      const userReviews = snapshot.docs.map(doc => doc.data());
      setReviews(userReviews);

      if (userReviews.length > 0) {
        const avg =
          userReviews.reduce((acc, r) => acc + (r.rating || 0), 0) /
          userReviews.length;

        const genreCount = {};
        userReviews.forEach(r => {
          genreCount[r.genre] = (genreCount[r.genre] || 0) + 1;
        });
        const favoriteGenre =
          Object.keys(genreCount).length > 0
            ? Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0][0]
            : "N/A";

        setStats({
          total: userReviews.length,
          avg: avg.toFixed(1),
          favoriteGenre,
        });
      }
    };
    fetchReviews();
  }, [user]);

  const getBadge = (total) => {
    if (total >= 20) return "💖 Cinema Legend";
    if (total >= 10) return "🎬 Film Critic";
    if (total >= 5) return "🍿 Movie Buff";
    if (total >= 1) return "⭐ Popcorn Rookie";
    return "🌟 New Explorer";
  };

  return (
    <div className="container text-center mt-5">
      {user ? (
        <div
          className="profile-card p-4 rounded-4 mx-auto text-purple"
          style={{
            background: "linear-gradient(135deg, #ffeef2, #ffd6e0)",
            maxWidth: "500px",
            boxShadow: "0 0 25px rgba(255,111,145,0.5)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}
        >
          <img
            src={user.photoURL}
            alt="profile"
            className="rounded-circle mb-3 border border-3 border-pink"
            width="120"
          />
          <h3 className="fw-bold text-pink">{user.displayName}</h3>
          <p className="mb-2">{user.email}</p>

          <div className="stats mt-4 text-purple">
            <p><strong>Total Reviews:</strong> {stats.total}</p>
            <p><strong>Average Rating:</strong> ⭐ {stats.avg}</p>
            <p><strong>Favorite Genre:</strong> 🎬 {stats.favoriteGenre}</p>
            <p className="mt-3"><strong>Badge:</strong> {getBadge(stats.total)}</p>
          </div>

          <div className="mt-4">
            <button
              className="btn btn-outline-pink px-4"
              onClick={() =>
                navigator.share
                  ? navigator.share({
                      title: "Lovable Profile",
                      text: `Check out my Lovable profile — I’m a ${getBadge(stats.total)}!`,
                      url: window.location.href,
                    })
                  : alert("Sharing not supported on this device.")
              }
            >
              🔗 Share Profile
            </button>
          </div>
        </div>
      ) : (
        <p className="text-purple">You need to sign in to view your profile.</p>
      )}
    </div>
  );
};

export default Profile;
