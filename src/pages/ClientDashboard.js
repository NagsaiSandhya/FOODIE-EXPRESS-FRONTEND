import React, { useState, useEffect } from "react";
import API from "../utils/api";
import toast from "react-hot-toast";

const ClientDashboard = () => {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);

  // 🔥 FETCH FOODS
  const fetchFoods = async () => {
    try {
      const { data } = await API.get("/food");
      setFoods(data);
    } catch {
      toast.error("Failed to load foods");
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 ADD OR UPDATE FOOD
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("description", form.description);
    formData.append("image", form.image); // can be URL or file

    if (editingId) {
      await API.put(`/food/${editingId}`, formData);
      toast.success("Food updated ✅");
    } else {
      await API.post("/food", formData);
      toast.success("Food added 🍽️");
    }

    setForm({ name: "", price: "", category: "", image: "", description: "" });
    setEditingId(null);
    fetchFoods();

  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || "Error saving food");
console.log(err.response);
  }
};

  // 🔥 DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    try {
      await API.delete(`/food/${id}`);
      toast.success("Deleted 🗑️");
      fetchFoods();
    } catch {
      toast.error("Delete failed");
    }
  };

  // 🔥 EDIT
  const handleEdit = (food) => {
    setForm(food);
    setEditingId(food._id);
  };

  return (
    <div className="page">
      <h2>🍽️ Client Dashboard</h2>

      {/* ✅ FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input name="name" placeholder="Food Name" value={form.name} onChange={handleChange} required />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />

        <button type="submit">
          {editingId ? "Update Food" : "Add Food"}
        </button>
      </form>

      {/* ✅ FOOD LIST */}
      <div>
        {foods.map((food) => (
          <div key={food._id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
            
            <h3>{food.name} - ₹{food.price}</h3>
            <p>{food.description}</p>

            {food.image && (
              <img src={food.image} alt="" style={{ width: "120px" }} />
            )}

            <br />

            <button onClick={() => handleEdit(food)}>Edit</button>
            <button onClick={() => handleDelete(food._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientDashboard;
