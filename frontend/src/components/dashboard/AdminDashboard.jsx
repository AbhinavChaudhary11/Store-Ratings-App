import { useEffect, useState } from "react";
import api from "../../api/api";
import UserList from "../users/UserList";
import StoreList from "../stores/StoreList";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role_id: 2,
  });

  const [newStore, setNewStore] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });

  useEffect(() => {
    api.get("/dashboard/admin").then((res) => setStats(res.data));
    api.get("/users").then((res) => setUsers(res.data));
    api.get("/stores").then((res) => setStores(res.data));
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    await api.post("/users", newUser);
    const res = await api.get("/users");
    setUsers(res.data);
    setNewUser({ name: "", email: "", address: "", password: "", role_id: 2 });
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    await api.post("/stores", newStore);
    const res = await api.get("/stores");
    setStores(res.data);
    setNewStore({ name: "", email: "", address: "", owner_id: "" });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Admin Dashboard
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-700">Total Stores</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats.totalStores}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-700">Total Ratings</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {stats.totalRatings}
          </p>
        </div>
      </div>

      {/* User List Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Users</h3>
        <UserList />
      </div>

      {/* Store List Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Stores</h3>
          <StoreList />
      </div>

      {/* Add User Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Add User</h3>
        <form onSubmit={handleAddUser} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Address"
            value={newUser.address}
            onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            className="border p-2 rounded"
          />
          <select
            value={newUser.role_id}
            onChange={(e) => setNewUser({ ...newUser, role_id: parseInt(e.target.value) })}
            className="border p-2 rounded"
          >
            <option value={1}>Admin</option>
            <option value={2}>User</option>
            <option value={3}>Owner</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white p-2 rounded">
            Add User
          </button>
        </form>
      </div>

      {/* Add Store Section */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Add Store</h3>
        <form onSubmit={handleAddStore} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newStore.name}
            onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={newStore.email}
            onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Address"
            value={newStore.address}
            onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Owner ID"
            value={newStore.owner_id}
            onChange={(e) => setNewStore({ ...newStore, owner_id: e.target.value })}
            className="border p-2 rounded"
          />
          <button type="submit" className="bg-green-600 text-white p-2 rounded">
            Add Store
          </button>
        </form>
      </div>

    </div>
  );
}
