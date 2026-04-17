import React, { useEffect, useState } from "react";
import API from "../utils/api";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);

  // 🔹 NEW STATES
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [newFood, setNewFood] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const fetchData = async () => {
    try {
      const u = await API.get("/admin/users");
      const f = await API.get("/admin/foods");
      setUsers(u.data);
      setFoods(f.data);
    } catch {
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔄 UPDATE ROLE
  const changeRole = async (id, role) => {
    try {
      await API.put(`/admin/user/${id}`, { role });
      toast.success("Role updated");
      fetchData();
    } catch {
      toast.error("Update failed");
    }
  };

  // ❌ DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;
    await API.delete(`/admin/user/${id}`);
    fetchData();
  };

  // ❌ DELETE FOOD
  const deleteFood = async (id) => {
    if (!window.confirm("Delete food?")) return;
    await API.delete(`/admin/food/${id}`);
    fetchData();
  };

  // ✅ ADD USER
  const addUser = async () => {
    try {
      await API.post("/admin/user", newUser);
      toast.success("User added");
      setNewUser({ name: "", email: "", password: "", role: "user" });
      fetchData();
    } catch {
      toast.error("Failed to add user");
    }
  };

  // ✅ ADD FOOD
  const addFood = async () => {
    try {
      await API.post("/admin/food", newFood);
      toast.success("Food added");
      setNewFood({ name: "", price: "", description: "", image: "" });
      fetchData();
    } catch {
      toast.error("Failed to add food");
    }
  };

  // 🔄 UPDATE FOOD
  const updateFood = async (id) => {
    const name = prompt("New name:");
    const price = prompt("New price:");

    try {
      await API.put(`/admin/food/${id}`, { name, price });
      toast.success("Food updated");
      fetchData();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="page">
      <h2>👑 Admin Dashboard</h2>

      {/* ✅ ADD USER FORM */}
      <h3>Add User</h3>
      <input placeholder="Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
      <input placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
      <input placeholder="Password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
      <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
        <option value="user">User</option>
        <option value="client">Client</option>
        <option value="admin">Admin</option>
      </select>
      <button onClick={addUser}>Add User</button>

      {/* USERS */}
      <h3>Users</h3>
      {users.map((u) => (
        <div key={u._id} style={{ border: "1px solid #ccc", marginBottom: 10, padding: 10 }}>
          <p>{u.name} ({u.email})</p>
          <p>Role: {u.role}</p>

          <select
            value={u.role}
            onChange={(e) => changeRole(u._id, e.target.value)}
          >
            <option value="user">User</option>
            <option value="client">Client</option>
            <option value="admin">Admin</option>
          </select>

          <button onClick={() => deleteUser(u._id)}>Delete</button>
        </div>
      ))}

      {/* ✅ ADD FOOD FORM */}
      <h3>Add Food</h3>
      <input placeholder="Name" value={newFood.name} onChange={(e) => setNewFood({ ...newFood, name: e.target.value })} />
      <input placeholder="Price" value={newFood.price} onChange={(e) => setNewFood({ ...newFood, price: e.target.value })} />
      <input placeholder="Description" value={newFood.description} onChange={(e) => setNewFood({ ...newFood, description: e.target.value })} />
      <input placeholder="Image URL" value={newFood.image} onChange={(e) => setNewFood({ ...newFood, image: e.target.value })} />
      <button onClick={addFood}>Add Food</button>

      {/* FOODS */}
      <h3>Food Items</h3>
      {foods.map((f) => (
        <div key={f._id} style={{ border: "1px solid #ddd", marginBottom: 10, padding: 10 }}>
          <h4>{f.name} - ₹{f.price}</h4>
          <p>{f.description}</p>
          <p>Owner: {f.client?.name}</p>

          <button onClick={() => updateFood(f._id)}>Edit</button> {/* ✅ NEW */}
          <button onClick={() => deleteFood(f._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;