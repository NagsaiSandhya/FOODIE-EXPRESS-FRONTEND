import React, { useState, useEffect } from "react";
import API from "../utils/api";
import FoodCard from "../components/FoodCard";

const CATEGORIES = ["All", "Starters", "Main Course", "Biryani", "Pizza", "Burgers", "Snacks", "Desserts", "Beverages"];

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== "All") params.category = category;
    if (search) params.search = search;
    API.get("/food", { params }).then(({ data }) => { setFoods(data); setLoading(false); }).catch(() => setLoading(false));
  }, [category, search]);

  return (
    <div className="page">
      <h2 className="page-title">Full Menu</h2>
      <p className="page-subtitle">Explore all {foods.length} items across every category</p>

      <div className="category-bar">
        {CATEGORIES.map((cat) => (
          <button key={cat} className={`cat-btn${category === cat ? " active" : ""}`} onClick={() => setCategory(cat)}>{cat}</button>
        ))}
      </div>

      <div className="search-bar">
        <span>🔍</span>
        <input placeholder="Search dishes..." value={search} onChange={(e) => setSearch(e.target.value)} />
        {search && <button className="btn btn-sm" onClick={() => setSearch("")} style={{ background: "none", color: "#6b7280" }}>✕</button>}
      </div>

      {loading ? (
        <div className="empty-state"><div className="icon">⏳</div><p>Loading menu...</p></div>
      ) : foods.length === 0 ? (
        <div className="empty-state"><div className="icon">🍽️</div><p>No items found.</p></div>
      ) : (
        <div className="food-grid">
          {foods.map((food) => <FoodCard key={food._id} food={food} />)}
        </div>
      )}
    </div>
  );
};

export default Menu;
