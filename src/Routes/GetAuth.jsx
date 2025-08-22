import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const GetAuth = () => {
  // If logged in → go to dashboard; else → show public page
  return !localStorage.getItem('email') 
    ? <Outlet /> 
    : <Navigate to="/dashboard" />;
};

export default GetAuth;
