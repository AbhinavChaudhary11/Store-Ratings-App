import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role_id: "2",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://localhost:3000/auth/signup", form);
      setMessage("✅ Signup successful! Your user ID: " + response.data.userId);
      navigate("/login");

      setForm({
        name: "",
        email: "",
        password: "",
        address: "",
        role_id: "2",
      });
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.error || "❌ Signup failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E0F7FA] via-[#B2EBF2] to-[#80DEEA] p-6 animate-fadeIn">
      {/* Signup Box */}
      <div className="bg-gradient-to-br from-[#1F4959] to-[#5C7C89] rounded-2xl shadow-2xl p-10 w-full max-w-md border border-[#FFFFFF33]">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Sign Up</h2>

        {message && (
          <div
            className={`text-center mb-4 px-4 py-2 rounded ${
              message.includes("successful")
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white/90 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white placeholder-white/70"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-white/90 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white placeholder-white/70"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-white/90 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white placeholder-white/70"
              placeholder="********"
            />
          </div>

          <div>
            <label className="block text-white/90 mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white placeholder-white/70"
              placeholder="123 Main Street"
            />
          </div>

          <div>
            <label className="block text-white/90 mb-1">Role</label>
            <select
              name="role_id"
              value={form.role_id}
              onChange={handleChange}
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white"
            >
              
              <option value="2">Normal User</option>
              <option value="3">Store Owner</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1F4959] text-white py-2 rounded-lg font-semibold hover:scale-105 transform transition disabled:opacity-50"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="text-white/80 text-center mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#80DEEA] cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>

      {/* Tailwind fade-in animation */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 1s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Signup;
