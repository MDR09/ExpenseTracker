import React from 'react';

const ProtectedRoute = ({ isAuthenticated, children }) => {
  return isAuthenticated ? children : null;
};

export default ProtectedRoute;
