// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react"; // Using Clerk for authentication

const ProtectedRoute = ({ children }) => {
  const { user } = useUser(); // get logged-in user info

  if (!user) {
    // Not logged in, redirect to home
    return <Navigate to="/" replace />;
  }

  return children; // Logged in, allow access
};

export default ProtectedRoute;
