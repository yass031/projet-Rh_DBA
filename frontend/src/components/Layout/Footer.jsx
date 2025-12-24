import React from 'react';
import { Database, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Database className="w-8 h-8 text-primary-400" />
              <span className="text-xl font-bold">Oracle API Portal</span>
            </div>
            <p className="text-gray-400 text-sm">
              Interface web moderne pour la gestion des bases de données Oracle.
              Exécutez des procédures, consultez des vues et gérez vos données via une API REST sécurisée.
            </p>
          </div>
          
          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition-colors">Accueil</a></li>
              <li><a href="/login" className="hover:text-white transition-colors">Connexion</a></li>
              <li><a href="/docs" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="/api" className="hover:text-white transition-colors">API Reference</a></li>
            </ul>
          </div>
          
          {/* Contact et support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/help" className="hover:text-white transition-colors">Aide</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="/security" className="hover:text-white transition-colors">Sécurité</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors">Confidentialité</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Oracle API Portal. Tous droits réservés.
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <span className="text-xs text-gray-500">
              Version 1.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;