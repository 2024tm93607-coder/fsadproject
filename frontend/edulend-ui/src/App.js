// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignupForm from "./components/SignupForm";
import LoginForm from "./components/LoginForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Equipment from "./components/Equipment";
import AppNavbar from "./components/AppNavbar";
import AddEquipmentForm from "./components/AddEquipmentForm";
import Sidebar from "./components/Sidebar"; // <-- IMPORT SIDEBAR
import { useSelector } from 'react-redux';

// The "Logged Out" view (Signup/Login pages)
const AuthLayout = () => (
  <Routes>
    <Route path="/signup" element={<SignupForm />} />
    <Route path="/login" element={<LoginForm />} />
    <Route path="*" element={<LoginForm />} /> {/* Default to login */}
  </Routes>
);

// The "Logged In" view with Sidebar and Topbar
const MainLayout = () => (
  <div className="app-wrapper">
    <Sidebar />
    <div className="content-wrapper">
      <AppNavbar />
      <div className="equipment-dashboard"> {/* Padding wrapper */}
        <Routes>
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/add-equipment" element={<AddEquipmentForm />} />
          <Route path="*" element={<Equipment />} /> {/* Default to dashboard */}
        </Routes>
      </div>
    </div>
  </div>
);

export default function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <Router>
      {/* Conditionally render layout based on auth state */}
      {user ? <MainLayout /> : <AuthLayout />}
      <ToastContainer position="top-center" autoClose={3000} />
    </Router>
  );
}