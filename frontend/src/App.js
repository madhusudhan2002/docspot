import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplyDoctor from "./pages/ApplyDoctor";
import Appointments from "./pages/Appointments";
import CategoryDoctors from "./pages/CategoryDoctors"; 
import UserProfile from "./pages/UserProfile";
import BookingList from "./pages/BookingList"; 
import BookingPage from "./pages/BookingPage"; 
import ProtectedRoute from "./components/common/ProtectedRoute";
import PublicRoute from "./components/common/PublicRoute";
import AdminRoute from "./components/common/AdminRoute"; 
import DoctorsList from "./pages/admin/DoctorsList";
import UsersList from "./pages/admin/UsersList";
import NotificationPage from "./pages/NotificationPage";
import AddDoctor from "./pages/admin/AddDoctor"; 
import DoctorAppointments from "./pages/doctor/DoctorAppointments";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- NORMAL USER ROUTES --- */}
        <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        
        {/* --- BOOKING ROUTES --- */}
        <Route path="/booking-slots" element={<ProtectedRoute><BookingList /></ProtectedRoute>} />
        <Route path="/book-appointment/:doctorId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
        <Route path="/apply-doctor" element={<ProtectedRoute><ApplyDoctor /></ProtectedRoute>} />
        <Route path="/appointments" element={<ProtectedRoute><Appointments /></ProtectedRoute>} />
        <Route path="/category/:category" element={<ProtectedRoute><CategoryDoctors /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
        <Route path="/notification" element={<ProtectedRoute><NotificationPage /></ProtectedRoute>} />

        {/* --- DOCTOR ROUTES --- */}
        {/* 2. ADD THIS NEW ROUTE */}
        <Route path="/doctor-appointments" element={<ProtectedRoute><DoctorAppointments /></ProtectedRoute>} />

        {/* --- ADMIN ROUTES --- */}
        <Route path="/admin/doctors" element={<AdminRoute><DoctorsList /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><UsersList /></AdminRoute>} />
        <Route path="/admin/add-doctor" element={<AdminRoute><AddDoctor /></AdminRoute>} />

        {/* --- PUBLIC ROUTES --- */}
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;