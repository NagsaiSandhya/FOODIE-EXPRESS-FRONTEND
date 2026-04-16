import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/restaurants")
      .then(({ data }) => { setRestaurants(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="page">
      <div className="empty-state"><div className="icon">⏳</div><p>Loading restaurants...</p></div>
    </div>
  );

  return (
    <div className="page">
      <h2 className="page-title">Restaurants Near You</h2>
      <p className="page-subtitle">Choose from {restaurants.length} amazing restaurants</p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "24px",
        marginTop: "32px",
      }}>
        {restaurants.map((r) => (
          <div
            key={r._id}
            onClick={() => navigate(`/restaurants/${r._id}`)}
            style={{
              background: "#fff",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
            }}
          >
            {/* Restaurant Image */}
            <div style={{ height: "200px", overflow: "hidden", background: "#f3f4f6" }}>
              {r.image ? (
                <img
                  src={r.image}
                  alt={r.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontSize: "4rem" }}>🍽️</div>
              )}
            </div>

            {/* Info */}
            <div style={{ padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 700, color: "#1f2937" }}>{r.name}</h3>
                <span style={{
                  background: r.rating >= 4.5 ? "#16a34a" : "#ea580c",
                  color: "#fff",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}>⭐ {r.rating?.toFixed(1)}</span>
              </div>

              <p style={{ margin: "6px 0 12px", color: "#6b7280", fontSize: "14px" }}>{r.description}</p>

              <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "#6b7280" }}>
                <span>🍴 {r.cuisine}</span>
                <span>⏱ {r.deliveryTime}</span>
                <span>Min ₹{r.minOrder}</span>
              </div>

              <div style={{ marginTop: "12px", fontSize: "13px", color: "#9ca3af" }}>
                📍 {r.address}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Restaurants;
