import { useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [error, setError] = useState("");

  const login = async () => {
    try {
      setError("");

      const response = await axios.post(
        "https://mini-erp-crm-ppjp.onrender.com/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );
      setLoggedIn(true);

    } catch (error) {
      setError("Invalid email or password");
    }
  };

  if (loggedIn) {
  return <Dashboard />;
}

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-logo">
          MINI ERP
        </div>

        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Sign in to your ERP dashboard
        </p>

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button
          className="login-button"
          onClick={login}
        >
          Sign In
        </button>

        <p className="login-footer">
          Mini ERP & CRM Operations Portal
        </p>

      </div>

    </div>
  );
}

export default App;