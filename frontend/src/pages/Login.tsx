import React from "react";
import "./Login.css";

const Login: React.FC = () => { //Login page component
  return (
    <div>
      <div className="header"></div> {/*Header div for styling*/}
      <h1 className="header-title">Marketplace</h1> {/*Header title*/}

      <div className="login-container">
        <div className="login-box">
          <h2>Login</h2>
          <form>
            <input type="text" placeholder="Username" required /> {/*Username input field*/}
            <input type="password" placeholder="Password" required /> {/*Password input field*/}
            <button type="submit">Sign In</button> {/*Sign In button*/}
          </form>
          <p className="signup-text">
            New here? <a href="/createaccount">Create an account here!</a> {/*Signup link*/}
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
