import { useState } from "react";
import { Link, useNavigate } from "react-router";

function SignUp({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.some((u) => u.email === form.email.toLowerCase());
    if (exists) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      name: form.name,
      email: form.email.toLowerCase(),
      password: form.password,
    };
    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    onAuth({ name: newUser.name, email: newUser.email });
    navigate("/");
  };

  return (
    <section className="auth">
      <div className="auth-box">
        <p className="eyebrow">Join Us</p>
        <h2>Create your account</h2>
        <p className="section-text">
          Save your favorites and get early access to new collections.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
          />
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
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirm"
            placeholder="Confirm password"
            value={form.confirm}
            onChange={handleChange}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn">Sign Up</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
}

export default SignUp;