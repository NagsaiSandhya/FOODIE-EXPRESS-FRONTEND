import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const EMOJI_MAP = {
  "Starters": "🥗", "Main Course": "🍛", "Desserts": "🍮",
  "Beverages": "🥤", "Snacks": "🍟", "Biryani": "🍚", "Pizza": "🍕", "Burgers": "🍔",
};

const Cart = () => {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="page">
        <h2 className="page-title">Your Cart</h2>
        <div className="empty-state">
          <div className="icon">🛒</div>
          <p>Your cart is empty!</p>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate("/menu")}>Browse Menu</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page" style={{ maxWidth: 800 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <h2 className="page-title" style={{ margin: 0 }}>Your Cart ({cart.length} items)</h2>
        <button className="btn btn-danger btn-sm" onClick={clearCart}>Clear Cart</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
        <div>
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <div className="cart-item-img">
                {item.image ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 10 }} /> : EMOJI_MAP[item.category] || "🍽️"}
              </div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">₹{item.price} each</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <div className="qty-ctrl">
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity - 1)}>−</button>
                  <span className="qty-num">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
                </div>
                <div style={{ fontWeight: 700, color: "#FF6B2C" }}>₹{(item.price * item.quantity).toFixed(0)}</div>
                <button className="btn btn-sm" onClick={() => removeFromCart(item._id)} style={{ background: "#fee2e2", color: "#dc2626" }}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ background: "white", borderRadius: 20, padding: 24, boxShadow: "0 4px 24px rgba(0,0,0,0.10)", position: "sticky", top: 90 }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, marginBottom: 20 }}>Order Summary</h3>
          {cart.map((i) => (
            <div key={i._id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 8, color: "#6b7280" }}>
              <span>{i.name} × {i.quantity}</span><span>₹{(i.price * i.quantity).toFixed(0)}</span>
            </div>
          ))}
          <hr className="divider" />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.1rem", marginBottom: 6 }}>
            <span>Subtotal</span><span>₹{total.toFixed(0)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#6b7280", marginBottom: 6 }}>
            <span>Delivery fee</span><span style={{ color: "#22c55e" }}>FREE</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.2rem", color: "#FF6B2C", marginTop: 12 }}>
            <span>Total</span><span>₹{total.toFixed(0)}</span>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 20 }}
            onClick={() => user ? navigate("/checkout") : navigate("/login")}>
            {user ? "Proceed to Checkout →" : "Login to Checkout →"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
