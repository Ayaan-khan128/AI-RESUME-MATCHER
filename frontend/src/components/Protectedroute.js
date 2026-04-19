// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const Protectedroute = ({ children }) => {
  const token = localStorage.getItem("token");
  console.log("Checking token in Protectedroute:", token);
  if (!token) {
    console.log("Redirecting to /login");
    // if not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }
  return children; // if logged in, allow access
};

export default Protectedroute;
