import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole }) => {
  // Récupère l'utilisateur depuis localStorage
  const userStr = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  
  // Si pas de token, redirige vers login
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  let user = null;
  try {
    user = userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    console.error('Error parsing user data:', e);
  }
  
  // Si rôle requis, vérifie les permissions
  if (requiredRole && user) {
    const userRoles = user.roles || [];
    const hasRole = userRoles.some(role => {
      const roleUpper = role.toUpperCase();
      const requiredUpper = requiredRole.toUpperCase();
      
      // Vérifie si le rôle contient le mot requis (ex: "ADMIN_RH" contient "ADMIN")
      return roleUpper.includes(requiredUpper) || requiredUpper.includes(roleUpper);
    });
    
    if (!hasRole) {
      // Redirige vers une page d'accès refusé ou dashboard général
      return <Navigate to="/" replace />;
    }
  }
  
  return children;
};

export default ProtectedRoute;