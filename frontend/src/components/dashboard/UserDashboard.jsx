import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import api from "../../api/api";

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [myRatings, setMyRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get("/dashboard/user");
      setStores(res.data.stores);
      setMyRatings(res.data.myRatings);
    } catch (err) {
      console.error("Error fetching user dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async (storeId, rating) => {
    try {
      await api.post("/ratings", { storeId, rating });
      await fetchDashboard();
    } catch (err) {
      console.error("Error submitting rating:", err);
    }
  };

  const getMyRatingForStore = (storeId) => {
    const rating = myRatings.find((r) => r.storeId === storeId);
    return rating ? rating.rating : null;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl text-gray-600">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800">
          🌟 Welcome Back!
        </h1>
        <p className="text-gray-500 mt-2">
          Discover stores, rate your favorites, and keep track of your ratings.
        </p>
      </div>

      {/* Stores Section */}
      <h2 className="text-2xl font-semibold mb-4 text-gray-700 flex items-center">
        🏪 Available Stores
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stores.map((store) => (
          <div
            key={store.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 border border-gray-100"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {store.name}
            </h3>
            <p className="text-gray-500 mb-4">
              Avg Rating:{" "}
              <span className="font-bold text-yellow-500">
                {store.avgRating
                  ? Number(store.avgRating).toFixed(1)
                  : "No ratings"}
              </span>
            </p>

            {/* Rating Stars */}
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => handleRate(store.id, n)}
                  className="focus:outline-none"
                >
                  <Star
                    size={28}
                    className={`transition-transform ${
                      getMyRatingForStore(store.id) >= n
                        ? "text-yellow-400 fill-yellow-400 scale-110"
                        : "text-gray-300 hover:text-yellow-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* My Ratings Section */}
      <h2 className="text-2xl font-semibold mt-12 mb-4 text-gray-700 flex items-center">
        ⭐ My Ratings
      </h2>
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
        {myRatings.length === 0 ? (
          <p className="text-gray-500">You haven’t rated any stores yet.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {myRatings.map((r) => (
              <li
                key={r.id}
                className="py-4 flex justify-between items-center hover:bg-gray-50 px-2 rounded-md transition"
              >
                <span className="text-gray-800 font-medium">
                  {r.storeName}
                </span>
                <span className="text-yellow-600 font-semibold flex items-center">
                  {r.rating} / 5
                  <Star size={18} className="ml-1 fill-yellow-400 text-yellow-400" />
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
