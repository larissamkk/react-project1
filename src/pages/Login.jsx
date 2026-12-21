import { useState } from "react";
import { Link, useNavigate } from "react-router";

function Login({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) =>
        u.email === form.email.toLowerCase() && u.password === form.password
    );

    if (!found) {
      setError("Wrong email or password.");
      return;
    }

    onAuth({ name: found.name, email: found.email });
    navigate("/");
  };

  return (
    <section className="auth">
      <div className="auth-box">
        <p className="eyebrow">Welcome Back</p>
        <h2>Log in</h2>
        <p className="section-text">Good to see you again.</p>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn">Log In</button>
        </form>

        <p className="auth-switch">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;