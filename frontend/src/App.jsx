import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./components/auth/Login";
import Signup from "./components/auth/SignUp";
import StoreList from "./components/stores/StoreList";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import OwnerDashboard from "./components/dashboard/OwnerDashboard";
import NotFound from "./pages/NotFound";
import UserDashboard from "./components/dashboard/UserDashboard";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/stores" element={<StoreList />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/owner" element={<OwnerDashboard />} />
        <Route path="/dashboard/user" element={<UserDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
