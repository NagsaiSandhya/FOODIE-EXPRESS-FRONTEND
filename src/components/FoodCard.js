import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const EMOJI_MAP = {
  "Starters": "🥗", "Main Course": "🍛", "Desserts": "🍮",
  "Beverages": "🥤", "Snacks": "🍟", "Biryani": "🍚",
  "Pizza": "🍕", "Burgers": "🍔",
};

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(food);
    toast.success(`${food.name} added to cart!`);
  };

  return (
    <div className="food-card" onClick={() => navigate(`/food/${food._id}`)}>
      <div className="food-card-img">
        {food.image
          ? <img src={food.image} alt={food.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <span>{EMOJI_MAP[food.category] || "🍽️"}</span>
        }
      </div>
      <div className="food-card-body">
        <div style={{ marginBottom: 6 }}>
          <span className="tag">{food.category}</span>
        </div>
        <div className="food-card-title">{food.name}</div>
        <div className="food-card-desc">{food.description}</div>
        <div className="food-card-footer">
          <div>
            <div className="food-price">₹{food.price}</div>
            <div className="rating">⭐ {food.rating?.toFixed(1)}</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAdd}>+ Add</button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
