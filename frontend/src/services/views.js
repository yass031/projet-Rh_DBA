import api from './api';

export const viewsService = {
    
    // ============================================
    // ACCÈS AUX VUES/TABLES
    // ============================================
    
    /**
     * Lire n'importe quelle table ou view Oracle
     */
    async getTableView(name, limit = 100) {
        try {
            const response = await api.get(`/views/${name}?limit=${limit}`);
            return response.data;
        } catch (error) {
            console.error(`Erreur getTableView(${name}):`, error);
            throw error;
        }
    },
    
    /**
     * Liste globale des employés (vue V_EMPLOYE_GLOBAL)
     */
    async getEmployesGlobal() {
        try {
            const response = await api.get('/views/employes/global');
            return response.data;
        } catch (error) {
            console.error('Erreur getEmployesGlobal:', error);
            throw error;
        }
    },
    
    // ============================================
    // AUTHENTIFICATION
    // ============================================
    
    /**
     * Authentification avec identifiants Oracle
     */
    async login(username, password) {
        try {
            const response = await api.post('/views/login', { 
                username, 
                password 
            });
            
            // Si succès, stocker les infos
            if (response.data.status === 'success') {
                localStorage.setItem('user_roles', JSON.stringify(response.data.roles));
                localStorage.setItem('username', username);
            }
            
            return response.data;
        } catch (error) {
            console.error('Erreur login:', error);
            throw error;
        }
    },
    
    /**
     * Déconnexion
     */
    logout() {
        localStorage.removeItem('user_roles');
        localStorage.removeItem('username');
        // Vous pourriez ajouter un appel API pour logout côté serveur
    },
    
    /**
     * Vérifie si l'utilisateur est authentifié
     */
    isAuthenticated() {
        return !!localStorage.getItem('username');
    },
    
    /**
     * Récupère les rôles de l'utilisateur
     */
    getUserRoles() {
        const roles = localStorage.getItem('user_roles');
        return roles ? JSON.parse(roles) : [];
    },
    
    /**
     * Vérifie si l'utilisateur a un rôle spécifique
     */
    hasRole(role) {
        const roles = this.getUserRoles();
        return roles.includes(role);
    },
    
    /**
     * Récupère le nom d'utilisateur
     */
    getUsername() {
        return localStorage.getItem('username') || '';
    },
    
    // ============================================
    // FONCTIONS UTILITAIRES POUR LES VUES
    // ============================================
    
    /**
     * Formate une date pour l'affichage
     */
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },
    
    /**
     * Formate un montant monétaire
     */
    formatCurrency(amount) {
        if (amount === null || amount === undefined) return 'N/A';
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'EUR'
        }).format(amount);
    },
    
    /**
     * Vérifie si un contrat est actif
     */
    isContratActif(date_fin) {
        if (!date_fin) return true;
        const fin = new Date(date_fin);
        const aujourdhui = new Date();
        return fin > aujourdhui;
    },
    
    /**
     * Télécharge des données au format CSV
     */
    downloadCSV(data, filename) {
        if (!data || data.length === 0) return;
        
        const headers = Object.keys(data[0]);
        const csvRows = [
            headers.join(','),
            ...data.map(row => 
                headers.map(header => 
                    JSON.stringify(row[header] || '')
                ).join(',')
            )
        ];
        
        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    },
    
    /**
     * Exporte des données au format JSON
     */
    downloadJSON(data, filename) {
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        window.URL.revokeObjectURL(url);
    }
};

export default viewsService;