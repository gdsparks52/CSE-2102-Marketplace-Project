import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const loggedIn = !!sessionStorage.getItem("user"); //store user object instead of just "true"

  if (!loggedIn) {
    return <Navigate to="/" replace />;}

  return <>{children}</>;};

export default ProtectedRoute;
