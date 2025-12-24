import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, Eye, EyeOff, LogIn, User, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { loginUser } from '../services/auth';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Appel à ton API FastAPI
      const response = await loginUser(formData);
      
      // Stocke les données
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify({
        username: response.data.username,
        roles: response.data.roles,
        loginTime: new Date().toISOString()
      }));

      setSuccess('Connexion réussie ! Redirection...');
      
      // Attendre un peu pour montrer le message de succès
      setTimeout(() => {
        // Détecte le rôle pour la redirection
        const userRoles = response.data.roles || [];
        
        if (userRoles.some(role => role.includes('ADMIN'))) {
          navigate('/admin');
        } else if (userRoles.some(role => role.includes('MANAGER'))) {
          navigate('/manager');
        } else if (userRoles.some(role => role.includes('AUDITOR'))) {
          navigate('/auditor');
        } else {
          navigate('/user');
        }
      }, 1500);

    } catch (err) {
      console.error('Login error:', err);
      
      // Messages d'erreur spécifiques
      if (err.response?.status === 401) {
        setError('Identifiants Oracle incorrects');
      } else if (err.response?.status === 400) {
        setError('Format de données invalide');
      } else if (err.response?.status === 500) {
        setError('Erreur serveur Oracle');
      } else if (!err.response) {
        setError('Impossible de contacter le serveur');
      } else {
        setError('Erreur de connexion');
      }
    } finally {
      setLoading(false);
    }
  };

  const demoAccounts = [
    { username: 'ADMIN_RH', password: 'admin123', role: 'Administrateur', color: 'bg-red-100 text-red-800' },
    { username: 'MANAGER_RH', password: 'manager123', role: 'Manager', color: 'bg-blue-100 text-blue-800' },
    { username: 'AUDITOR_RH', password: 'auditor123', role: 'Auditeur', color: 'bg-green-100 text-green-800' },
    { username: 'USER_RH', password: 'user123', role: 'Utilisateur', color: 'bg-purple-100 text-purple-800' }
  ];

  const fillDemoAccount = (account) => {
    setFormData({
      username: account.username,
      password: account.password
    });
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo et titre */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-600 rounded-2xl mb-4">
            <Database className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Oracle Database Portal</h1>
          <p className="text-gray-600">Utilisez vos identifiants Oracle Database</p>
        </div>

        {/* Carte de login */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center animate-fade-in">
                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center animate-fade-in">
                <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>{success}</span>
              </div>
            )}

            {/* Champ Username */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Nom d'utilisateur Oracle
                </div>
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value.toUpperCase()})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="ADMIN_RH"
                required
                autoComplete="username"
              />
            </div>

            {/* Champ Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                <div className="flex items-center">
                  <Lock className="w-4 h-4 mr-2" />
                  Mot de passe Oracle
                </div>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all pr-12"
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Connexion en cours...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  Se Connecter à Oracle
                </>
              )}
            </button>
          </form>

          {/* Comptes de démonstration */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-4">Comptes de test :</h3>
            <div className="grid grid-cols-2 gap-3">
              {demoAccounts.map((account, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => fillDemoAccount(account)}
                  className={`text-left p-3 border border-gray-200 rounded-lg hover:shadow-md transition-all ${account.color} hover:opacity-90`}
                >
                  <div className="font-medium">{account.username}</div>
                  <div className="text-xs opacity-75 mt-1">{account.role}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">
              ⚠️ Ces comptes doivent exister dans votre base Oracle
            </p>
          </div>
        </div>

        {/* Informations */}
        <div className="mt-6 text-center text-sm text-gray-500 space-y-1">
          <p>🔐 Authentification directe avec Oracle Database</p>
          <p>📊 Accès selon vos rôles Oracle existants</p>
          <p className="mt-4">
            <a href="/" className="text-blue-600 hover:text-blue-800 font-medium">
              ← Retour à l'accueil
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;