import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";
import FoodCard from "../components/FoodCard";

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    Promise.all([
      API.get(`/restaurants/${id}`),
      API.get(`/restaurants/${id}/menu`),
    ]).then(([rRes, mRes]) => {
      setRestaurant(rRes.data);
      setMenu(mRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="page">
      <div className="empty-state"><div className="icon">⏳</div><p>Loading...</p></div>
    </div>
  );

  if (!restaurant) return (
    <div className="page">
      <div className="empty-state"><div className="icon">😢</div><p>Restaurant not found.</p></div>
    </div>
  );

  const categories = ["All", ...new Set(menu.map((f) => f.category))];
  const filtered = category === "All" ? menu : menu.filter((f) => f.category === category);

  return (
    <div>
      {/* Hero Banner */}
      <div style={{ height: "300px", position: "relative", overflow: "hidden", background: "#1f2937" }}>
        {restaurant.image && (
          <img
            src={restaurant.image}
            alt={restaurant.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }}
          />
        )}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px",
          background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
          color: "#fff",
        }}>
          <h1 style={{ margin: 0, fontSize: "2rem", fontWeight: 800 }}>{restaurant.name}</h1>
          <p style={{ margin: "6px 0 0", opacity: 0.85 }}>{restaurant.description}</p>
          <div style={{ display: "flex", gap: "20px", marginTop: "10px", fontSize: "14px", opacity: 0.9 }}>
            <span>⭐ {restaurant.rating?.toFixed(1)} Rating</span>
            <span>⏱ {restaurant.deliveryTime}</span>
            <span>🍴 {restaurant.cuisine}</span>
            <span>₹{restaurant.minOrder} min order</span>
          </div>
          <div style={{ marginTop: "6px", fontSize: "13px", opacity: 0.7 }}>📍 {restaurant.address}</div>
        </div>
      </div>

      {/* Menu */}
      <div className="page">
        <h2 className="page-title">Menu</h2>
        <p className="page-subtitle">{menu.length} items available</p>

        {/* Category tabs */}
        <div className="category-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-btn${category === cat ? " active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><div className="icon">🍽️</div><p>No items in this category.</p></div>
        ) : (
          <div className="food-grid">
            {filtered.map((food) => <FoodCard key={food._id} food={food} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetail;
