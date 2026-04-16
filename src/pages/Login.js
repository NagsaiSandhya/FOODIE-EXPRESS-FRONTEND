import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";
import toast from "react-hot-toast";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ FIXED ROLE LOGIC
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await API.post("/auth/login", form);
      login(data);

      toast.success(`Welcome back, ${data.name}! 👋`);

      // 🔥 FIXED: restaurant → client
      if (data.role === "admin") {
        navigate("/admin");
      } else if (data.role === "client") {
        navigate("/client"); // ✅ dashboard
      } else {
        navigate("/menu");
      }

    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🍔</div>
        <h2 className="auth-title">Welcome Back!</h2>
        <p className="auth-subtitle">Login to order your favourite food</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button
            className="btn btn-primary btn-block"
            type="submit"
            disabled={loading}
            style={{ marginTop: 8 }}
          >
            {loading ? "Logging in..." : "Login →"}
          </button>
        </form>

        <hr className="divider" />
        <div
          style={{
            textAlign: "center",
            color: "#6b7280",
            fontSize: 14,
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{ color: "#FF6B2C", fontWeight: 600 }}
          >
            Sign Up
          </Link>
        </div>

        <div
          style={{
            marginTop: 20,
            background: "#f9fafb",
            borderRadius: 10,
            padding: 14,
            fontSize: 13,
            color: "#6b7280",
          }}
        >
          <strong>Demo credentials:</strong>
          <br />
          Admin: admin@food.com / admin123
          <br />
          User: john@example.com / user123
        </div>
      </div>
    </div>
  );
};

export default Login;
