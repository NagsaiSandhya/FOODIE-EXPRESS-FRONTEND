import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("foodCart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  const saveCart = (items) => {
    setCart(items);
    localStorage.setItem("foodCart", JSON.stringify(items));
  };

  const addToCart = (food) => {
    const existing = cart.find((i) => i._id === food._id);
    const updated = existing
      ? cart.map((i) => i._id === food._id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...cart, { ...food, quantity: 1 }];
    saveCart(updated);
  };

  const removeFromCart = (id) => saveCart(cart.filter((i) => i._id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    saveCart(cart.map((i) => i._id === id ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => saveCart([]);

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
