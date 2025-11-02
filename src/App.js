import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Reviews from "./pages/Reviews";
import MovieDetail from "./components/movies/MovieDetail";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Login from "./pages/Login";

import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div
          className="App min-vh-100"
          style={{
            background: "linear-gradient(180deg, #fff0f6, #ffe3f0)",
            color: "#4b2e83",
          }}
        >
          <Navbar />

          <main className="container py-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
