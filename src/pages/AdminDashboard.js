import React, { useEffect, useState } from "react";
import API from "../utils/api";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);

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

  return (
    <div className="page">
      <h2>👑 Admin Dashboard</h2>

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

      {/* FOODS */}
      <h3>Food Items</h3>
      {foods.map((f) => (
        <div key={f._id} style={{ border: "1px solid #ddd", marginBottom: 10, padding: 10 }}>
          <h4>{f.name} - ₹{f.price}</h4>
          <p>{f.description}</p>
          <p>Owner: {f.client?.name}</p>

          <button onClick={() => deleteFood(f._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;