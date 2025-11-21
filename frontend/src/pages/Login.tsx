import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login: React.FC = () => {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username_or_email: usernameOrEmail, password }),
    });
    const data = await res.json();

    if (res.ok) {
      //no popup, just log in, unlike the create account page.
      sessionStorage.setItem("user", JSON.stringify({ 
        id: data.user_id, 
        username: data.username
      }));      navigate("/home"); // or window.location.href = "/home"
      navigate("/home"); // or window.location.href = "/home"
    } else {
      alert(data.error || "Login failed"); // keep error alerts
    }
  } catch {
    alert("Network error, please try again");
  }
};

  return (
    <div>
      <div className="header"></div>
      <h1 className="header-title">Marketplace</h1>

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
            New here? <a href="/createaccount">Create an account here!</a>
          </p>
        </div>
      </div>

      <div className="footer">
        <h2 className="footer-title">CSE 2102 Fall 2025 Team 21</h2>
      </div>
    </div>
  );
};

export default Login;
