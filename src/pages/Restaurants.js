import React, { useState, useEffect } from "react";
import API from "../utils/api";

const Restaurants = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/admin/foods")
      .then(({ data }) => {
        setFoods(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="page">
      <h2>Food Menu</h2>
      <p>{foods.length} items available</p>

      <div style={{ display: "grid", gap: "20px" }}>
        {foods.map((f) => (
          <div key={f._id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h3>{f.name}</h3>
            <p>{f.description}</p>
            <p>₹{f.price}</p>
            {f.image && (
              <img src={f.image} alt="" style={{ width: "200px" }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Restaurants;