import { useEffect, useState } from "react";
import api from "../../api/api";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleActive = async (id) => {
    try {
      const res = await api.patch(`/users/${id}/toggle-active`);
      setUsers(users.map(u => u.id === id ? { ...u, is_active: res.data.is_active } : u));
    } catch (err) {
      console.error(err);
      alert("Failed to toggle user status");
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-3">User List</h3>
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
            <tr>
              <th className="py-2 px-4 text-left">ID</th>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Email</th>
              <th className="py-2 px-4 text-left">Role</th>
              <th className="py-2 px-4 text-left">Status</th>
              <th className="py-2 px-4 text-left">Created At</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, idx) => (
                <tr
                  key={user.id}
                  className={`${
                    idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-indigo-50 transition`}
                >
                  <td className="py-2 px-4">{user.id}</td>
                  <td className="py-2 px-4 font-medium">{user.name}</td>
                  <td className="py-2 px-4">{user.email}</td>
                  <td className="py-2 px-4">
                    {user.role_id === 1
                      ? "Admin"
                      : user.role_id === 2
                      ? "User"
                      : "Store Owner"}
                  </td>
                  <td className="py-2 px-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-semibold ${
                          user.is_active ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                      <button
                        onClick={() => toggleActive(user.id)}
                        className={`px-2 py-1 text-sm rounded ${
                          user.is_active
                            ? "bg-red-500 text-white hover:bg-red-600"
                            : "bg-green-500 text-white hover:bg-green-600"
                        }`}
                      >
                        {user.is_active ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </td>
                  <td className="py-2 px-4">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="py-4 px-4 text-center text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
