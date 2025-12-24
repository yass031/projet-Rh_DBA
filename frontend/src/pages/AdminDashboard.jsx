import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  FileText, 
  Database, 
  Play, 
  RefreshCw,
  Search,
  Download,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import fonctionsService from '../services/fonctions.js';
import proceduresService from '../services/procedures.js';
import viewsService from '../services/views.js';

const AdminDashboard = () => {
  // États pour les différents types de données
  const [activeTab, setActiveTab] = useState('fonctions');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [employes, setEmployes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // AJOUTEZ cet état pour la procédure sélectionnée
  const [selectedProcedure, setSelectedProcedure] = useState('');
  
  // États pour les formulaires des fonctions
  const [fonctionParams, setFonctionParams] = useState({
    p_id_contrat: '',
    p_posteid: '',
    p_id_emp: '',
    p_id_form: '',
    p_id_dept: '',
    id_formation: ''
  });
  
  // États pour les formulaires des procédures (SANS le champ 'type' et 'params')
  const [procedureParams, setProcedureParams] = useState({
    // ========== GESTION EMPLOYÉS ==========
    p_empid: '',
    p_posteid: '',
    p_poste: '',
    p_dept: '',
    p_emp_id: '',
    p_id: '',
    p_nom: '',
    p_prenom: '',
    p_salaire: '',
    p_nouveau_salaire: '',
    p_id_poste: '',
    p_id_dept: '',
    p_email: '',
    p_tel: '',
    p_date_naissance: '',
    p_adresse: '',
    p_date_emb: '',

    // ========== GESTION CONTRATS ==========
    p_type_contrat: '',
    p_date_debut: '',
    p_date_fin: '',
    p_id_contrat: '',
    p_new_date_fin: '',

    // ========== GESTION FORMATIONS ==========
    p_titre: '',
    p_organisme: '',
    p_date_form: '',
    p_duree: '',
    p_id_form: '',
    p_note: '',

    // ========== GESTION CONGÉS ==========
    p_id_emp: '',
    p_type: '',
    p_id_conge: '',
    p_statut: '',

    // ========== GESTION SALAIRES ==========
    p_request_id: '',
    p_reviewer: '',
    p_comment: '',
    p_proposed_by: '',
    p_motif: '',
    p_manager: '',
    p_new_salary: '',

    // ========== GESTION RÉFÉRENTIELS ==========
    p_deptnom: '',
    p_local: '',
    p_localisation: '',
    p_intitule: '',
    p_desc: '',
    p_niveau: '',

    // ========== PROCÉDURES GÉNÉRIQUES ==========
    procedure_name: '',
    params: {}
  });
  
  // Charger la liste des employés au démarrage
  useEffect(() => {
    loadEmployesGlobal();
  }, []);
  
  const loadEmployesGlobal = async () => {
    try {
      setLoading(true);
      const data = await viewsService.getEmployesGlobal();
      setEmployes(data.data || []);
    } catch (err) {
      setError('Erreur lors du chargement des employés');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  // Exécuter une fonction (GARDER TEL QUEL)
  // AJOUTEZ cet état :
  const [selectedFonction, setSelectedFonction] = useState('');

  // MODIFIEZ executeFonction pour prendre seulement le nom de la fonction :
  const executeSelectedFonction = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      let data;
      switch (selectedFonction) {
        case 'contratDureeJours':
          data = await fonctionsService.contratDureeJours(fonctionParams.p_id_contrat);
          break;
        case 'countEmployesPoste':
          data = await fonctionsService.countEmployesPoste(fonctionParams.p_posteid);
          break;
        case 'empAContratActif':
          data = await fonctionsService.empAContratActif(fonctionParams.p_id_emp);
          break;
        case 'empDejaForme':
          data = await fonctionsService.empDejaForme(fonctionParams.p_id_emp, fonctionParams.p_id_form);
          break;
        case 'intitulePoste':
          data = await fonctionsService.intitulePoste(fonctionParams.p_posteid);
          break;
        case 'nbEmpParDept':
          data = await fonctionsService.nbEmpParDept(fonctionParams.p_id_dept);
          break;
        case 'salaireDepuisContratActif':
          data = await fonctionsService.salaireDepuisContratActif(fonctionParams.p_id_emp);
          break;
        case 'nbEmployesFormation':
          data = await fonctionsService.nbEmployesFormation(fonctionParams.id_formation);
          break;
        case 'nbrDepartements':
          data = await fonctionsService.nbrDepartements();
          break;
        case 'nbEmployes':
          data = await fonctionsService.nbEmployes();
          break;
        case 'nbContratsActifs':
          data = await fonctionsService.nbContratsActifs();
          break;
        case 'nbFormations':
          data = await fonctionsService.nbFormations();
          break;
        case 'nbPostes':
          data = await fonctionsService.nbPostes();
          break;
        default:
          throw new Error('Fonction non reconnue');
      }
      setResult(data);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'exécution');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // MODIFIEZ la fonction executeProcedure
  const executeProcedure = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      let data;
      
      // Ajoutez cette validation
      if (!selectedProcedure) {
        throw new Error('Veuillez sélectionner une procédure');
      }
      
      switch (selectedProcedure) {
        // ========== GESTION EMPLOYÉS ==========
        case 'affecter_employe_poste':
          data = await proceduresService.affecterEmployePoste(
            procedureParams.p_empid,
            procedureParams.p_posteid
          );
          break;
        
        case 'inserer_employe':
          data = await proceduresService.insererEmploye({
            p_nom: procedureParams.p_nom,
            p_prenom: procedureParams.p_prenom,
            p_salaire: parseFloat(procedureParams.p_salaire) || 0,
            p_id_poste: parseInt(procedureParams.p_id_poste) || 0,
            p_id_dept: parseInt(procedureParams.p_id_dept) || 0,
            p_email: procedureParams.p_email || `${procedureParams.p_prenom}.${procedureParams.p_nom}@entreprise.com`,
            p_tel: procedureParams.p_tel || '0123456789',
            p_date_naissance: procedureParams.p_date_naissance || '1990-01-01',
            p_adresse: procedureParams.p_adresse || 'Adresse non spécifiée',
            p_date_emb: procedureParams.p_date_emb || new Date().toISOString().split('T')[0]
          });
          break;
        
        case 'modifier_salaire':
          data = await proceduresService.modifierSalaire(
            procedureParams.p_id,
            procedureParams.p_nouveau_salaire
          );
          break;
        
        case 'modifier_employe':
          data = await proceduresService.modifierEmploye({
            p_id: procedureParams.p_id,
            p_nom: procedureParams.p_nom,
            p_prenom: procedureParams.p_prenom,
            p_salaire: parseFloat(procedureParams.p_salaire) || 0,
            p_id_poste: parseInt(procedureParams.p_id_poste) || 0,
            p_id_dept: parseInt(procedureParams.p_id_dept) || 0,
            p_email: procedureParams.p_email,
            p_tel: procedureParams.p_tel,
            p_date_naissance: procedureParams.p_date_naissance,
            p_adresse: procedureParams.p_adresse
          });
          break;
        
        case 'modifier_affectation':
          data = await proceduresService.modifierAffectation(
            procedureParams.p_id,
            procedureParams.p_poste,
            procedureParams.p_dept
          );
          break;
        
        // ========== GESTION CONTRATS ==========
        case 'insert_contrat':
          data = await proceduresService.insertContrat(
            procedureParams.p_type_contrat,
            procedureParams.p_date_debut,
            procedureParams.p_date_fin,
            parseFloat(procedureParams.p_salaire) || 0,
            procedureParams.p_id_emp
          );
          break;
        
        case 'renew_contrat':
          data = await proceduresService.renewContrat(
            procedureParams.p_id_contrat,
            procedureParams.p_new_date_fin
          );
          break;
        
        case 'terminate_contrat':
          data = await proceduresService.terminateContrat(
            procedureParams.p_id_contrat,
            procedureParams.p_date_fin
          );
          break;
        
        // ========== GESTION FORMATIONS ==========
        case 'ajouter_formation':
          data = await proceduresService.ajouterFormation(
            procedureParams.p_titre,
            procedureParams.p_organisme,
            procedureParams.p_date_form,
            procedureParams.p_duree
          );
          break;
        
        case 'modifier_formation':
          data = await proceduresService.modifierFormation(
            procedureParams.p_id_form,
            procedureParams.p_titre,
            procedureParams.p_organisme,
            procedureParams.p_date_form,
            procedureParams.p_duree
          );
          break;
        
        case 'inscrire_emp_formation':
          data = await proceduresService.inscrireEmpFormation(
            procedureParams.p_id_emp,
            procedureParams.p_id_form,
            procedureParams.p_note ? parseFloat(procedureParams.p_note) : null
          );
          break;
        
        // ========== GESTION CONGÉS ==========
        case 'demander_conge':
          data = await proceduresService.demanderConge(
            procedureParams.p_emp_id || procedureParams.p_id_emp,
            procedureParams.p_type,
            procedureParams.p_date_debut,
            procedureParams.p_date_fin
          );
          break;
        
        case 'traiter_conge':
          data = await proceduresService.traiterConge(
            procedureParams.p_id_conge,
            procedureParams.p_statut
          );
          break;
        
        // ========== GESTION SALAIRES ==========
        case 'propose_salary_change':
          data = await proceduresService.proposeSalaryChange(
            procedureParams.p_id_emp,
            parseFloat(procedureParams.p_new_salary) || 0,
            procedureParams.p_proposed_by,
            procedureParams.p_motif
          );
          break;
        
        case 'approve_salary_change':
          data = await proceduresService.approveSalaryChange(
            procedureParams.p_request_id,
            procedureParams.p_reviewer
          );
          break;
        
        case 'reject_salary_change':
          data = await proceduresService.rejectSalaryChange(
            procedureParams.p_request_id,
            procedureParams.p_reviewer,
            procedureParams.p_comment
          );
          break;
        
        // ========== GESTION RÉFÉRENTIELS ==========
        case 'ajouter_departement':
          data = await proceduresService.ajouterDepartement(
            procedureParams.p_deptnom,
            procedureParams.p_local
          );
          break;
        
        case 'ajouter_poste':
          data = await proceduresService.ajouterPoste(
            procedureParams.p_posteid,
            procedureParams.p_intitule,
            procedureParams.p_desc,
            procedureParams.p_niveau
          );
          break;
        
        case 'modifier_poste':
          data = await proceduresService.modifierPoste(
            procedureParams.p_posteid,
            procedureParams.p_intitule,
            procedureParams.p_desc,
            procedureParams.p_niveau
          );
          break;
        
        case 'update_departement':
          data = await proceduresService.updateDepartement(
            procedureParams.p_id_dept,
            procedureParams.p_nom || procedureParams.p_deptnom,
            procedureParams.p_localisation || procedureParams.p_local
          );
          break;
        
        // ========== PROCÉDURES DE RÉCUPÉRATION ==========
        case 'lister_postes':
          data = await proceduresService.listerPostes();
          break;
        
        case 'get_manager_requests':
          data = await proceduresService.getManagerRequests(procedureParams.p_manager);
          break;
        
        case 'get_pending_salary_requests':
          data = await proceduresService.getPendingSalaryRequests();
          break;
        
        case 'get_contrat_history':
          data = await proceduresService.getContratHistory(procedureParams.p_id_contrat);
          break;
        
        // ========== PROCÉDURES GÉNÉRIQUES ==========
        case 'execute_procedure_generic':
          data = await proceduresService.executeProcedureGeneric(
            procedureParams.procedure_name,
            procedureParams.params || {}
          );
          break;
        
        case 'test_procedure':
          data = await proceduresService.testProcedure(procedureParams.procedure_name);
          break;
        
        case 'list_procedures':
          data = await proceduresService.listProcedures();
          break;
        
        default:
          throw new Error('Procédure non reconnue');
      }
      
      setResult(data);
      
      // Recharger les données si nécessaire
      if (selectedProcedure.includes('employe') || 
          selectedProcedure.includes('salaire') || 
          selectedProcedure.includes('formation') ||
          selectedProcedure.includes('poste') ||
          selectedProcedure.includes('departement') ||
          selectedProcedure.includes('contrat')) {
        loadEmployesGlobal();
      }
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'exécution');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour réinitialiser les paramètres
  const resetProcedureParams = () => {
    const defaultParams = Object.keys(procedureParams).reduce((acc, key) => {
      acc[key] = '';
      return acc;
    }, {});
    setProcedureParams(defaultParams);
  };

  // Fonction pour afficher les champs dynamiques
  const renderProcedureForm = () => {
    switch (selectedProcedure) {
      // ========== GESTION EMPLOYÉS ==========
      case 'affecter_employe_poste':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_empid} onChange={(e) => setProcedureParams({...procedureParams, p_empid: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="ID Poste" value={procedureParams.p_posteid} onChange={(e) => setProcedureParams({...procedureParams, p_posteid: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'inserer_employe':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Nom" value={procedureParams.p_nom} onChange={(e) => setProcedureParams({...procedureParams, p_nom: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Prénom" value={procedureParams.p_prenom} onChange={(e) => setProcedureParams({...procedureParams, p_prenom: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="Salaire" value={procedureParams.p_salaire} onChange={(e) => setProcedureParams({...procedureParams, p_salaire: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="ID Poste" value={procedureParams.p_id_poste} onChange={(e) => setProcedureParams({...procedureParams, p_id_poste: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="ID Département" value={procedureParams.p_id_dept} onChange={(e) => setProcedureParams({...procedureParams, p_id_dept: e.target.value})} className="p-2 border rounded" />
            <input type="email" placeholder="Email" value={procedureParams.p_email} onChange={(e) => setProcedureParams({...procedureParams, p_email: e.target.value})} className="p-2 border rounded" />
            <input type="tel" placeholder="Téléphone" value={procedureParams.p_tel} onChange={(e) => setProcedureParams({...procedureParams, p_tel: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date naissance" value={procedureParams.p_date_naissance} onChange={(e) => setProcedureParams({...procedureParams, p_date_naissance: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Adresse" value={procedureParams.p_adresse} onChange={(e) => setProcedureParams({...procedureParams, p_adresse: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date embauche" value={procedureParams.p_date_emb} onChange={(e) => setProcedureParams({...procedureParams, p_date_emb: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'modifier_employe':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id} onChange={(e) => setProcedureParams({...procedureParams, p_id: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Nom" value={procedureParams.p_nom} onChange={(e) => setProcedureParams({...procedureParams, p_nom: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Prénom" value={procedureParams.p_prenom} onChange={(e) => setProcedureParams({...procedureParams, p_prenom: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="Salaire" value={procedureParams.p_salaire} onChange={(e) => setProcedureParams({...procedureParams, p_salaire: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="ID Poste" value={procedureParams.p_id_poste} onChange={(e) => setProcedureParams({...procedureParams, p_id_poste: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="ID Département" value={procedureParams.p_id_dept} onChange={(e) => setProcedureParams({...procedureParams, p_id_dept: e.target.value})} className="p-2 border rounded" />
            <input type="email" placeholder="Email" value={procedureParams.p_email} onChange={(e) => setProcedureParams({...procedureParams, p_email: e.target.value})} className="p-2 border rounded" />
            <input type="tel" placeholder="Téléphone" value={procedureParams.p_tel} onChange={(e) => setProcedureParams({...procedureParams, p_tel: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date naissance" value={procedureParams.p_date_naissance} onChange={(e) => setProcedureParams({...procedureParams, p_date_naissance: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Adresse" value={procedureParams.p_adresse} onChange={(e) => setProcedureParams({...procedureParams, p_adresse: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'modifier_salaire':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id} onChange={(e) => setProcedureParams({...procedureParams, p_id: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="Nouveau salaire" value={procedureParams.p_nouveau_salaire} onChange={(e) => setProcedureParams({...procedureParams, p_nouveau_salaire: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'modifier_affectation':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id} onChange={(e) => setProcedureParams({...procedureParams, p_id: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="ID Poste" value={procedureParams.p_poste} onChange={(e) => setProcedureParams({...procedureParams, p_poste: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="ID Département" value={procedureParams.p_dept} onChange={(e) => setProcedureParams({...procedureParams, p_dept: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      // ========== GESTION CONTRATS ==========
      case 'insert_contrat':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select value={procedureParams.p_type_contrat} onChange={(e) => setProcedureParams({...procedureParams, p_type_contrat: e.target.value})} className="p-2 border rounded">
              <option value="">Type de contrat</option>
              <option value="CDI">CDI</option>
              <option value="CDD">CDD</option>
              <option value="INTERIM">Intérim</option>
              <option value="STAGE">Stage</option>
            </select>
            <input type="date" placeholder="Date début" value={procedureParams.p_date_debut} onChange={(e) => setProcedureParams({...procedureParams, p_date_debut: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date fin" value={procedureParams.p_date_fin} onChange={(e) => setProcedureParams({...procedureParams, p_date_fin: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="Salaire" value={procedureParams.p_salaire} onChange={(e) => setProcedureParams({...procedureParams, p_salaire: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id_emp} onChange={(e) => setProcedureParams({...procedureParams, p_id_emp: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'renew_contrat':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Contrat" value={procedureParams.p_id_contrat} onChange={(e) => setProcedureParams({...procedureParams, p_id_contrat: e.target.value})} className="w-full p-2 border rounded" />
            <input type="date" placeholder="Nouvelle date fin" value={procedureParams.p_new_date_fin} onChange={(e) => setProcedureParams({...procedureParams, p_new_date_fin: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'terminate_contrat':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Contrat" value={procedureParams.p_id_contrat} onChange={(e) => setProcedureParams({...procedureParams, p_id_contrat: e.target.value})} className="w-full p-2 border rounded" />
            <input type="date" placeholder="Date fin" value={procedureParams.p_date_fin} onChange={(e) => setProcedureParams({...procedureParams, p_date_fin: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      // ========== GESTION FORMATIONS ==========
      case 'ajouter_formation':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Titre" value={procedureParams.p_titre} onChange={(e) => setProcedureParams({...procedureParams, p_titre: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Organisme" value={procedureParams.p_organisme} onChange={(e) => setProcedureParams({...procedureParams, p_organisme: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date formation" value={procedureParams.p_date_form} onChange={(e) => setProcedureParams({...procedureParams, p_date_form: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="Durée (heures)" value={procedureParams.p_duree} onChange={(e) => setProcedureParams({...procedureParams, p_duree: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'modifier_formation':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" placeholder="ID Formation" value={procedureParams.p_id_form} onChange={(e) => setProcedureParams({...procedureParams, p_id_form: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Titre" value={procedureParams.p_titre} onChange={(e) => setProcedureParams({...procedureParams, p_titre: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Organisme" value={procedureParams.p_organisme} onChange={(e) => setProcedureParams({...procedureParams, p_organisme: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date formation" value={procedureParams.p_date_form} onChange={(e) => setProcedureParams({...procedureParams, p_date_form: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="Durée (heures)" value={procedureParams.p_duree} onChange={(e) => setProcedureParams({...procedureParams, p_duree: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'inscrire_emp_formation':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id_emp} onChange={(e) => setProcedureParams({...procedureParams, p_id_emp: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="ID Formation" value={procedureParams.p_id_form} onChange={(e) => setProcedureParams({...procedureParams, p_id_form: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="Note (optionnel)" value={procedureParams.p_note} onChange={(e) => setProcedureParams({...procedureParams, p_note: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'modifier_note_emp_formation':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id_emp} onChange={(e) => setProcedureParams({...procedureParams, p_id_emp: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="ID Formation" value={procedureParams.p_id_form} onChange={(e) => setProcedureParams({...procedureParams, p_id_form: e.target.value})} className="w-full p-2 border rounded" />
            <input type="number" placeholder="Nouvelle note" value={procedureParams.p_note} onChange={(e) => setProcedureParams({...procedureParams, p_note: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      // ========== GESTION CONGÉS ==========
      case 'demander_conge':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_emp_id} onChange={(e) => setProcedureParams({...procedureParams, p_emp_id: e.target.value})} className="p-2 border rounded" />
            <select value={procedureParams.p_type} onChange={(e) => setProcedureParams({...procedureParams, p_type: e.target.value})} className="p-2 border rounded">
              <option value="">Type de congé</option>
              <option value="ANNUEL">Annuel</option>
              <option value="MALADIE">Maladie</option>
              <option value="MATERNITE">Maternité</option>
              <option value="PATERNITE">Paternité</option>
              <option value="FORMATIONS">Formation</option>
            </select>
            <input type="date" placeholder="Date début" value={procedureParams.p_date_debut} onChange={(e) => setProcedureParams({...procedureParams, p_date_debut: e.target.value})} className="p-2 border rounded" />
            <input type="date" placeholder="Date fin" value={procedureParams.p_date_fin} onChange={(e) => setProcedureParams({...procedureParams, p_date_fin: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'traiter_conge':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Congé" value={procedureParams.p_id_conge} onChange={(e) => setProcedureParams({...procedureParams, p_id_conge: e.target.value})} className="w-full p-2 border rounded" />
            <select value={procedureParams.p_statut} onChange={(e) => setProcedureParams({...procedureParams, p_statut: e.target.value})} className="w-full p-2 border rounded">
              <option value="">Statut</option>
              <option value="APPROUVE">Approuvé</option>
              <option value="REJETE">Rejeté</option>
              <option value="ANNULE">Annulé</option>
            </select>
          </div>
        );
      
      // ========== GESTION SALAIRES ==========
      case 'propose_salary_change':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" placeholder="ID Employé" value={procedureParams.p_id_emp} onChange={(e) => setProcedureParams({...procedureParams, p_id_emp: e.target.value})} className="p-2 border rounded" />
            <input type="number" placeholder="Nouveau salaire" value={procedureParams.p_new_salary} onChange={(e) => setProcedureParams({...procedureParams, p_new_salary: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Proposé par" value={procedureParams.p_proposed_by} onChange={(e) => setProcedureParams({...procedureParams, p_proposed_by: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Motif" value={procedureParams.p_motif} onChange={(e) => setProcedureParams({...procedureParams, p_motif: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'approve_salary_change':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Demande" value={procedureParams.p_request_id} onChange={(e) => setProcedureParams({...procedureParams, p_request_id: e.target.value})} className="w-full p-2 border rounded" />
            <input type="text" placeholder="Nom réviseur" value={procedureParams.p_reviewer} onChange={(e) => setProcedureParams({...procedureParams, p_reviewer: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'reject_salary_change':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Demande" value={procedureParams.p_request_id} onChange={(e) => setProcedureParams({...procedureParams, p_request_id: e.target.value})} className="w-full p-2 border rounded" />
            <input type="text" placeholder="Nom réviseur" value={procedureParams.p_reviewer} onChange={(e) => setProcedureParams({...procedureParams, p_reviewer: e.target.value})} className="w-full p-2 border rounded" />
            <textarea placeholder="Commentaire" value={procedureParams.p_comment} onChange={(e) => setProcedureParams({...procedureParams, p_comment: e.target.value})} className="w-full p-2 border rounded" rows="3" />
          </div>
        );
      
      // ========== GESTION RÉFÉRENTIELS ==========
      case 'ajouter_departement':
        return (
          <div className="space-y-4">
            <input type="text" placeholder="Nom département" value={procedureParams.p_deptnom} onChange={(e) => setProcedureParams({...procedureParams, p_deptnom: e.target.value})} className="w-full p-2 border rounded" />
            <input type="text" placeholder="Localisation" value={procedureParams.p_local} onChange={(e) => setProcedureParams({...procedureParams, p_local: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'update_departement':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Département" value={procedureParams.p_id_dept} onChange={(e) => setProcedureParams({...procedureParams, p_id_dept: e.target.value})} className="w-full p-2 border rounded" />
            <input type="text" placeholder="Nouveau nom" value={procedureParams.p_nom} onChange={(e) => setProcedureParams({...procedureParams, p_nom: e.target.value})} className="w-full p-2 border rounded" />
            <input type="text" placeholder="Nouvelle localisation" value={procedureParams.p_localisation} onChange={(e) => setProcedureParams({...procedureParams, p_localisation: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'ajouter_poste':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" placeholder="ID Poste" value={procedureParams.p_posteid} onChange={(e) => setProcedureParams({...procedureParams, p_posteid: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Intitulé" value={procedureParams.p_intitule} onChange={(e) => setProcedureParams({...procedureParams, p_intitule: e.target.value})} className="p-2 border rounded" />
            <textarea placeholder="Description" value={procedureParams.p_desc} onChange={(e) => setProcedureParams({...procedureParams, p_desc: e.target.value})} className="p-2 border rounded md:col-span-2" rows="3" />
            <input type="text" placeholder="Niveau" value={procedureParams.p_niveau} onChange={(e) => setProcedureParams({...procedureParams, p_niveau: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      case 'modifier_poste':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" placeholder="ID Poste" value={procedureParams.p_posteid} onChange={(e) => setProcedureParams({...procedureParams, p_posteid: e.target.value})} className="p-2 border rounded" />
            <input type="text" placeholder="Intitulé" value={procedureParams.p_intitule} onChange={(e) => setProcedureParams({...procedureParams, p_intitule: e.target.value})} className="p-2 border rounded" />
            <textarea placeholder="Description" value={procedureParams.p_desc} onChange={(e) => setProcedureParams({...procedureParams, p_desc: e.target.value})} className="p-2 border rounded md:col-span-2" rows="3" />
            <input type="text" placeholder="Niveau" value={procedureParams.p_niveau} onChange={(e) => setProcedureParams({...procedureParams, p_niveau: e.target.value})} className="p-2 border rounded" />
          </div>
        );
      
      // ========== PROCÉDURES GÉNÉRIQUES ==========
      case 'execute_procedure_generic':
        return (
          <div className="space-y-4">
            <input type="text" placeholder="Nom de la procédure" value={procedureParams.procedure_name} onChange={(e) => setProcedureParams({...procedureParams, procedure_name: e.target.value})} className="w-full p-2 border rounded" />
            <textarea placeholder="Paramètres JSON ()" value={procedureParams.params} onChange={(e) => setProcedureParams({...procedureParams, params: e.target.value})} className="w-full p-2 border rounded" rows="4" />
          </div>
        );
      
      case 'test_procedure':
        return (
          <div className="space-y-4">
            <input type="text" placeholder="Nom de la procédure" value={procedureParams.procedure_name} onChange={(e) => setProcedureParams({...procedureParams, procedure_name: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      // ========== PROCÉDURES DE RÉCUPÉRATION (sans paramètres ou simples) ==========
      case 'lister_postes':
      case 'get_pending_salary_requests':
      case 'list_procedures':
        return (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-700 text-sm">Cette procédure ne nécessite pas de paramètres supplémentaires.</p>
            <p className="text-blue-600 text-xs mt-1">Cliquez sur "Exécuter la procédure" pour lancer l'exécution.</p>
          </div>
        );
      
      case 'get_manager_requests':
        return (
          <div className="space-y-4">
            <input type="text" placeholder="Nom du manager" value={procedureParams.p_manager} onChange={(e) => setProcedureParams({...procedureParams, p_manager: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      case 'get_contrat_history':
        return (
          <div className="space-y-4">
            <input type="number" placeholder="ID Contrat" value={procedureParams.p_id_contrat} onChange={(e) => setProcedureParams({...procedureParams, p_id_contrat: e.target.value})} className="w-full p-2 border rounded" />
          </div>
        );
      
      default:
        return <p className="text-gray-500 text-sm text-center py-4">Sélectionnez une procédure pour voir les champs requis</p>;
    }
  };
  
  // Formater les résultats pour l'affichage
  const formatResult = (result) => {
    if (!result) return null;
    
    if (result.data && Array.isArray(result.data)) {
      return result.data;
    }
    
    return result;
  };
  
  // Filtrer les employés
  const filteredEmployes = employes.filter(emp =>
    Object.values(emp).some(val =>
      val?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
  
  // Télécharger les données
  const downloadData = (format = 'csv') => {
    if (format === 'csv') {
      viewsService.downloadCSV(employes, 'employes');
    } else {
      viewsService.downloadJSON(employes, 'employes');
    }
  };
  //Fonction pour afficher les champ
  const renderFonctionForm = () => {
    switch (selectedFonction) {
      case 'contratDureeJours':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Durée d'un contrat (ID Contrat)
            </label>
            <input
              type="number"
              placeholder="ID Contrat"
              value={fonctionParams.p_id_contrat}
              onChange={(e) => setFonctionParams({...fonctionParams, p_id_contrat: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'countEmployesPoste':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Nombre d'employés par poste
            </label>
            <input
              type="number"
              placeholder="ID Poste"
              value={fonctionParams.p_posteid}
              onChange={(e) => setFonctionParams({...fonctionParams, p_posteid: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'empAContratActif':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Contrat actif d'un employé
            </label>
            <input
              type="number"
              placeholder="ID Employé"
              value={fonctionParams.p_id_emp}
              onChange={(e) => setFonctionParams({...fonctionParams, p_id_emp: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'empDejaForme':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Vérifier si employé déjà formé
            </label>
            <input
              type="number"
              placeholder="ID Employé"
              value={fonctionParams.p_id_emp}
              onChange={(e) => setFonctionParams({...fonctionParams, p_id_emp: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg mb-2"
            />
            <input
              type="number"
              placeholder="ID Formation"
              value={fonctionParams.p_id_form}
              onChange={(e) => setFonctionParams({...fonctionParams, p_id_form: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'intitulePoste':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Intitulé d'un poste
            </label>
            <input
              type="number"
              placeholder="ID Poste"
              value={fonctionParams.p_posteid}
              onChange={(e) => setFonctionParams({...fonctionParams, p_posteid: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'nbEmpParDept':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Nombre d'employés par département
            </label>
            <input
              type="number"
              placeholder="ID Département"
              value={fonctionParams.p_id_dept}
              onChange={(e) => setFonctionParams({...fonctionParams, p_id_dept: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'salaireDepuisContratActif':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Salaire depuis contrat actif
            </label>
            <input
              type="number"
              placeholder="ID Employé"
              value={fonctionParams.p_id_emp}
              onChange={(e) => setFonctionParams({...fonctionParams, p_id_emp: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      case 'nbEmployesFormation':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Nombre d'employés par formation
            </label>
            <input
              type="number"
              placeholder="ID Formation"
              value={fonctionParams.id_formation}
              onChange={(e) => setFonctionParams({...fonctionParams, id_formation: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        );
      
      // Fonctions sans paramètres
      case 'nbrDepartements':
      case 'nbEmployes':
      case 'nbContratsActifs':
      case 'nbFormations':
      case 'nbPostes':
        return (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-700 text-sm">Cette fonction ne nécessite pas de paramètres.</p>
            <p className="text-blue-600 text-xs mt-1">Cliquez sur "Exécuter la fonction" pour lancer le calcul.</p>
          </div>
        );
      
      default:
        return <p className="text-gray-500 text-sm text-center py-4">Sélectionnez une fonction pour voir les champs requis</p>;
    }
  };
  // ... Tout le code précédent reste le même jusqu'à la fin des fonctions ...

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      {/* En-tête avec statistiques */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord Administrateur</h1>
            <p className="text-gray-600 mt-2">Gestion complète des fonctions, procédures et données RH</p>
          </div>
          
          <div className="mt-4 md:mt-0">
            <button
              onClick={loadEmployesGlobal}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm font-medium"
            >
              <RefreshCw size={16} />
              Actualiser les données
            </button>
          </div>
        </div>
        
        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg mr-4">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Employés</p>
                <p className="text-2xl font-bold text-gray-900">{employes.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-lg mr-4">
                <FileText className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Contrats Actifs</p>
                <p className="text-2xl font-bold text-gray-900">-</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg mr-4">
                <Database className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Départements</p>
                <p className="text-2xl font-bold text-gray-900">-</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg mr-4">
                <BarChart3 className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Formations</p>
                <p className="text-2xl font-bold text-gray-900">-</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Navigation par onglets */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-white rounded-xl p-1 shadow-sm border border-gray-200 w-fit">
          <button
            onClick={() => setActiveTab('fonctions')}
            className={`px-6 py-3 font-medium rounded-lg transition-all ${activeTab === 'fonctions' 
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
          >
            <BarChart3 className="inline mr-2" size={20} />
            Fonctions
          </button>
          <button
            onClick={() => setActiveTab('procedures')}
            className={`px-6 py-3 font-medium rounded-lg transition-all ${activeTab === 'procedures' 
              ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
          >
            <Play className="inline mr-2" size={20} />
            Procédures
          </button>
          <button
            onClick={() => setActiveTab('employes')}
            className={`px-6 py-3 font-medium rounded-lg transition-all ${activeTab === 'employes' 
              ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
          >
            <Users className="inline mr-2" size={20} />
            Employés
          </button>
        </div>
      </div>
      
      {/* Contenu des onglets */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        
        {/* Onglet Fonctions */}
        {activeTab === 'fonctions' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Fonctions du Système</h2>
              <div className="text-sm text-gray-500">
                Calculs et statistiques automatisés
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sélection et formulaire */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">Sélectionnez une fonction</h3>
                  <select
                    value={selectedFonction}
                    onChange={(e) => {
                      setSelectedFonction(e.target.value);
                      setFonctionParams({
                        p_id_contrat: '',
                        p_posteid: '',
                        p_id_emp: '',
                        p_id_form: '',
                        p_id_dept: '',
                        id_formation: ''
                      });
                    }}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">-- Choisir une fonction --</option>
                    <optgroup label="📊 Fonctions avec paramètres">
                      <option value="contratDureeJours">Durée contrat (jours)</option>
                      <option value="countEmployesPoste">Employés par poste</option>
                      <option value="empAContratActif">Contrat actif employé</option>
                      <option value="empDejaForme">Employé déjà formé</option>
                      <option value="intitulePoste">Intitulé poste</option>
                      <option value="nbEmpParDept">Employés par département</option>
                      <option value="salaireDepuisContratActif">Salaire depuis contrat</option>
                      <option value="nbEmployesFormation">Employés par formation</option>
                    </optgroup>
                    <optgroup label="📈 Fonctions sans paramètres">
                      <option value="nbEmployes">Nombre total d'employés</option>
                      <option value="nbContratsActifs">Contrats actifs</option>
                      <option value="nbrDepartements">Nombre de départements</option>
                      <option value="nbFormations">Nombre de formations</option>
                      <option value="nbPostes">Nombre de postes</option>
                    </optgroup>
                  </select>
                </div>
                
                {/* Formulaire dynamique */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Paramètres de la fonction</h3>
                  {renderFonctionForm()}
                </div>
                
                {/* Bouton d'exécution */}
                <button
                  onClick={executeSelectedFonction}
                  disabled={!selectedFonction || loading}
                  className={`w-full px-6 py-4 rounded-xl font-medium text-lg transition-all ${
                    !selectedFonction || loading 
                      ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <RefreshCw className="animate-spin mr-3" size={24} />
                      Exécution en cours...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <BarChart3 className="mr-3" size={24} />
                      Exécuter la fonction
                    </span>
                  )}
                </button>
              </div>
              
              {/* Résultats */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Résultats</h3>
                  
                  {loading ? (
                    <div className="text-center py-10">
                      <RefreshCw className="animate-spin mx-auto text-blue-600" size={48} />
                      <p className="mt-4 text-gray-600 font-medium">Calcul en cours...</p>
                      <p className="text-sm text-gray-500 mt-1">Veuillez patienter</p>
                    </div>
                  ) : error ? (
                    <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-5">
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="p-2 bg-red-100 rounded-lg">
                            <BarChart3 className="text-red-600" size={20} />
                          </div>
                        </div>
                        <div className="ml-3">
                          <h3 className="text-red-800 font-semibold">Erreur d'exécution</h3>
                          <div className="text-red-700 mt-1 text-sm">{error}</div>
                        </div>
                      </div>
                    </div>
                  ) : result ? (
                    <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
                      <div className="flex items-center mb-4">
                        <div className="p-2 bg-green-100 rounded-lg mr-3">
                          <BarChart3 className="text-green-600" size={20} />
                        </div>
                        <div>
                          <h4 className="text-green-800 font-bold text-lg">Calcul réussi</h4>
                          <p className="text-green-600 text-sm">Résultat retourné</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mt-4">
                        {Object.entries(result).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center bg-white/70 rounded-lg p-3">
                            <span className="text-gray-700 font-medium capitalize">
                              {key.replace(/_/g, ' ')}:
                            </span>
                            <span className="text-gray-900 font-bold text-lg">
                              {typeof value === 'boolean' ? 
                                (value ? 
                                  <span className="text-green-600">✓ Oui</span> : 
                                  <span className="text-red-600">✗ Non</span>) : 
                                value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-400">
                      <BarChart3 className="mx-auto mb-4" size={48} />
                      <p className="text-gray-500 font-medium">Aucun résultat</p>
                      <p className="text-sm text-gray-400 mt-1">Sélectionnez et exécutez une fonction</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Onglet Procédures */}
        {activeTab === 'procedures' && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Procédures Administratives</h2>
              <div className="text-sm text-gray-500">
                Actions et opérations sur la base de données
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sélection et formulaire */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
                  <h3 className="text-lg font-semibold text-green-900 mb-2">Sélectionnez une procédure</h3>
                  <select
                    value={selectedProcedure}
                    onChange={(e) => {
                      setSelectedProcedure(e.target.value);
                      resetProcedureParams();
                    }}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">-- Choisir une procédure --</option>
                    <optgroup label="👥 Gestion Employés">
                      <option value="affecter_employe_poste">Affecter employé à poste</option>
                      <option value="inserer_employe">Insérer employé</option>
                      <option value="modifier_employe">Modifier employé</option>
                      <option value="modifier_salaire">Modifier salaire</option>
                      <option value="modifier_affectation">Modifier affectation</option>
                    </optgroup>
                    
                    <optgroup label="📄 Gestion Contrats">
                      <option value="insert_contrat">Insérer contrat</option>
                      <option value="renew_contrat">Renouveler contrat</option>
                      <option value="terminate_contrat">Terminer contrat</option>
                    </optgroup>
                    
                    <optgroup label="🎓 Gestion Formations">
                      <option value="ajouter_formation">Ajouter formation</option>
                      <option value="modifier_formation">Modifier formation</option>
                      <option value="inscrire_emp_formation">Inscrire employé formation</option>
                    </optgroup>
                    
                    <optgroup label="🏖️ Gestion Congés">
                      <option value="demander_conge">Demander congé</option>
                      <option value="traiter_conge">Traiter congé</option>
                    </optgroup>
                    
                    <optgroup label="💰 Gestion Salaires">
                      <option value="propose_salary_change">Proposer changement salaire</option>
                      <option value="approve_salary_change">Approuver changement</option>
                      <option value="reject_salary_change">Rejeter changement</option>
                    </optgroup>
                    
                    <optgroup label="🏢 Référentiels">
                      <option value="ajouter_departement">Ajouter département</option>
                      <option value="update_departement">Modifier département</option>
                      <option value="ajouter_poste">Ajouter poste</option>
                      <option value="modifier_poste">Modifier poste</option>
                    </optgroup>
                    
                    <optgroup label="📊 Consultation">
                      <option value="lister_postes">Lister postes</option>
                      <option value="get_manager_requests">Requêtes manager</option>
                      <option value="get_pending_salary_requests">Requêtes en attente</option>
                      <option value="get_contrat_history">Historique contrat</option>
                    </optgroup>
                  </select>
                </div>
                
                {/* Formulaire dynamique */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {selectedProcedure ? 
                      `Paramètres pour ${selectedProcedure.replace(/_/g, ' ')}` : 
                      'Paramètres de la procédure'}
                  </h3>
                  {renderProcedureForm()}
                </div>
                
                {/* Bouton d'exécution */}
                <button
                  onClick={executeProcedure}
                  disabled={!selectedProcedure || loading}
                  className={`w-full px-6 py-4 rounded-xl font-medium text-lg transition-all ${
                    !selectedProcedure || loading 
                      ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
                      : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <RefreshCw className="animate-spin mr-3" size={24} />
                      Exécution en cours...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <Play className="mr-3" size={24} />
                      Exécuter la procédure
                    </span>
                  )}
                </button>
              </div>
              
              {/* Résultats */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Résultats</h3>
                  
                  {loading ? (
                    <div className="text-center py-10">
                      <RefreshCw className="animate-spin mx-auto text-green-600" size={48} />
                      <p className="mt-4 text-gray-600 font-medium">Exécution en cours...</p>
                      <p className="text-sm text-gray-500 mt-1">Veuillez patienter</p>
                    </div>
                  ) : error ? (
                    <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-5">
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="p-2 bg-red-100 rounded-lg">
                            <Play className="text-red-600" size={20} />
                          </div>
                        </div>
                        <div className="ml-3">
                          <h3 className="text-red-800 font-semibold">Erreur d'exécution</h3>
                          <div className="text-red-700 mt-1 text-sm">{error}</div>
                        </div>
                      </div>
                    </div>
                  ) : result ? (
                    <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
                      <div className="flex items-center mb-4">
                        <div className="p-2 bg-green-100 rounded-lg mr-3">
                          <Play className="text-green-600" size={20} />
                        </div>
                        <div>
                          <h4 className="text-green-800 font-bold text-lg">Succès</h4>
                          <p className="text-green-600 text-sm">Procédure exécutée avec succès</p>
                        </div>
                      </div>
                      
                      {result.message && (
                        <div className="bg-white/70 rounded-lg p-4 mb-4">
                          <p className="text-gray-700">{result.message}</p>
                        </div>
                      )}
                      
                      {result.data && Array.isArray(result.data) && (
                        <div className="mt-4">
                          <div className="text-sm font-medium text-gray-700 mb-2">
                            Données retournées ({result.row_count || result.data.length})
                          </div>
                          <div className="max-h-80 overflow-y-auto rounded-lg border border-gray-200">
                            <table className="min-w-full divide-y divide-gray-200">
                              <thead className="bg-gray-50">
                                <tr>
                                  {Object.keys(result.data[0] || {}).map(key => (
                                    <th key={key} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                      {key}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                {result.data.slice(0, 10).map((row, idx) => (
                                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    {Object.values(row).map((val, i) => (
                                      <td key={i} className="px-4 py-3 text-sm text-gray-900">
                                        {String(val)}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-400">
                      <Play className="mx-auto mb-4" size={48} />
                      <p className="text-gray-500 font-medium">Aucun résultat</p>
                      <p className="text-sm text-gray-400 mt-1">Sélectionnez et exécutez une procédure</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Onglet Liste des Employés */}
        {activeTab === 'employes' && (
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Liste des Employés</h2>
                <p className="text-gray-600 mt-1">
                  {employes.length} employés trouvés
                  {searchTerm && ` (${filteredEmployes.length} filtrés)`}
                </p>
              </div>
              
              <div className="flex space-x-3 mt-4 md:mt-0">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Rechercher un employé..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 w-full md:w-64"
                  />
                </div>
                
                <button
                  onClick={loadEmployesGlobal}
                  className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Actualiser"
                >
                  <RefreshCw size={20} />
                </button>
                
                <div className="relative">
                  <button
                    onClick={() => downloadData('csv')}
                    className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                  >
                    <Download size={20} />
                    <span className="hidden sm:inline">Exporter</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Table des employés */}
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-purple-600 to-purple-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Employé
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Poste
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Département
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Contrat
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Salaire base
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Salaire actuelle
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {loading ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center">
                          <RefreshCw className="animate-spin text-purple-600 mb-3" size={32} />
                          <p className="text-gray-600 font-medium">Chargement des employés...</p>
                          <p className="text-gray-500 text-sm mt-1">Veuillez patienter</p>
                        </div>
                      </td>
                    </tr>
                  ) : filteredEmployes.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center">
                          <Users className="text-gray-300 mb-3" size={48} />
                          <p className="text-gray-500 font-medium">Aucun employé trouvé</p>
                          <p className="text-gray-400 text-sm mt-1">
                            {searchTerm ? 'Essayez avec d\'autres critères' : 'La liste est vide'}
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredEmployes.slice(0, 15).map((emp) => (
                      <tr key={emp.id_emp} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900 bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                            {emp.id_emp}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                              {emp.nom?.charAt(0)}{emp.prenom?.charAt(0)}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-semibold text-gray-900">
                                {emp.nom} {emp.prenom}
                              </div>
                              <div className="text-sm text-gray-500">{emp.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{emp.intitule_poste}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{emp.nom_dept}</div>
                          <div className="text-sm text-gray-500">{emp.localisation}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{emp.type_contrat}</div>
                          <div className="text-sm text-gray-500">
                            {viewsService.formatDate ? viewsService.formatDate(emp.date_debut_contrat) : emp.date_debut_contrat}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">
                            {viewsService.formatCurrency ? viewsService.formatCurrency(emp.salaire_base) : emp.salaire_base}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">
                            {viewsService.formatCurrency ? viewsService.formatCurrency(emp.salaire):emp.salaire}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            emp.statut_contrat === 'ACTIF' || !emp.date_fin_contrat
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {emp.statut_contrat === 'ACTIF' || !emp.date_fin_contrat ? 'Actif' : 'Inactif'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex space-x-2">
                            <button
                              className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Voir détails"
                              onClick={() => {
                                setActiveTab('fonctions');
                                setSelectedFonction('empAContratActif');
                                setFonctionParams({...fonctionParams, p_id_emp: emp.id_emp});
                              }}
                            >
                              <Eye size={18} />
                            </button>
                            <button
                              className="p-2 text-yellow-600 hover:text-yellow-800 hover:bg-yellow-50 rounded-lg transition-colors"
                              title="Modifier"
                              onClick={() => {
                                setActiveTab('procedures');
                                setSelectedProcedure('modifier_salaire');
                                setProcedureParams({...procedureParams, p_id: emp.id_emp});
                              }}
                            >
                              <Edit size={18} />
                            </button>
                            <button 
                              className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination/info */}
            {filteredEmployes.length > 15 && (
              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <div>
                  Affichage des 15 premiers employés sur {filteredEmployes.length}
                </div>
                <button 
                  onClick={() => downloadData('csv')}
                  className="text-purple-600 hover:text-purple-800 font-medium flex items-center gap-1"
                >
                  <Download size={16} />
                  Télécharger la liste complète
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Guide d'utilisation */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl">
              <BarChart3 className="text-white" size={24} />
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-blue-900">Guide d'utilisation</h3>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/70 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2">📊 Fonctions</h4>
                <p className="text-sm text-blue-700">Calculs et statistiques automatiques sans modification des données.</p>
              </div>
              <div className="bg-white/70 rounded-lg p-4">
                <h4 className="font-medium text-green-800 mb-2">⚡ Procédures</h4>
                <p className="text-sm text-green-700">Actions administratives modifiant la base de données (ajout, modification).</p>
              </div>
              <div className="bg-white/70 rounded-lg p-4">
                <h4 className="font-medium text-purple-800 mb-2">👥 Employés</h4>
                <p className="text-sm text-purple-700">Vue d'ensemble avec recherche, filtres et export des données.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
  


