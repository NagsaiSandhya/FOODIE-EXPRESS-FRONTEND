import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import FoodCard from "../components/FoodCard";

const CATEGORIES = ["All", "Starters", "Main Course", "Biryani", "Pizza", "Burgers", "Snacks", "Desserts", "Beverages"];

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [heroSearch, setHeroSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFoods();
  }, [category, search]);

  useEffect(() => {
    API.get("/restaurants").then(({ data }) => setRestaurants(data)).catch(() => {});
  }, []);

  const fetchFoods = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== "All") params.category = category;
      if (search) params.search = search;
      const { data } = await API.get("/food", { params });
      setFoods(data);
    } catch {
      setFoods([]);
    }
    setLoading(false);
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    setSearch(heroSearch);
    document.getElementById("menu-section").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-title">
          Delicious Food,<br /><span>Delivered Fast 🚀</span>
        </div>
        <p className="hero-sub">Order from the best restaurants near you</p>
        <form className="hero-search" onSubmit={handleHeroSearch}>
          <input
            placeholder="Search for biryani, pizza, burgers..."
            value={heroSearch}
            onChange={(e) => setHeroSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div style={{ marginTop: 48, display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
          {[["🍽️", "200+", "Menu Items"], ["⚡", "30 min", "Avg Delivery"], ["⭐", "4.8", "Rating"]].map(([icon, val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem" }}>{icon}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#FF6B2C" }}>{val}</div>
              <div style={{ color: "#9ca3af", fontSize: "14px" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- TOP RESTAURANTS SECTION (NEW) ---- */}
      {restaurants.length > 0 && (
        <div className="page" style={{ paddingBottom: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 className="page-title" style={{ marginBottom: 4 }}>Top Restaurants</h2>
              <p className="page-subtitle">Click a restaurant to explore its menu</p>
            </div>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => navigate("/restaurants")}
              style={{ whiteSpace: "nowrap" }}
            >
              View All →
            </button>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
            marginTop: "24px",
            marginBottom: "40px",
          }}>
            {restaurants.slice(0, 4).map((r) => (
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
                <div style={{ height: "160px", overflow: "hidden", background: "#f3f4f6" }}>
                  {r.image ? (
                    <img src={r.image} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontSize: "3rem" }}>🍽️</div>
                  )}
                </div>
                <div style={{ padding: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 700 }}>{r.name}</h3>
                    <span style={{
                      background: r.rating >= 4.5 ? "#16a34a" : "#ea580c",
                      color: "#fff", padding: "2px 7px", borderRadius: "6px", fontSize: "12px", fontWeight: 700,
                    }}>⭐ {r.rating?.toFixed(1)}</span>
                  </div>
                  <p style={{ margin: "4px 0 8px", color: "#6b7280", fontSize: "13px" }}>{r.cuisine}</p>
                  <div style={{ display: "flex", gap: "12px", fontSize: "12px", color: "#9ca3af" }}>
                    <span>⏱ {r.deliveryTime}</span>
                    <span>Min ₹{r.minOrder}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Menu Section */}
      <div className="page" id="menu-section">
        <h2 className="page-title">Our Menu</h2>
        <p className="page-subtitle">Fresh ingredients, bold flavours, fast delivery</p>

        <div className="category-bar">
          {CATEGORIES.map((cat) => (
            <button key={cat} className={`cat-btn${category === cat ? " active" : ""}`} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        <div className="search-bar">
          <span>🔍</span>
          <input
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && <button className="btn btn-sm" onClick={() => setSearch("")} style={{ background: "none", color: "#6b7280" }}>✕</button>}
        </div>

        {loading ? (
          <div className="empty-state"><div className="icon">⏳</div><p>Loading menu...</p></div>
        ) : foods.length === 0 ? (
          <div className="empty-state"><div className="icon">🍽️</div><p>No items found. Try a different search!</p></div>
        ) : (
          <div className="food-grid">
            {foods.map((food) => <FoodCard key={food._id} food={food} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
