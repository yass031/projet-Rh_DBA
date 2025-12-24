import api from './api';

export const loginUser = async (credentials) => {
  try {
    console.log('Tentative de connexion avec:', credentials.username);
    
    // Appel à votre endpoint FastAPI /views/login
    const response = await api.post('/views/login', {
      username: credentials.username,
      password: credentials.password
    });
    
    console.log('Réponse du backend:', response.data);
    
    // Créer l'objet utilisateur
    const userData = {
      username: credentials.username,
      roles: response.data.roles || [],
      loginTime: new Date().toISOString()
    };
    
    // Stocker dans localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    return {
      success: true,
      data: userData,
      message: 'Connexion réussie'
    };
    
  } catch (error) {
    console.error('Erreur de connexion:', error);
    
    let errorMessage = 'Erreur de connexion';
    
    if (error.response?.status === 401) {
      errorMessage = 'Identifiants incorrects';
    } else if (error.response?.status === 500) {
      errorMessage = 'Erreur serveur Oracle';
    } else if (!error.response) {
      errorMessage = 'Serveur inaccessible';
    }
    
    throw new Error(errorMessage);
  }
};

export const logoutUser = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  window.location.href = '/login';
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (e) {
      console.error('Error parsing user:', e);
      return null;
    }
  }
  return null;
};

export const isAuthenticated = () => {
  return localStorage.getItem('user') !== null;
};

export const getUserRole = () => {
  const user = getCurrentUser();
  if (!user || !user.roles || user.roles.length === 0) {
    return null;
  }
  
  // Retourne le premier rôle (ou vous pouvez implémenter une logique plus complexe)
  return user.roles[0];
};