import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps { /*Route wrapper props*/
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user } = useAuth(); /*Current user state*/

  if (!user) {
    return <Navigate to="/" replace />; /*Redirect if not logged in*/
  }

  return <>{children}</>; /*Render protected content*/
};

export default ProtectedRoute;
