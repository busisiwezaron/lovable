import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { signInWithGoogle, logout } from "../../firebase";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#000" }}>
      <div className="container">
        <Link className="navbar-brand text-warning fw-bold" to="/">🍿 PopcornHub</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/reviews">Reviews</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
            {user ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
                <li className="nav-item"><button className="btn btn-danger btn-sm ms-2" onClick={logout}>Logout</button></li>
              </>
            ) : (
              <li className="nav-item"><button className="btn btn-warning btn-sm ms-2" onClick={signInWithGoogle}>Sign In</button></li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
