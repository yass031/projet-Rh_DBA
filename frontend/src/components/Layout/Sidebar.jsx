import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Database, 
  Users, 
  FileText, 
  BarChart3, 
  Settings,
  Shield,
  Key,
  History
} from 'lucide-react';

const Sidebar = ({ user }) => {
  const navigationItems = [
    {
      name: 'Tableau de bord',
      href: user?.roles?.some(r => r.includes('ADMIN')) ? '/admin' : 
            user?.roles?.some(r => r.includes('MANAGER')) ? '/manager' :
            user?.roles?.some(r => r.includes('AUDITOR')) ? '/auditor' : '/user',
      icon: Home,
      allowedRoles: ['ADMIN', 'MANAGER', 'AUDITOR', 'USER']
    },
    {
      name: 'Tables & Vues',
      href: '/data',
      icon: Database,
      allowedRoles: ['ADMIN', 'MANAGER', 'AUDITOR']
    },
    {
      name: 'Procédures',
      href: '/procedures',
      icon: Key,
      allowedRoles: ['ADMIN', 'MANAGER']
    },
    {
      name: 'Fonctions',
      href: '/functions',
      icon: FileText,
      allowedRoles: ['ADMIN', 'MANAGER', 'AUDITOR']
    },
    {
      name: 'Utilisateurs',
      href: '/users',
      icon: Users,
      allowedRoles: ['ADMIN']
    },
    {
      name: 'Rapports',
      href: '/reports',
      icon: BarChart3,
      allowedRoles: ['ADMIN', 'MANAGER', 'AUDITOR']
    },
    {
      name: 'Audit Logs',
      href: '/audit',
      icon: History,
      allowedRoles: ['ADMIN', 'AUDITOR']
    },
    {
      name: 'Sécurité',
      href: '/security',
      icon: Shield,
      allowedRoles: ['ADMIN']
    },
    {
      name: 'Paramètres',
      href: '/settings',
      icon: Settings,
      allowedRoles: ['ADMIN']
    }
  ];
  
  const userRoles = user?.roles || [];
  const hasAccess = (allowedRoles) => {
    return allowedRoles.some(allowedRole => 
      userRoles.some(userRole => 
        userRole.toUpperCase().includes(allowedRole.toUpperCase())
      )
    );
  };
  
  const filteredItems = navigationItems.filter(item => hasAccess(item.allowedRoles));
  
  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex-1 flex flex-col min-h-0 border-r border-gray-200 bg-white">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <nav className="flex-1 px-4 space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) => `
                    group flex items-center px-3 py-2 text-sm font-medium rounded-lg
                    ${isActive 
                      ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }
                    transition-colors
                  `}
                >
                  <Icon className="mr-3 flex-shrink-0 h-5 w-5" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>
        
        {/* Footer de la sidebar */}
        <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
          <div className="flex-shrink-0 w-full group block">
            <div className="flex items-center">
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">
                  {user?.username || 'Invité'}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.roles?.[0]?.replace('_RH', '') || 'Non connecté'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;