import { useEffect, useState, useContext } from "react";
import api from "../../api/api";
import { AuthContext } from "../../context/AuthContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function OwnerDashboard() {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState({ stores: [], users: [] }); // ✅ default arrays

  useEffect(() => {
    if (user) {
      api
        .get("/dashboard/owner")
        .then((res) => {
          // ✅ Ensure backend response has arrays
          setData({
            stores: res.data?.stores || [],
            users: res.data?.users || [],
          });
        })
        .catch((err) => console.error("Error fetching owner dashboard:", err));
    }
  }, [user]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Welcome, {user?.name} 👋
      </h2>

      {/* Store-wise Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {data.stores?.map((store) => (
          <div key={store.id} className="bg-white shadow-lg rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-700">
              {store.storeName}
            </h3>
            <p className="text-4xl font-bold text-yellow-500 mt-2">
              {store.avgRating ? Number(store.avgRating).toFixed(1) : "0.0"} ⭐
            </p>
          </div>
        ))}
      </div>

      {/* Ratings Distribution */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Ratings Distribution (by Store)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={(data.stores || []).map((s) => ({
              store: s.storeName,
              avgRating: Number(s.avgRating) || 0,
            }))}
          >
            <XAxis dataKey="store" />
            <YAxis domain={[0, 5]} />
            <Tooltip />
            <Bar dataKey="avgRating" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* User Ratings Table */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">User Ratings</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-700">
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Store</th>
                <th className="p-3">Rating</th>
                <th className="p-3">Review</th>
              </tr>
            </thead>
            <tbody>
              {data.users?.length > 0 ? (
                data.users.map((r, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="p-3">{r.name}</td>
                    <td className="p-3">{r.email}</td>
                    <td className="p-3">{r.storeName}</td>
                    <td className="p-3 text-yellow-500 font-semibold">
                      {r.rating} ⭐
                    </td>
                    <td className="p-3">{r.review || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="p-3 text-center text-gray-500"
                  >
                    No ratings yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
