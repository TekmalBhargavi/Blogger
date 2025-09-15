import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const nav = useNavigate();
  const [error, setError] = useState("");

  const handle = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Username required");
      return;
    }
    login(username.trim());
    nav("/");
  };

  return (
    <div className="d-flex justify-content-center">
      <form className="card p-4 w-50" onSubmit={handle}>
        <h3 className="mb-3">Mock Login</h3>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input value={username} onChange={(e) => { setUsername(e.target.value); setError(""); }} className="form-control" />
          {error && <small className="text-danger">{error}</small>}
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
