import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Home.css"; 

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="hero-nav">
      <div className="logo">HAND-VOICE</div>

      <nav>
        <NavLink
          to="/"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Home
        </NavLink>

        <NavLink
          to="/video"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Video Streaming
        </NavLink>

        <NavLink
          to="/gloves"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Smart Gloves
        </NavLink>
      </nav>

      <button
        className="btn-signin"
        onClick={() => navigate("/login")}
      >
        Sign in
      </button>
    </header>
  );
};

export default Navbar;
