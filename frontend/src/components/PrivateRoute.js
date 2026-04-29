import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children, requiredRole }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  
  if (!user) return <Navigate to="/login" />;
  
  if (requiredRole && user.role !== requiredRole && requiredRole !== "manager+") {
    return <Navigate to="/dashboard" />;
  }

  if (requiredRole === "manager+" && user.role !== "manager" && user.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default PrivateRoute;
