import React from "react";
import "./CreateAccount.css";

const CreateAccount: React.FC = () => {
  return (
    <div>
      <div className="header"></div>
      <h1 className="header-title">Marketplace</h1>
      <div className="create-container">
        <div className="create-box">
          <h2>Create Account</h2>
          <form>
            <input type="text" placeholder="Username" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <input type="password" placeholder="Confirm Password" required />
            <button type="submit">Create Account</button>
          </form>
          <p className="signup-text">
            Already have an account? <a href="/">Log in here!</a>
          </p>
        </div>
      </div>
      <div className="footer">
        <h2 className="footer-title">CSE 2102 Fall 2025 Team 21</h2>
      </div>
    </div>
  );
};

export default CreateAccount;
