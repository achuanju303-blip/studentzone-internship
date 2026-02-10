import { useState } from "react";
import "../../styles/admin.css";

const AdminLogin = ({ onAdminLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // Empty check
    if (!username || !password) {
      setError("Username and password required");
      return;
    }

    // Dummy credentials
    if (username === "admin" && password === "admin123") {
      setError("");
      onAdminLogin(); // go to admin dashboard
    } else {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="page-center admin-login-bg">
      <div className="card admin-card form-card">
        <h2 className="center">Admin Login</h2>

        {error && <p className="error-text">{error}</p>}

        <label>Username</label>
        <input
          type="text"
          placeholder="Enter admin username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn dark-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="small-text muted center">
          *Only administrators are allowed
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;