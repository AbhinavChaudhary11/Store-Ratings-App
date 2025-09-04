import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:3000/auth/login", {
        email,
        password,
      });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role_id === 1) {
        navigate("/dashboard/admin");
      } else if (user.role_id === 3) {
        navigate("/dashboard/owner");
      } else {
        navigate("/dashboard/user");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E0F7FA] via-[#B2EBF2] to-[#80DEEA] p-6 animate-fadeIn">
      {/* Login Box */}
      <div className="bg-gradient-to-br from-[#1F4959] to-[#5C7C89] rounded-2xl shadow-2xl p-10 w-full max-w-md border border-[#FFFFFF33]">
        <h1 className="text-3xl font-bold text-center text-white mb-6">Login</h1>

        {error && (
          <div className="text-center mb-4 px-4 py-2 rounded bg-red-100 text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white/90 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white placeholder-white/70"
            />
          </div>

          <div>
            <label className="block text-white/90 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="********"
              className="w-full border border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#80DEEA] bg-[#1F4959] text-white placeholder-white/70"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1F4959] text-white py-2 rounded-lg font-semibold hover:scale-105 transform transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-white/80 text-center mt-5">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-[#80DEEA] cursor-pointer hover:underline"
          >
            Sign Up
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
}
