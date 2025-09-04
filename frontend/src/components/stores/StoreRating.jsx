import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function StoreRatings() {
  const { storeId } = useParams();
  const [ratings, setRatings] = useState([]);
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const storeRes = await fetch(`http://localhost:3000/stores/${storeId}`);
        const ratingsRes = await fetch(`http://localhost:3000/ratings/${storeId}`);

        const storeData = await storeRes.json();
        const ratingsData = await ratingsRes.json();

        setStore(storeData);
        setRatings(ratingsData);
      } catch (err) {
        console.error("Error fetching ratings:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [storeId]);

  if (loading) return <p className="text-center text-lg mt-8">Loading ratings...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-100 via-white to-purple-50 py-10 px-6">
      <div className="max-w-3xl mx-auto">
        {store && (
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800">{store.name}</h1>
            <p className="text-gray-600">{store.address}</p>
            <p className="text-yellow-500 font-medium mt-2">
              ⭐ {store.rating_avg ? store.rating_avg.toFixed(1) : "N/A"} 
              <span className="text-gray-500 text-sm ml-1">
                ({store.ratings_count || 0} reviews)
              </span>
            </p>
          </div>
        )}

        <Link
          to="/stores"
          className="inline-block mb-6 text-blue-600 hover:underline"
        >
          ← Back to Stores
        </Link>

        {ratings.length === 0 ? (
          <p className="text-center text-gray-600">No ratings yet for this store.</p>
        ) : (
          <div className="space-y-4">
            {ratings.map((rating) => (
              <div
                key={rating.id}
                className="bg-white shadow-md p-6 rounded-xl border hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {rating.review_title || "Customer Review"}
                  </h3>
                  <span className="text-yellow-500 font-bold">
                    ⭐ {rating.rating}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">{rating.review || "No review text"}</p>
                <p className="text-sm text-gray-400 mt-3">
                  {new Date(rating.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
