import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🍔 FoodieExpress
      </Link>
      <div className="navbar-links">
        <Link to="/menu" className={isActive("/menu")}>Menu</Link>
        <Link to="/restaurants" className={isActive("/restaurants")}>Restaurants</Link> {/* NEW */}
        {user ? (
          <>
            <Link to="/orders" className={isActive("/orders")}>My Orders</Link>
            {user.role === "admin" && (
              <Link to="/admin" className={isActive("/admin")}>Admin</Link>
            )}
            <Link to="/cart" className="cart-btn">
              🛒 Cart
              {count > 0 && <span className="cart-badge">{count}</span>}
            </Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={isActive("/login")}>Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
