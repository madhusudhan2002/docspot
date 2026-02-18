import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function AdminRoute({ children }) {
  const { user } = useSelector((state) => state.user);

  // 1. Check if we have a user logged in
  if (user) {
    // 2. Check if that user is an Admin
    if (user.isAdmin) {
      // Success! Show the Admin Page
      return children;
    } else {
      // Logged in, but NOT an Admin -> Kick them to Home Page
      return <Navigate to="/" />;
    }
  } else {
    // 3. Not logged in at all -> Kick them to Login Page
    return <Navigate to="/login" />;
  }
}