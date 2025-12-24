import api from './api';

export const proceduresService = {
    
    // ============================================
    // PROCÉDURES D'AJOUT/CREATION
    // ============================================
    
    /**
     * Affecte un employé à un poste
     */
    async affecterEmployePoste(p_empid, p_posteid) {
        try {
            const response = await api.post('/procedures/affecter_employe_poste', {
                p_empid, 
                p_posteid
            });
            return response.data;
        } catch (error) {
            console.error('Erreur affecterEmployePoste:', error);
            throw error;
        }
    },
    
    /**
     * Ajoute un nouveau département
     */
    async ajouterDepartement(p_deptnom, p_local) {
        try {
            const response = await api.post('/procedures/ajouter_departement', {
                p_deptnom, 
                p_local
            });
            return response.data;
        } catch (error) {
            console.error('Erreur ajouterDepartement:', error);
            throw error;
        }
    },
    
    /**
     * Ajoute une nouvelle formation
     */
    async ajouterFormation(p_titre, p_organisme, p_date_form, p_duree) {
        try {
            const response = await api.post('/procedures/ajouter_formation', { 
                p_titre, 
                p_organisme, 
                p_date_form, 
                p_duree 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur ajouterFormation:', error);
            throw error;
        }
    },
    
    /**
     * Ajoute un nouveau poste
     */
    async ajouterPoste(p_posteid, p_intitule, p_desc, p_niveau) {
        try {
            const response = await api.post('/procedures/ajouter_poste', { 
                p_posteid, 
                p_intitule, 
                p_desc, 
                p_niveau 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur ajouterPoste:', error);
            throw error;
        }
    },
    
    /**
     * Insère un nouvel employé
     */
    async insererEmploye(employeData) {
        try {
            const response = await api.post('/procedures/inserer_employe', employeData);
            return response.data;
        } catch (error) {
            console.error('Erreur insererEmploye:', error);
            throw error;
        }
    },
    
    /**
     * Insère un nouveau contrat
     */
    async insertContrat(p_type_contrat, p_date_debut, p_date_fin, p_salaire, p_id_emp) {
        try {
            const response = await api.post('/procedures/insert_contrat', { 
                p_type_contrat, 
                p_date_debut, 
                p_date_fin, 
                p_salaire, 
                p_id_emp 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur insertContrat:', error);
            throw error;
        }
    },
    
    /**
     * Inscrit un employé à une formation
     */
    async inscrireEmpFormation(p_id_emp, p_id_form, p_note = null) {
        try {
            const response = await api.post('/procedures/inscrire_emp_formation', { 
                p_id_emp, 
                p_id_form, 
                p_note 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur inscrireEmpFormation:', error);
            throw error;
        }
    },
    
    // ============================================
    // PROCÉDURES DE MODIFICATION
    // ============================================
    
    /**
     * Modifie une formation existante
     */
    async modifierFormation(p_id_form, p_titre, p_organisme, p_date_form, p_duree) {
        try {
            const response = await api.put('/procedures/modifier_formation', { 
                p_id_form, 
                p_titre, 
                p_organisme, 
                p_date_form, 
                p_duree 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur modifierFormation:', error);
            throw error;
        }
    },
    
    /**
     * Modifie la note d'un employé pour une formation
     */
    async modifierNoteEmpFormation(p_id_emp, p_id_form, p_note) {
        try {
            const response = await api.put('/procedures/modifier_note_emp_formation', { 
                p_id_emp, 
                p_id_form, 
                p_note 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur modifierNoteEmpFormation:', error);
            throw error;
        }
    },
    
    /**
     * Modifie un poste existant
     */
    async modifierPoste(p_posteid, p_intitule, p_desc, p_niveau) {
        try {
            const response = await api.put('/procedures/modifier_poste', { 
                p_posteid, 
                p_intitule, 
                p_desc, 
                p_niveau 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur modifierPoste:', error);
            throw error;
        }
    },
    
    /**
     * Modifie l'affectation d'un employé
     */
    async modifierAffectation(p_id, p_poste, p_dept) {
        try {
            const response = await api.put('/procedures/modifier_affectation', { 
                p_id, 
                p_poste, 
                p_dept 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur modifierAffectation:', error);
            throw error;
        }
    },
    
    /**
     * Modifie les informations d'un employé
     */
    async modifierEmploye(employeData) {
        try {
            const response = await api.put('/procedures/modifier_employe', employeData);
            return response.data;
        } catch (error) {
            console.error('Erreur modifierEmploye:', error);
            throw error;
        }
    },
    
    /**
     * Modifie le salaire d'un employé
     */
    async modifierSalaire(p_id, p_nouveau_salaire) {
        try {
            const response = await api.put('/procedures/modifier_salaire', { 
                p_id, 
                p_nouveau_salaire 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur modifierSalaire:', error);
            throw error;
        }
    },
    
    /**
     * Met à jour un département
     */
    async updateDepartement(p_id_dept, p_nom, p_localisation) {
        try {
            const response = await api.put('/procedures/update_departement', { 
                p_id_dept, 
                p_nom, 
                p_localisation 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur updateDepartement:', error);
            throw error;
        }
    },
    
    // ============================================
    // PROCÉDURES DE GESTION DES CONTRATS
    // ============================================
    
    /**
     * Renouvelle un contrat
     */
    async renewContrat(p_id_contrat, p_new_date_fin) {
        try {
            const response = await api.put('/procedures/renew_contrat', { 
                p_id_contrat, 
                p_new_date_fin 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur renewContrat:', error);
            throw error;
        }
    },
    
    /**
     * Termine un contrat
     */
    async terminateContrat(p_id_contrat, p_date_fin) {
        try {
            const response = await api.put('/procedures/terminate_contrat', { 
                p_id_contrat, 
                p_date_fin 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur terminateContrat:', error);
            throw error;
        }
    },
    
    // ============================================
    // PROCÉDURES DE GESTION DES CONGÉS
    // ============================================
    
    /**
     * Demande un congé pour un employé
     */
    async demanderConge(p_emp_id, p_type, p_date_debut, p_date_fin) {
        try {
            const response = await api.post('/procedures/demander_conge', { 
                p_emp_id, 
                p_type, 
                p_date_debut, 
                p_date_fin 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur demanderConge:', error);
            throw error;
        }
    },
    
    /**
     * Traite une demande de congé
     */
    async traiterConge(p_id_conge, p_statut) {
        try {
            const response = await api.put('/procedures/traiter_conge', { 
                p_id_conge, 
                p_statut 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur traiterConge:', error);
            throw error;
        }
    },
    
    // ============================================
    // PROCÉDURES DE GESTION DES SALAIRES
    // ============================================
    
    /**
     * Propose un changement de salaire
     */
    async proposeSalaryChange(p_id_emp, p_new_salary, p_proposed_by, p_motif) {
        try {
            const response = await api.post('/procedures/propose_salary_change', { 
                p_id_emp, 
                p_new_salary, 
                p_proposed_by, 
                p_motif 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur proposeSalaryChange:', error);
            throw error;
        }
    },
    
    /**
     * Approuve une demande de changement de salaire
     */
    async approveSalaryChange(p_request_id, p_reviewer) {
        try {
            const response = await api.post('/procedures/approve_salary_change', { 
                p_request_id, 
                p_reviewer 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur approveSalaryChange:', error);
            throw error;
        }
    },
    
    /**
     * Rejette une demande de changement de salaire
     */
    async rejectSalaryChange(p_request_id, p_reviewer, p_comment) {
        try {
            const response = await api.post('/procedures/reject_salary_change', { 
                p_request_id, 
                p_reviewer, 
                p_comment 
            });
            return response.data;
        } catch (error) {
            console.error('Erreur rejectSalaryChange:', error);
            throw error;
        }
    },
    
    // ============================================
    // PROCÉDURES DE RÉCUPÉRATION (REF CURSOR)
    // ============================================
    
    /**
     * Récupère les demandes de salaire d'un manager
     */
    async getManagerRequests(p_manager) {
        try {
            const response = await api.get(`/procedures/get_manager_requests/${p_manager}`);
            return response.data;
        } catch (error) {
            console.error('Erreur getManagerRequests:', error);
            throw error;
        }
    },
    
    /**
     * Récupère toutes les demandes de salaire en attente
     */
    async getPendingSalaryRequests() {
        try {
            const response = await api.get('/procedures/get_pending_salary_requests');
            return response.data;
        } catch (error) {
            console.error('Erreur getPendingSalaryRequests:', error);
            throw error;
        }
    },
    
    /**
     * Liste tous les postes avec nombre d'employés
     */
    async listerPostes() {
        try {
            const response = await api.get('/procedures/lister_postes');
            return response.data;
        } catch (error) {
            console.error('Erreur listerPostes:', error);
            throw error;
        }
    },
    
    /**
     * Récupère l'historique d'un contrat
     */
    async getContratHistory(p_id_contrat) {
        try {
            const response = await api.get(`/procedures/get_contrat_history/${p_id_contrat}`);
            return response.data;
        } catch (error) {
            console.error('Erreur getContratHistory:', error);
            throw error;
        }
    },
    
    // ============================================
    // FONCTIONS UTILITAIRES
    // ============================================
    
    /**
     * Exécute une procédure Oracle de manière générique
     */
    async executeProcedureGeneric(procedure_name, params = {}) {
        try {
            const response = await api.post(`/procedures/${procedure_name}`, params);
            return response.data;
        } catch (error) {
            console.error('Erreur executeProcedureGeneric:', error);
            throw error;
        }
    },
    
    /**
     * Vérifie qu'une procédure existe
     */
    async testProcedure(procedure_name) {
        try {
            const response = await api.get(`/procedures/test/${procedure_name}`);
            return response.data;
        } catch (error) {
            console.error('Erreur testProcedure:', error);
            throw error;
        }
    },
    
    /**
     * Liste toutes les procédures disponibles
     */
    async listProcedures() {
        try {
            const response = await api.get('/procedures/list');
            return response.data;
        } catch (error) {
            console.error('Erreur listProcedures:', error);
            throw error;
        }
    }
};

export default proceduresService;