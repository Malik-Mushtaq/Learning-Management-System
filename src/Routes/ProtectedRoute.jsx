import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // If logged in → show protected page; else → go to login
  return localStorage.getItem('email') 
    ? <Outlet /> 
    : <Navigate to="/" />;
};

export default ProtectedRoute;
