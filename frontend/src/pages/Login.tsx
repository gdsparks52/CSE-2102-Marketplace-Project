import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const Login: React.FC = () => {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Attempting login...");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username_or_email: usernameOrEmail, password }),
      });

      const data = await res.json();
      console.log("Server Response:", res.status, data);

      if (res.ok) {
        login({
          uid: data.uid,
          username: data.username,
          verified: data.verified,
        });

        setTimeout(() => {
          navigate("/home");
        }, 100);
      } else {
        alert("Server Error: " + (data.error || "Unknown Error"));
      }
    } catch (err) {
      console.error("Network Error:", err);
      alert("Network Connection Error");
    }
  };

  return (
    <div className="login-page">
      {/* NEW HEADER LOOK BUT SAME STRUCTURE */}
      <div className="header"></div>
      <h1 className="header-title">Marketplace</h1>

      {/* SAME HTML STRUCTURE FROM ORIGINAL */}
      <div className="login-container">
        <div className="login-box">
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username or Email"
              required
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Sign In</button>
          </form>

          <p className="signup-text">
            New here? <Link to="/createaccount">Create an account here!</Link>
          </p>
        </div>
      </div>

      {/* NEW FOOTER LOOK BUT SAME STRUCTURE */}
      <div className="footer">
        <h2 className="footer-title">CSE 2102 Fall 2025 Team 21</h2>
      </div>
    </div>
  );
};

export default Login;
