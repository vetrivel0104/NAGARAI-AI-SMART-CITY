
import { useState } from "react";
import {
  BrainCircuit,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Globe
} from "lucide-react";

import "./Login.css";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // Demo login only. Real authentication will be added later.
    onLogin();
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <BrainCircuit size={35} />
        </div>

        <h1>NAGARAI</h1>
        <p className="login-subtitle">
          AI-Powered Smart City System
        </p>

        <h2>Welcome Back</h2>
        <p className="login-description">
          Login to access your Smart City Dashboard
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input">
            <Lock size={19} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <div className="forgot-password">
            <span>Forgot Password?</span>
          </div>

          <button type="submit" className="login-button">
            Login <ArrowRight size={19} />
          </button>

        </form>

        <div className="login-divider">
          <span>OR CONTINUE WITH</span>
        </div>

        <button
          type="button"
          className="google-login-button"
          onClick={() => alert("Google Authentication will be connected next")}
        >
          <Globe size={20} />
          Login with Google
        </button>

        <p className="signup-text">
          Don't have an account? <span>Create Account</span>
        </p>

        <p className="login-footer">
          © 2026 NAGARAI Smart City
        </p>

      </div>
    </div>
  );
}

export default Login;
