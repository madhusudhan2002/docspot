import React from "react";
import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  if (localStorage.getItem("token")) {
    return <Navigate to="/" />; // If logged in, force them to Home
  } else {
    return children; // If not logged in, let them see Login/Register
  }
}