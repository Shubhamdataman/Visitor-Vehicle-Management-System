import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box } from '@mui/material';

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();

  // If user is not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Otherwise, render the child routes (protected content)
  return (
    <Box>
      {/* You can add common layout elements like headers here */}
      <Outlet />
    </Box>
  );
};

export default ProtectedRoute;
