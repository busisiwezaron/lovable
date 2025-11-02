import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { signInWithGoogle, logout } from "../../firebase";

const Navbar = () => {
  const { user } = useAuth();

  const navLinkStyle = {
    color: "#4b2e83",
    padding: "0.4rem 0.8rem",
    borderRadius: "0.5rem",
    backgroundColor: "rgba(255, 182, 193, 0.3)", // always visible pinkish box
    textShadow: "1px 1px 2px rgba(255,255,255,0.5)",
    margin: "0 0.2rem",
    transition: "all 0.3s ease",
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = "rgba(255,111,145,0.6)";
    e.target.style.boxShadow = "0 2px 10px rgba(255,111,145,0.5)";
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = "rgba(255,182,193,0.3)";
    e.target.style.boxShadow = "none";
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        background: "linear-gradient(135deg, #ffe3f0, #ffeff8)",
        boxShadow: "0 3px 10px rgba(255, 111, 145, 0.3)",
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold"
          to="/"
          style={{
            color: "#4b2e83",
            fontSize: "1.5rem",
            textShadow: "1px 1px 3px rgba(255,255,255,0.7)",
          }}
        >
          💖 Lovable
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {["/", "/reviews", "/about"].map((path, idx) => {
              const labels = ["Home", "Reviews", "About"];
              return (
                <li className="nav-item" key={idx}>
                  <Link
                    className="nav-link"
                    to={path}
                    style={navLinkStyle}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {labels[idx]}
                  </Link>
                </li>
              );
            })}

            {user ? (
              <>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/profile"
                    style={navLinkStyle}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-pink btn-sm ms-2"
                    onClick={logout}
                    style={{
                      ...navLinkStyle,
                      color: "#fff",
                      backgroundColor: "#ff6f91",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "#ff85a2";
                      e.target.style.boxShadow = "0 4px 12px rgba(255,111,145,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "#ff6f91";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button
                  className="btn btn-pink btn-sm ms-2"
                  onClick={signInWithGoogle}
                  style={{
                    ...navLinkStyle,
                    color: "#fff",
                    backgroundColor: "#ff6f91",
                    border: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#ff85a2";
                    e.target.style.boxShadow = "0 4px 12px rgba(255,111,145,0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#ff6f91";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  Sign In
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
