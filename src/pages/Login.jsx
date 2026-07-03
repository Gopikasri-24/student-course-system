import { useState } from "react";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // 1. Check Admin Login
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("role", "admin");
      setPage("admin");
      return;
    }

    // 2. Check Student Login
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid Credentials. Make sure you sign up first!");
      return;
    }

    // 3. Save Student Session
    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("role", "student");
    
    setPage("student");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>🎓 Student Portal</h1>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p>Don't have an account?</p>

        <button onClick={() => setPage("signup")}>
          Sign Up
        </button>
      </div>
    </div>
  );
}