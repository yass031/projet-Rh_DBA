import api from './api';  // Importez votre instance axios

export const fonctionsService = {
    
    // ============================================
    // FONCTIONS AVEC PARAMÈTRES
    // ============================================
    
    /**
     * Calcule la durée en jours d'un contrat
     */
    async contratDureeJours(p_id_contrat) {
        try {
            const response = await api.get(`/functions/contrat_duree_jours/${p_id_contrat}`);
            return response.data;
        } catch (error) {
            console.error('Erreur contratDureeJours:', error);
            throw error;
        }
    },
    
    /**
     * Compte le nombre d'employés pour un poste
     */
    async countEmployesPoste(p_posteid) {
        try {
            const response = await api.get(`/functions/count_employes_poste/${p_posteid}`);
            return response.data;
        } catch (error) {
            console.error('Erreur countEmployesPoste:', error);
            throw error;
        }
    },
    
    /**
     * Vérifie si un employé a un contrat actif
     */
    async empAContratActif(p_id_emp) {
        try {
            const response = await api.get(`/functions/emp_a_contrat_actif/${p_id_emp}`);
            return response.data;
        } catch (error) {
            console.error('Erreur empAContratActif:', error);
            throw error;
        }
    },
    
    /**
     * Vérifie si un employé est déjà inscrit à une formation
     */
    async empDejaForme(p_id_emp, p_id_form) {
        try {
            const response = await api.get(`/functions/emp_deja_forme?p_id_emp=${p_id_emp}&p_id_form=${p_id_form}`);
            return response.data;
        } catch (error) {
            console.error('Erreur empDejaForme:', error);
            throw error;
        }
    },
    
    /**
     * Récupère l'intitulé d'un poste
     */
    async intitulePoste(p_posteid) {
        try {
            const response = await api.get(`/functions/intitule_poste/${p_posteid}`);
            return response.data;
        } catch (error) {
            console.error('Erreur intitulePoste:', error);
            throw error;
        }
    },
    
    /**
     * Compte le nombre d'employés par département
     */
    async nbEmpParDept(p_id_dept) {
        try {
            const response = await api.get(`/functions/nb_emp_par_dept/${p_id_dept}`);
            return response.data;
        } catch (error) {
            console.error('Erreur nbEmpParDept:', error);
            throw error;
        }
    },
    
    /**
     * Récupère le salaire depuis le contrat actif d'un employé
     */
    async salaireDepuisContratActif(p_id_emp) {
        try {
            const response = await api.get(`/functions/salaire_depuis_contrat_actif/${p_id_emp}`);
            return response.data;
        } catch (error) {
            console.error('Erreur salaireDepuisContratActif:', error);
            throw error;
        }
    },
    
    /**
     * Retourne le nombre d'employés inscrits dans une formation
     */
    async nbEmployesFormation(id_formation) {
        try {
            const response = await api.get(`/functions/nb-employes-formation/${id_formation}`);
            return response.data;
        } catch (error) {
            console.error('Erreur nbEmployesFormation:', error);
            throw error;
        }
    },
    
    // ============================================
    // FONCTIONS SANS PARAMÈTRES
    // ============================================
    
    /**
     * Retourne le nombre total de départements
     */
    async nbrDepartements() {
        try {
            const response = await api.get('/functions/nbr_departements');
            return response.data;
        } catch (error) {
            console.error('Erreur nbrDepartements:', error);
            throw error;
        }
    },
    
    /**
     * Retourne le nombre total d'employés
     */
    async nbEmployes() {
        try {
            const response = await api.get('/functions/nb_employes');
            return response.data;
        } catch (error) {
            console.error('Erreur nbEmployes:', error);
            throw error;
        }
    },
    
    /**
     * Retourne le nombre de contrats actifs
     */
    async nbContratsActifs() {
        try {
            const response = await api.get('/functions/nb-contrats-actifs');
            return response.data;
        } catch (error) {
            console.error('Erreur nbContratsActifs:', error);
            throw error;
        }
    },
    
    /**
     * Retourne le nombre total de formations
     */
    async nbFormations() {
        try {
            const response = await api.get('/functions/nb-formations');
            return response.data;
        } catch (error) {
            console.error('Erreur nbFormations:', error);
            throw error;
        }
    },
    
    /**
     * Retourne le nombre total de postes
     */
    async nbPostes() {
        try {
            const response = await api.get('/functions/nb-postes');
            return response.data;
        } catch (error) {
            console.error('Erreur nbPostes:', error);
            throw error;
        }
    },
    
    // ============================================
    // FONCTIONS GÉNÉRIQUES
    // ============================================
    
    /**
     * Exécute une fonction Oracle de manière générique
     */
    async executeFunctionGeneric(function_name, params = {}) {
        try {
            const response = await api.post(`/functions/${function_name}`, params);
            return response.data;
        } catch (error) {
            console.error('Erreur executeFunctionGeneric:', error);
            throw error;
        }
    },
    
    /**
     * Récupère les informations détaillées d'une fonction
     */
    async getFunctionInfo(function_name) {
        try {
            const response = await api.get(`/functions/info/${function_name}`);
            return response.data;
        } catch (error) {
            console.error('Erreur getFunctionInfo:', error);
            throw error;
        }
    },
    
    /**
     * Liste toutes les fonctions disponibles
     */
    async listAllFunctions() {
        try {
            const response = await api.get('/functions/list');
            return response.data;
        } catch (error) {
            console.error('Erreur listAllFunctions:', error);
            throw error;
        }
    }
};

export default fonctionsService;