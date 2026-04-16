import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";
import toast from "react-hot-toast";

const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ address: "", phone: user?.phone || "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!form.address || !form.phone) return toast.error("Please fill in all fields");
    setLoading(true);
    try {
      const items = cart.map((i) => ({ food: i._id, name: i.name, price: i.price, quantity: i.quantity }));
      await API.post("/orders", { items, totalAmount: total, address: form.address, phone: form.phone, paymentMethod: "COD" });
      clearCart();
      toast.success("🎉 Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place order");
    }
    setLoading(false);
  };

  if (cart.length === 0) { navigate("/cart"); return null; }

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      <h2 className="page-title">Checkout</h2>
      <p className="page-subtitle">Almost there! Confirm your delivery details</p>

      <div style={{ display: "grid", gap: 24 }}>
        {/* Delivery Details */}
        <div style={{ background: "white", borderRadius: 20, padding: 28, boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, marginBottom: 20 }}>📍 Delivery Details</h3>
          <form onSubmit={handleOrder}>
            <div className="form-group">
              <label className="form-label">Delivery Address</label>
              <textarea name="address" rows={3} placeholder="Enter your full delivery address..." value={form.address} onChange={handleChange} required style={{ resize: "none" }} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input name="phone" placeholder="9876543210" value={form.phone} onChange={handleChange} required />
            </div>

            <hr className="divider" />

            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, marginBottom: 16 }}>💳 Payment Method</h3>
            <div style={{ background: "#f9fafb", borderRadius: 12, padding: 16, border: "2px solid #FF6B2C", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: "1.5rem" }}>💵</span>
              <div>
                <div style={{ fontWeight: 600 }}>Cash on Delivery (COD)</div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>Pay when your order arrives</div>
              </div>
              <span style={{ marginLeft: "auto", color: "#22c55e", fontWeight: 700 }}>✓ Selected</span>
            </div>

            <hr className="divider" />

            {/* Order Summary */}
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, marginBottom: 16 }}>🧾 Order Summary</h3>
            {cart.map((i) => (
              <div key={i._id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8 }}>
                <span>{i.name} × {i.quantity}</span><span style={{ fontWeight: 600 }}>₹{(i.price * i.quantity).toFixed(0)}</span>
              </div>
            ))}
            <hr className="divider" />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.2rem", color: "#FF6B2C", marginBottom: 24 }}>
              <span>Total</span><span>₹{total.toFixed(0)}</span>
            </div>

            <button className="btn btn-primary btn-block" type="submit" disabled={loading} style={{ fontSize: "1rem", padding: "14px" }}>
              {loading ? "Placing Order..." : "🎉 Place Order (COD)"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
