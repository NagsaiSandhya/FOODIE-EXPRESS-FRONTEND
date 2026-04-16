import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";
import toast from "react-hot-toast";

const Register = () => {
  // ✅ UPDATED: role = client support
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    phone: "",
    role: "user"
  });

  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => 
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6)
      return toast.error("Password must be at least 6 characters");

    setLoading(true);

    try {
      const { data } = await API.post("/auth/register", form);
      login(data);

      // ✅ FIXED: restaurant → client
      toast.success(
        form.role === "client"
          ? `Welcome Client, ${data.name}! 🍽️`
          : `Welcome to FoodieExpress, ${data.name}! 🎉`
      );

      // ✅ FIXED REDIRECT
      navigate(form.role === "client" ? "/client" : "/menu");

    } catch (err) {
      console.log(err.response?.data);
toast.error(err.response?.data?.message || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🎉</div>
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join thousands of happy foodies</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input name="name" placeholder="John Doe" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input name="phone" placeholder="9876543210" value={form.phone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input name="password" type="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} required />
          </div>

          {/* ✅ FIXED ROLE OPTIONS */}
          <div className="form-group">
            <label className="form-label">Register As</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="user">User</option>
              <option value="client">Client (Food Owner)</option>
            </select>
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? "Creating account..." : "Create Account →"}
          </button>
        </form>

        <hr className="divider" />

        <div style={{ textAlign: "center", color: "#6b7280", fontSize: 14 }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#FF6B2C", fontWeight: 600 }}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;