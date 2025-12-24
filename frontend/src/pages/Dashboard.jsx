import React from 'react';
import { Database, Shield, Users, BarChart3, Lock, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const features = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Gestion Oracle Complète",
      description: "Accédez à toutes vos bases de données Oracle via une API REST moderne"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Sécurité Multi-niveaux",
      description: "4 niveaux d'accès : Admin, Manager, Auditor, User avec permissions distinctes"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Authentification Oracle Native",
      description: "Utilisez vos identifiants Oracle existants pour vous connecter"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Visualisation des Données",
      description: "Consultez tables, vues et exécutez procédures stockées en temps réel"
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Contrôle d'Accès Granulaire",
      description: "Chaque rôle a des permissions spécifiques selon votre configuration Oracle"
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "API REST Performante",
      description: "Interface moderne pour interagir avec vos bases de données Oracle"
    }
  ];

  const userRoles = [
    {
      role: "ADMIN_RH",
      description: "Accès complet à toutes les fonctionnalités",
      permissions: ["Toutes les tables", "Toutes les procédures", "Gestion des utilisateurs"],
      color: "bg-red-50 text-red-700 border-red-200"
    },
    {
      role: "MANAGER_RH",
      description: "Gestion opérationnelle",
      permissions: ["Tables métier", "Procédures spécifiques", "Rapports"],
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      role: "AUDITOR_RH",
      description: "Audit et consultation",
      permissions: ["Consultation en lecture seule", "Historiques", "Logs"],
      color: "bg-green-50 text-green-700 border-green-200"
    },
    {
      role: "USER_RH",
      description: "Utilisateur standard",
      permissions: ["Tables limitées", "Fonctions basiques", "Données personnelles"],
      color: "bg-purple-50 text-purple-700 border-purple-200"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <Database className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">Oracle API Portal</span>
            </div>
            <div>
              <Link
                to="/login"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
              >
                Se Connecter
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Portail d'Administration
              <span className="block text-primary-600">Oracle Database</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              Interface web moderne pour gérer vos bases de données Oracle. 
              Exécutez des procédures, consultez des vues et gérez vos données 
              via une API REST sécurisée.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10 transition-all hover:scale-105"
              >
                Commencer Maintenant
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all"
              >
                En Savoir Plus
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Fonctionnalités Principales</h2>
            <p className="text-lg text-gray-600">Tout ce dont vous avez besoin pour gérer vos bases Oracle</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center p-3 bg-primary-100 text-primary-600 rounded-lg mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Roles Section */}
      <div className="py-16 bg-gradient-to-r from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Rôles d'Accès</h2>
            <p className="text-lg text-gray-600">Connectez-vous avec vos identifiants Oracle existants</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userRoles.map((role, index) => (
              <div key={index} className={`bg-white rounded-xl p-6 border-2 ${role.color} hover:shadow-xl transition-all hover:-translate-y-1`}>
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-opacity-20 bg-current">
                    {role.role}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{role.description}</h3>
                <ul className="space-y-2">
                  {role.permissions.map((perm, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {perm}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t">
                  <span className="text-sm text-gray-500">Utilisez vos identifiants Oracle</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à Commencer ?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Connectez-vous avec vos identifiants Oracle et commencez à gérer vos bases de données 
            via notre interface moderne et sécurisée.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10 transition-all hover:scale-105"
          >
            Se Connecter Maintenant
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Database className="w-6 h-6 text-primary-400" />
              <span className="text-lg font-semibold">Oracle API Portal</span>
            </div>
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Interface d'administration Oracle Database. Tous droits réservés.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;