import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/dashboard";
import GuestDashboard from "./pages/GuestDashboard";
import Landing from "./pages/Landing";
import PrivateRoute from "./components/PrivateRoute";
import ProfilePage from "./pages/ProfilePage";
import "./index.css";

export default function App() {
  return <BrowserRouter><Toaster position="top-center" /><Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/guest" element={<GuestDashboard />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
    <Route path="/profilepage" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
  </Routes></BrowserRouter>;
}
