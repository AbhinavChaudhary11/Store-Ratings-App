// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function Home() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    api.get("/stores")
      .then((res) => setStores(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0F7FA] via-[#B2EBF2] to-[#80DEEA] p-6 text-[#242424] animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-10 animate-slideDown">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#242424]">
          Welcome to <span className="text-[#1F4959]">Store Ratings Platform</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6 text-[#242424CC]">
          Discover the best stores, leave ratings and reviews, and see how your favorite stores stack up.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6 mt-6">
          <Link
            to="/login"
            className="px-8 py-4 bg-gradient-to-r from-[#1F4959] to-[#5C7C89] text-white rounded-lg shadow-lg hover:scale-105 transform transition font-semibold"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-8 py-4 bg-gradient-to-r from-[#5C7C89] to-[#1F4959] text-white rounded-lg shadow-lg hover:scale-105 transform transition font-semibold"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* Stores Section */}
      <div className="mt-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-[#011425] animate-slideDown">
          Top Stores
        </h2>
        {stores.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {stores.map((store, idx) => (
              <div
                key={store.id}
                className={`bg-[#5C7C89] rounded-xl shadow-lg p-5 hover:bg-[#1F4959] hover:scale-105 transform transition cursor-pointer animate-cardDelay`}
                style={{ animationDelay: `${idx * 0.2}s` }} // slightly slower stagger
              >
                <h3 className="text-xl font-semibold mb-2 text-[#FFFFFF]">{store.name}</h3>
                <p className="text-sm text-[#FFFFFFCC] mb-1">
                  <span className="font-medium">Email:</span> {store.email}
                </p>
                <p className="text-sm text-[#FFFFFFCC] mb-1">
                  <span className="font-medium">Address:</span> {store.address}
                </p>
                <p className="text-sm text-[#FFFFFFCC] mb-1">
                  <span className="font-medium">Owner ID:</span> {store.owner_id || "N/A"}
                </p>
                <p className="text-sm text-[#FFFFFF99]">
                  Created: {new Date(store.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-[#24242499] mt-6 animate-slideDown">No stores found.</p>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-[#01142566] text-sm text-center animate-slideUp">
        &copy; {new Date().getFullYear()} Store Ratings Platform. All rights reserved.
      </footer>

      {/* Tailwind custom animations */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 1.2s ease-out forwards;
          }

          @keyframes slideDown {
            0% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideDown {
            animation: slideDown 1s ease-out forwards;
          }

          @keyframes slideUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideUp {
            animation: slideUp 1s ease-out forwards;
          }

          @keyframes cardFadeScale {
            0% { opacity: 0; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
          }
          .animate-cardDelay {
            animation: cardFadeScale 0.9s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
}
