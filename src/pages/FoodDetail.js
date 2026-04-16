import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../utils/api";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const EMOJI_MAP = {
  "Starters": "🥗", "Main Course": "🍛", "Desserts": "🍮",
  "Beverages": "🥤", "Snacks": "🍟", "Biryani": "🍚", "Pizza": "🍕", "Burgers": "🍔",
};

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/food/${id}`).then(({ data }) => { setFood(data); setLoading(false); }).catch(() => navigate("/menu"));
  }, [id]);

  if (loading) return <div className="page empty-state"><div className="icon">⏳</div><p>Loading...</p></div>;

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 24 }}>← Back</button>

      <div style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.10)" }}>
        <div style={{ height: 280, background: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "7rem" }}>
          {food.image ? <img src={food.image} alt={food.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : EMOJI_MAP[food.category] || "🍽️"}
        </div>

        <div style={{ padding: 32 }}>
          <div style={{ marginBottom: 8 }}><span className="tag">{food.category}</span></div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 800, marginBottom: 8 }}>{food.name}</h1>
          <div className="rating" style={{ marginBottom: 16, fontSize: 16 }}>⭐ {food.rating?.toFixed(1)} rating</div>
          <p style={{ color: "#6b7280", lineHeight: 1.7, marginBottom: 24 }}>{food.description}</p>

          <hr className="divider" />

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: "2rem", fontWeight: 800, color: "#FF6B2C" }}>₹{food.price}</div>
            <button className="btn btn-primary" onClick={() => { addToCart(food); toast.success("Added to cart!"); }}>
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;
