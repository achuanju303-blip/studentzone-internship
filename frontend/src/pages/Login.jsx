import { useState } from "react";

const Login = ({ onLogin, goToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password || !role) {
      setError("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const matchedUser = users.find(
      (u) =>
        u.email === email &&
        u.password === password &&
        u.role === role
    );

    if (!matchedUser) {
      setError("Invalid credentials");
      return;
    }

    setError("");
    onLogin(role);
  };

  return (
    <div className="auth-page login-bg">
      <div className="card form-card">
        <h2>Login</h2>

        {error && <p className="error-text">{error}</p>}

        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
        </select>

        <button className="btn" onClick={handleLogin}>
          Login
        </button>

        <p className="muted" style={{ marginTop: "16px" }}>
          Don’t have an account?{" "}
          <span className="link" onClick={goToRegister}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;