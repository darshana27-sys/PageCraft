
import { useState } from "react";
import "../styles/Login.css";
import BrandLogo from "../components/BrandLogo";
import API_BASE_URL from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.location.href = "/dashboard";
    } catch (error) {
      setMessage("Cannot connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="auth-page login-page">
<div className="login-wrapper">

    <div className="login-brand">
  <BrandLogo size="lg" />
</div>

    <h1 className="login-title">Welcome back</h1>
    <p className="login-subtitle">
      Sign in to your Pagecraft account
    </p>

    <div className="login-card">
        <form onSubmit={handleLogin}>
          <div className="login-form-group">
  <label>Email address</label>
  <input
    type="email"
    placeholder="alex@example.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />
</div>

<div className="login-form-group">
  <label>Password</label>
  <input
    type="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />
</div>

          {message && <p className="login-message">{message}</p>}

          <button className="login-submit" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="login-footer">
          Don't have an account?{" "}
          <a href="/register">Create One</a>
        </p>
    </div>
 </div>
</div>

);
}

export default Login;
