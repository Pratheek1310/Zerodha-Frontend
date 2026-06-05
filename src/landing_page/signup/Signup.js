import React from "react";
import "./Signup.css";

function Signup() {
  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        
        {/* Left Section */}
        <div className="left">
          <img
            src="https://zerodha.com/static/images/landing.png"
            alt="illustration"
          />
        </div>

        {/* Right Section */}
        <div className="right">
          <div className="form-box">
            <h1>Signup</h1>
            <p>Open your free account</p>

            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="tel" placeholder="Mobile Number" />
            <input type="password" placeholder="Password" />

            <button>Sign up</button>

            <p className="login-text">
              Already have an account? <span>Login</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;