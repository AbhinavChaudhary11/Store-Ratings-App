// src/components/stores/StoreList.jsx
import { useEffect, useState } from "react";
import api from "../../api/api";

export default function StoreList() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    api.get("/stores").then((res) => setStores(res.data));
  }, []);

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-3">Store List</h3>
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
            <tr>
              <th className="py-2 px-4 text-left">ID</th>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Email</th>
              <th className="py-2 px-4 text-left">Address</th>
              <th className="py-2 px-4 text-left">Owner ID</th>
              <th className="py-2 px-4 text-left">Rating</th>
              <th className="py-2 px-4 text-left">Created At</th>
            </tr>
          </thead>
          <tbody>
            {stores.length > 0 ? (
              stores.map((store, idx) => (
                <tr
                  key={store.id}
                  className={`${
                    idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-green-50 transition`}
                >
                  <td className="py-2 px-4">{store.id}</td>
                  <td className="py-2 px-4 font-medium">{store.name}</td>
                  <td className="py-2 px-4">{store.email}</td>
                  <td className="py-2 px-4">{store.address}</td>
                  <td className="py-2 px-4">{store.owner_id || "N/A"}</td>
                  <td className="py-2 px-4">
                    {store.rating_avg !== null
                      ? Number(store.rating_avg).toFixed(1)
                      : "0.0"}
                  </td>
                  <td className="py-2 px-4">
                    {new Date(store.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="py-4 px-4 text-center text-gray-500"
                >
                  No stores found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
