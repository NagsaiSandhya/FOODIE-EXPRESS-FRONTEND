import React, { useState, useEffect } from "react";
import API from "../utils/api";

const STATUS_STEPS = ["Pending", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];

// ✅ helper to make safe CSS class names
const formatStatusClass = (status) => status.replace(/\s+/g, "-");

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/orders/my")
      .then(({ data }) => {
        setOrders(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="page empty-state">
        <div className="icon">⏳</div>
        <p>Loading orders...</p>
      </div>
    );

  if (orders.length === 0)
    return (
      <div className="page">
        <h2 className="page-title">My Orders</h2>
        <div className="empty-state">
          <div className="icon">📦</div>
          <p>No orders yet. Go order something delicious!</p>
        </div>
      </div>
    );

  return (
    <div className="page" style={{ maxWidth: 800 }}>
      <h2 className="page-title">My Orders</h2>
      <p className="page-subtitle">
        {orders.length} order{orders.length !== 1 ? "s" : ""} placed
      </p>

      {orders.map((order) => {
        const currentIdx = STATUS_STEPS.indexOf(order.status);

        return (
          <div key={order._id} className="order-card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>
                  Order ID: #{order._id.slice(-8).toUpperCase()}
                </div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>

              {/* ✅ FIXED STATUS CLASS */}
              <span className={`order-status status-${formatStatusClass(order.status)}`}>
                {order.status}
              </span>
            </div>

            {/* Progress bar */}
            {order.status !== "Cancelled" && (
              <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                {STATUS_STEPS.map((step, i) => {
                  const done = i <= currentIdx;
                  return (
                    <div
                      key={step}
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 2,
                        background: done ? "#FF6B2C" : "#e5e7eb",
                      }}
                      title={step}
                    />
                  );
                })}
              </div>
            )}

            <div style={{ marginBottom: 12 }}>
              {order.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 14,
                    marginBottom: 4,
                  }}
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span style={{ color: "#6b7280" }}>
                    ₹{(item.price * item.quantity).toFixed(0)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="divider" />

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontSize: 13, color: "#6b7280" }}>
                📍 {order.address}
              </div>
              <div style={{ fontWeight: 800, color: "#FF6B2C" }}>
                ₹{order.totalAmount}
              </div>
            </div>

            <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
              Payment: {order.paymentMethod}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Orders;