import React from "react";
import "./Login.css";

const Login: React.FC = () => {
  return (
    <div>
      <div className="header"></div>
      <h1 className="header-title">Marketplace</h1>

      <div className="login-container">
        <div className="login-box">
          <h2>Login</h2>
          <form>
            <input type="text" placeholder="Username" required />
            <input type="password" placeholder="Password" required />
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
