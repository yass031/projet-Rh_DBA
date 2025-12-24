import React, { useState } from 'react';
import {
  Users,
  Briefcase,
  FileText,
  Building,
  GraduationCap,
  Calendar,
  Database,
  Code,
  Eye,
  ChevronDown,
  ChevronRight,
  Home,
  BarChart3
} from 'lucide-react';

const AdminSidebar = ({ activeModule, setActiveModule, activeSubModule, setActiveSubModule }) => {
  const [expandedItems, setExpandedItems] = useState({});

  const modules = {
    employees: {
      icon: <Users className="w-5 h-5" />,
      name: 'Employés',
      color: 'text-blue-600 bg-blue-50',
      procedures: ['afficher_employe', 'inserer_employe', 'modifier_employe', 'modifier_salaire', 'modifier_affectation'],
      functions: ['fn_age_employe', 'fn_anciennete', 'fn_emp_existe', 'fn_get_nom_complet', 'fn_get_salaire', 'fn_emp_a_contrat_actif', 'fn_email_disponible', 'fn_tel_disponible']
    },
    postes: {
      icon: <Briefcase className="w-5 h-5" />,
      name: 'Postes',
      color: 'text-green-600 bg-green-50',
      procedures: ['ajouter_poste', 'modifier_poste', 'affecter_employe_poste', 'lister_postes'],
      functions: ['fn_intitule_poste', 'fn_count_employes_poste']
    },
    contrats: {
      icon: <FileText className="w-5 h-5" />,
      name: 'Contrats',
      color: 'text-purple-600 bg-purple-50',
      procedures: ['insert_contrat', 'renew_contrat', 'set_contrat_statut', 'terminate_contrat', 'get_contrat_history'],
      functions: ['fn_contrat_duree_jours', 'fn_salaire_depuis_contrat_actif', 'fn_emp_info_avec_contrat', 'fn_emp_info_et_tous_contrats']
    },
    departements: {
      icon: <Building className="w-5 h-5" />,
      name: 'Départements',
      color: 'text-orange-600 bg-orange-50',
      procedures: ['ajouter_departement', 'update_departement'],
      functions: ['fn_nom_departement', 'fn_nb_emp_par_dept', 'func_nbr_departements']
    },
    formations: {
      icon: <GraduationCap className="w-5 h-5" />,
      name: 'Formations',
      color: 'text-indigo-600 bg-indigo-50',
      procedures: ['ajouter_formation', 'modifier_formation', 'inscrire_emp_formation', 'modifier_note_emp_formation'],
      functions: ['fn_formation_date_valide', 'fn_formation_duree_valide', 'fn_emp_deja_forme', 'fn_note_valide']
    },
    conges: {
      icon: <Calendar className="w-5 h-5" />,
      name: 'Congés',
      color: 'text-pink-600 bg-pink-50',
      procedures: ['demander_conge', 'traiter_conge'],
      functions: ['fn_conge_chevauche', 'fn_conge_dates_valides']
    },
    salaires: {
      icon: <BarChart3 className="w-5 h-5" />,
      name: 'Salaires',
      color: 'text-red-600 bg-red-50',
      procedures: ['propose_salary_change', 'approve_salary_change', 'reject_salary_change', 'get_pending_salary_requests', 'get_manager_requests'],
      functions: []
    }
  };

  const toggleItem = (item) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const isItemExpanded = (item) => expandedItems[item] || false;

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      {/* Logo et titre */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Admin RH</h2>
            <p className="text-xs text-gray-500">Gestion Oracle</p>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="p-4">
        <button
          onClick={() => {
            setActiveModule('dashboard');
            setActiveSubModule('overview');
          }}
          className={`w-full flex items-center p-3 rounded-lg mb-2 ${activeModule === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`}
        >
          <Home className="w-5 h-5 mr-3" />
          <span className="font-medium">Tableau de bord</span>
        </button>
      </div>

      {/* Modules par table */}
      <div className="px-4 pb-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Gestion par Table
        </h3>
        
        <div className="space-y-1">
          {Object.entries(modules).map(([key, module]) => (
            <div key={key}>
              <button
                onClick={() => {
                  toggleItem(key);
                  setActiveModule(key);
                  setActiveSubModule('procedures');
                }}
                className={`w-full flex items-center justify-between p-3 rounded-lg ${activeModule === key ? module.color.replace('bg-', 'bg-opacity-20 ') + ' ' + module.color.split(' ')[0] : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg mr-3 ${module.color}`}>
                    {module.icon}
                  </div>
                  <span className="font-medium">{module.name}</span>
                </div>
                {isItemExpanded(key) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
              
              {isItemExpanded(key) && (
                <div className="ml-4 mt-1 space-y-1">
                  {/* Procédures */}
                  <button
                    onClick={() => setActiveSubModule('procedures')}
                    className={`w-full text-left flex items-center p-2 px-4 rounded ${activeSubModule === 'procedures' && activeModule === key ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Code className="w-4 h-4 mr-2" />
                    <span className="text-sm">Procédures ({module.procedures.length})</span>
                  </button>
                  
                  {/* Fonctions */}
                  <button
                    onClick={() => setActiveSubModule('functions')}
                    className={`w-full text-left flex items-center p-2 px-4 rounded ${activeSubModule === 'functions' && activeModule === key ? 'bg-green-50 text-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Code className="w-4 h-4 mr-2" />
                    <span className="text-sm">Fonctions ({module.functions.length})</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Espaces génériques */}
      <div className="px-4 pb-4 border-t border-gray-200 pt-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Espaces Utilitaires
        </h3>
        
        <div className="space-y-1">
          <button
            onClick={() => {
              setActiveModule('all-procedures');
              setActiveSubModule('list');
            }}
            className={`w-full flex items-center p-3 rounded-lg ${activeModule === 'all-procedures' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <Code className="w-5 h-5 mr-3" />
            <span className="font-medium">Toutes les procédures</span>
          </button>
          
          <button
            onClick={() => {
              setActiveModule('all-functions');
              setActiveSubModule('list');
            }}
            className={`w-full flex items-center p-3 rounded-lg ${activeModule === 'all-functions' ? 'bg-green-50 text-green-600' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <Code className="w-5 h-5 mr-3" />
            <span className="font-medium">Toutes les fonctions</span>
          </button>
          
          <button
            onClick={() => {
              setActiveModule('views');
              setActiveSubModule('list');
            }}
            className={`w-full flex items-center p-3 rounded-lg ${activeModule === 'views' ? 'bg-purple-50 text-purple-600' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <Eye className="w-5 h-5 mr-3" />
            <span className="font-medium">Vues Oracle</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;