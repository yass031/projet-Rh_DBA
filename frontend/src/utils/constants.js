export const API_BASE_URL = 'http://localhost:8000';

export const USER_ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER', 
  AUDITOR: 'AUDITOR',
  USER: 'USER'
};

export const ROLE_CONFIG = {
  ADMIN: {
    name: 'Administrateur',
    color: 'red',
    permissions: [
      'Accès complet à toutes les tables',
      'Exécution de toutes les procédures',
      'Gestion des utilisateurs',
      'Configuration système'
    ]
  },
  MANAGER: {
    name: 'Manager',
    color: 'blue',
    permissions: [
      'Accès aux tables métier',
      'Exécution de procédures spécifiques',
      'Génération de rapports',
      'Supervision des données'
    ]
  },
  AUDITOR: {
    name: 'Auditeur',
    color: 'green',
    permissions: [
      'Consultation en lecture seule',
      'Accès aux logs et historiques',
      'Génération de rapports d\'audit',
      'Vérification des données'
    ]
  },
  USER: {
    name: 'Utilisateur',
    color: 'purple',
    permissions: [
      'Accès aux données personnelles',
      'Exécution de fonctions limitées',
      'Consultation des informations basiques'
    ]
  }
};

export const ENDPOINTS = {
  LOGIN: '/views/login',
  VIEWS: '/views',
  PROCEDURES: '/procedures',
  FUNCTIONS: '/functions',
  TABLES: '/views/tables',
  VIEW_DETAILS: (viewName) => `/views/${viewName}`,
  EXECUTE_PROCEDURE: (procedureName) => `/procedures/${procedureName}`,
  EXECUTE_FUNCTION: (functionName) => `/functions/${functionName}`
};

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Identifiants Oracle invalides',
  NETWORK_ERROR: 'Erreur de connexion au serveur',
  UNAUTHORIZED: 'Accès non autorisé',
  NOT_FOUND: 'Ressource non trouvée',
  SERVER_ERROR: 'Erreur serveur',
  ORACLE_ERROR: 'Erreur Oracle Database'
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Connexion réussie',
  OPERATION_SUCCESS: 'Opération réussie',
  DATA_LOADED: 'Données chargées avec succès'
};