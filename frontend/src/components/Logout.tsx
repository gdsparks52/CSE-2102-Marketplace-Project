import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Logout: React.FC = () => {
  const { logout } = useAuth();

  useEffect(() => {
    // 1. Run the logout function (clears Context + LocalStorage)
    logout();
  }, [logout]);

  // 2. Redirect user to Login page
  return <Navigate to="/" replace />;
};

export default Logout;