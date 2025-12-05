import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateAccount.css";

const CreateAccount: React.FC = () => {
  const [username, setUsername] = useState(""); /*Form fields*/
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => { /*Account creation*/
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const res = await fetch("http://localhost:5000/create-account", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Account created successfully");
      navigate("/"); /*Redirect to login*/
    } else {
      alert(data.error);
    }
  };

  return (
    <div>
      {/* Header bar */}
      <div className="header"></div>
      <h1 className="header-title">Marketplace</h1>

      {/* Main content */}
      <div className="create-container">
        <div className="create-box">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}> {/*Account creation form*/}
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              placeholder="Username"
              required
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              required
            />

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              required
            />

            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm Password"
              required
            />

            <button type="submit">Create Account</button>
          </form>

          <p className="signup-text">
            Already have an account? <a href="/">Log in here!</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <h2 className="footer-title">CSE 2102 Fall 2025 Team 21</h2>
      </div>
    </div>
  );
};

export default CreateAccount;
