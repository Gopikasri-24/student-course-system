import { useState } from "react";

export default function Signup({ setPage }) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    year: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSignup = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    users.push({
      id: Date.now(),
      ...user
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Registration Success");

    setPage("login");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>🎓 Student Portal</h1>

        <h2>Create Account</h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          name="department"
          placeholder="Department"
          onChange={handleChange}
        />

        <input
          name="year"
          placeholder="Year"
          onChange={handleChange}
        />

        <button
          onClick={handleSignup}
        >
          Register
        </button>

        <p>
          Already have an account?
        </p>

        <button
          onClick={() => setPage("login")}
        >
          Login
        </button>

      </div>
    </div>
  );
}