import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand" to="/">BlogPlatform</Link>
        <div className="d-flex">
          <button className="btn btn-outline-secondary me-2" onClick={toggle}>
            {theme === "light" ? "Dark" : "Light"} Mode
          </button>
          {user ? (
            <>
              <Link to="/create" className="btn btn-primary me-2">Create</Link>
              <Link to="/profile" className="btn btn-outline-primary me-2">{user.username}</Link>
              <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn btn-success">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
