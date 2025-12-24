from fastapi import APIRouter, HTTPException
from database import db
from typing import Dict, Any, Optional
import oracledb
from datetime import datetime, date
import json

router = APIRouter(prefix="/procedures", tags=["Procedures"])

# ============================================================================
# PROCÉDURE: AFFECTER_EMPLOYE_POSTE
# ============================================================================
@router.post("/affecter_employe_poste")
def exec_affecter_employe_poste(p_empid: int, p_posteid: int):
    """
    Affecte un employé à un poste
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Variable OUT
        p_resultat = cursor.var(str)
        
        sql = """
            BEGIN
                AFFECTER_EMPLOYE_POSTE(
                    p_empid => :p_empid,
                    p_posteid => :p_posteid,
                    p_resultat => :p_resultat
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_empid": p_empid,
            "p_posteid": p_posteid,
            "p_resultat": p_resultat
        })
        conn.commit()
        
        result = p_resultat.getvalue()
        
        return {
            "success": True,
            "procedure": "AFFECTER_EMPLOYE_POSTE",
            "parameters": {
                "p_empid": p_empid,
                "p_posteid": p_posteid
            },
            "result": result,
            "message": result
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: AJOUTER_DEPARTEMENT
# ============================================================================
@router.post("/ajouter_departement")
def exec_ajouter_departement(p_deptnom: str, p_local: str):
    """
    Ajoute un nouveau département
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        p_resultat = cursor.var(str)
        
        sql = """
            BEGIN
                AJOUTER_DEPARTEMENT(
                    p_deptnom => :p_deptnom,
                    p_local => :p_local,
                    p_resultat => :p_resultat
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_deptnom": p_deptnom,
            "p_local": p_local,
            "p_resultat": p_resultat
        })
        conn.commit()
        
        result = p_resultat.getvalue()
        
        return {
            "success": True,
            "procedure": "AJOUTER_DEPARTEMENT",
            "parameters": {
                "p_deptnom": p_deptnom,
                "p_local": p_local
            },
            "result": result
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: AJOUTER_FORMATION
# ============================================================================
@router.post("/ajouter_formation")
def exec_ajouter_formation(
    p_titre: str,
    p_organisme: str,
    p_date_form: str,  # Format: YYYY-MM-DD
    p_duree: int
):
    """
    Ajoute une nouvelle formation
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Convertir la date
        date_obj = datetime.strptime(p_date_form, '%Y-%m-%d')
        
        sql = """
            BEGIN
                AJOUTER_FORMATION(
                    p_titre => :p_titre,
                    p_organisme => :p_organisme,
                    p_date_form => :p_date_form,
                    p_duree => :p_duree
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_titre": p_titre,
            "p_organisme": p_organisme,
            "p_date_form": date_obj,
            "p_duree": p_duree
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "AJOUTER_FORMATION",
            "message": "Formation ajoutée avec succès"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: AJOUTER_POSTE
# ============================================================================
@router.post("/ajouter_poste")
def exec_ajouter_poste(
    p_posteid: int,
    p_intitule: str,
    p_desc: str,
    p_niveau: str
):
    """
    Ajoute un nouveau poste
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        p_resultat = cursor.var(str)
        
        sql = """
            BEGIN
                AJOUTER_POSTE(
                    p_posteid => :p_posteid,
                    p_intitule => :p_intitule,
                    p_desc => :p_desc,
                    p_niveau => :p_niveau,
                    p_resultat => :p_resultat
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_posteid": p_posteid,
            "p_intitule": p_intitule,
            "p_desc": p_desc,
            "p_niveau": p_niveau,
            "p_resultat": p_resultat
        })
        conn.commit()
        
        result = p_resultat.getvalue()
        
        return {
            "success": True,
            "procedure": "AJOUTER_POSTE",
            "result": result
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: APPROVE_SALARY_CHANGE
# ============================================================================
@router.post("/approve_salary_change")
def exec_approve_salary_change(p_request_id: int, p_reviewer: str):
    """
    Approuve une demande de changement de salaire
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                APPROVE_SALARY_CHANGE(
                    p_request_id => :p_request_id,
                    p_reviewer => :p_reviewer
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_request_id": p_request_id,
            "p_reviewer": p_reviewer
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "APPROVE_SALARY_CHANGE",
            "message": "Demande de salaire approuvée"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: DEMANDER_CONGE
# ============================================================================
@router.post("/demander_conge")
def exec_demander_conge(
    p_emp_id: int,
    p_type: str,
    p_date_debut: str,
    p_date_fin: str
):
    """
    Demande un congé pour un employé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Convertir les dates
        date_debut = datetime.strptime(p_date_debut, '%Y-%m-%d')
        date_fin = datetime.strptime(p_date_fin, '%Y-%m-%d')
        
        sql = """
            BEGIN
                DEMANDER_CONGE(
                    p_emp_id => :p_emp_id,
                    p_type => :p_type,
                    p_date_debut => :p_date_debut,
                    p_date_fin => :p_date_fin
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_emp_id": p_emp_id,
            "p_type": p_type,
            "p_date_debut": date_debut,
            "p_date_fin": date_fin
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "DEMANDER_CONGE",
            "message": "Demande de congé enregistrée"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: GET_MANAGER_REQUESTS (REF CURSOR)
# ============================================================================
@router.get("/get_manager_requests/{p_manager}")
def exec_get_manager_requests(p_manager: str):
    """
    Récupère les demandes de salaire d'un manager (REF CURSOR)
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        ref_cursor = cursor.var(oracledb.CURSOR)
        
        sql = """
            DECLARE
                v_cursor SYS_REFCURSOR;
            BEGIN
                GET_MANAGER_REQUESTS(
                    p_manager => :p_manager,
                    p_cursor => v_cursor
                );
                :p_cursor := v_cursor;
            END;
        """
        
        cursor.execute(sql, {
            "p_manager": p_manager,
            "p_cursor": ref_cursor
        })
        
        # Récupérer les données
        result_cursor = ref_cursor.getvalue()
        
        if result_cursor is None:
            return {"data": []}
        
        columns = [desc[0] for desc in result_cursor.description] if result_cursor.description else []
        data = []
        
        for row in result_cursor:
            row_dict = {}
            for i, col in enumerate(columns):
                value = row[i]
                if isinstance(value, (datetime, date)):
                    value = value.isoformat()
                elif isinstance(value, oracledb.LOB):
                    try:
                        value = value.read()
                    except:
                        value = str(value)
                row_dict[col] = value
            data.append(row_dict)
        
        result_cursor.close()
        
        return {
            "success": True,
            "procedure": "GET_MANAGER_REQUESTS",
            "manager": p_manager,
            "row_count": len(data),
            "data": data
        }
        
    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: GET_PENDING_SALARY_REQUESTS (REF CURSOR)
# ============================================================================
@router.get("/get_pending_salary_requests")
def exec_get_pending_salary_requests():
    """
    Récupère toutes les demandes de salaire en attente (REF CURSOR)
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        ref_cursor = cursor.var(oracledb.CURSOR)
        
        sql = """
            DECLARE
                v_cursor SYS_REFCURSOR;
            BEGIN
                GET_PENDING_SALARY_REQUESTS(p_cursor => v_cursor);
                :p_cursor := v_cursor;
            END;
        """
        
        cursor.execute(sql, {"p_cursor": ref_cursor})
        
        result_cursor = ref_cursor.getvalue()
        
        if result_cursor is None:
            return {"data": []}
        
        columns = [desc[0] for desc in result_cursor.description] if result_cursor.description else []
        data = []
        
        for row in result_cursor:
            row_dict = {}
            for i, col in enumerate(columns):
                value = row[i]
                if isinstance(value, (datetime, date)):
                    value = value.isoformat()
                row_dict[col] = value
            data.append(row_dict)
        
        result_cursor.close()
        
        return {
            "success": True,
            "procedure": "GET_PENDING_SALARY_REQUESTS",
            "row_count": len(data),
            "data": data
        }
        
    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: INSCRIRE_EMP_FORMATION
# ============================================================================
@router.post("/inscrire_emp_formation")
def exec_inscrire_emp_formation(
    p_id_emp: int,
    p_id_form: int,
    p_note: Optional[int] = None
):
    """
    Inscrit un employé à une formation
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                INSCRIRE_EMP_FORMATION(
                    p_id_emp => :p_id_emp,
                    p_id_form => :p_id_form,
                    p_note => :p_note
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_emp": p_id_emp,
            "p_id_form": p_id_form,
            "p_note": p_note
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "INSCRIRE_EMP_FORMATION",
            "message": "Employé inscrit à la formation"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: LISTER_POSTES (REF CURSOR)
# ============================================================================
@router.get("/lister_postes")
def exec_lister_postes():
    """
    Liste tous les postes avec nombre d'employés (REF CURSOR)
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        ref_cursor = cursor.var(oracledb.CURSOR)
        
        sql = """
            DECLARE
                v_cursor SYS_REFCURSOR;
            BEGIN
                LISTER_POSTES(p_cursor => v_cursor);
                :p_cursor := v_cursor;
            END;
        """
        
        cursor.execute(sql, {"p_cursor": ref_cursor})
        
        result_cursor = ref_cursor.getvalue()
        
        if result_cursor is None:
            return {"data": []}
        
        columns = [desc[0] for desc in result_cursor.description] if result_cursor.description else []
        data = []
        
        for row in result_cursor:
            row_dict = {}
            for i, col in enumerate(columns):
                value = row[i]
                if isinstance(value, (datetime, date)):
                    value = value.isoformat()
                row_dict[col] = value
            data.append(row_dict)
        
        result_cursor.close()
        
        return {
            "success": True,
            "procedure": "LISTER_POSTES",
            "row_count": len(data),
            "data": data
        }
        
    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: MODIFIER_FORMATION
# ============================================================================
@router.put("/modifier_formation")
def exec_modifier_formation(
    p_id_form: int,
    p_titre: str,
    p_organisme: str,
    p_date_form: str,
    p_duree: int
):
    """
    Modifie une formation existante
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        date_obj = datetime.strptime(p_date_form, '%Y-%m-%d')
        
        sql = """
            BEGIN
                MODIFIER_FORMATION(
                    p_id_form => :p_id_form,
                    p_titre => :p_titre,
                    p_organisme => :p_organisme,
                    p_date_form => :p_date_form,
                    p_duree => :p_duree
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_form": p_id_form,
            "p_titre": p_titre,
            "p_organisme": p_organisme,
            "p_date_form": date_obj,
            "p_duree": p_duree
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "MODIFIER_FORMATION",
            "message": "Formation modifiée"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: MODIFIER_NOTE_EMP_FORMATION
# ============================================================================
@router.put("/modifier_note_emp_formation")
def exec_modifier_note_emp_formation(
    p_id_emp: int,
    p_id_form: int,
    p_note: int
):
    """
    Modifie la note d'un employé pour une formation
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                MODIFIER_NOTE_EMP_FORMATION(
                    p_id_emp => :p_id_emp,
                    p_id_form => :p_id_form,
                    p_note => :p_note
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_emp": p_id_emp,
            "p_id_form": p_id_form,
            "p_note": p_note
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "MODIFIER_NOTE_EMP_FORMATION",
            "message": "Note modifiée"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: MODIFIER_POSTE
# ============================================================================
@router.put("/modifier_poste")
def exec_modifier_poste(
    p_posteid: int,
    p_intitule: str,
    p_desc: str,
    p_niveau: str
):
    """
    Modifie un poste existant
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        p_resultat = cursor.var(str)
        
        sql = """
            BEGIN
                MODIFIER_POSTE(
                    p_posteid => :p_posteid,
                    p_intitule => :p_intitule,
                    p_desc => :p_desc,
                    p_niveau => :p_niveau,
                    p_resultat => :p_resultat
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_posteid": p_posteid,
            "p_intitule": p_intitule,
            "p_desc": p_desc,
            "p_niveau": p_niveau,
            "p_resultat": p_resultat
        })
        conn.commit()
        
        result = p_resultat.getvalue()
        
        return {
            "success": True,
            "procedure": "MODIFIER_POSTE",
            "result": result
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)



@router.get("/get_contrat_history/{p_id_contrat}")
def exec_get_contrat_history(p_id_contrat: int):
    """
    Récupère l'historique d'un contrat
    """
    conn = None
    cursor = None

    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        # Créer un curseur de sortie
        out_cursor = conn.cursor()

        cursor.callproc(
            "PROC_GET_CONTRAT_HISTORY",
            [p_id_contrat, out_cursor]
        )

        # Lire les résultats du REF CURSOR
        columns = [col[0] for col in out_cursor.description]
        rows = []

        for row in out_cursor.fetchall():
            rows.append(dict(zip(columns, row)))

        return {
            "success": True,
            "procedure": "PROC_GET_CONTRAT_HISTORY",
            "contrat_id": p_id_contrat,
            "history": rows
        }

    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(
            status_code=400,
            detail=f"Oracle Error: {error_obj.message}"
        )

    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)


# ============================================================================
# PROCÉDURE: PROC_INSERER_EMPLOYE
# ============================================================================
@router.post("/inserer_employe")
def exec_inserer_employe(
    p_nom: str,
    p_prenom: str,
    p_salaire: float,
    p_id_poste: int,
    p_id_dept: int,
    p_email: str,
    p_tel: str,
    p_date_naissance: str,
    p_adresse: str,
    p_date_emb: Optional[str] = None
):
    """
    Insère un nouvel employé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Convertir les dates
        date_naissance = datetime.strptime(p_date_naissance, '%Y-%m-%d')
        
        if p_date_emb:
            date_emb = datetime.strptime(p_date_emb, '%Y-%m-%d')
        else:
            date_emb = datetime.now()
        
        sql = """
            BEGIN
                PROC_INSERER_EMPLOYE(
                    p_nom => :p_nom,
                    p_prenom => :p_prenom,
                    p_salaire => :p_salaire,
                    p_id_poste => :p_id_poste,
                    p_id_dept => :p_id_dept,
                    p_email => :p_email,
                    p_tel => :p_tel,
                    p_date_naissance => :p_date_naissance,
                    p_adresse => :p_adresse,
                    p_date_emb => :p_date_emb
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_nom": p_nom,
            "p_prenom": p_prenom,
            "p_salaire": p_salaire,
            "p_id_poste": p_id_poste,
            "p_id_dept": p_id_dept,
            "p_email": p_email,
            "p_tel": p_tel,
            "p_date_naissance": date_naissance,
            "p_adresse": p_adresse,
            "p_date_emb": date_emb
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PROC_INSERER_EMPLOYE",
            "message": "Employé inséré avec succès"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: PROC_INSERT_CONTRAT
# ============================================================================
@router.post("/insert_contrat")
def exec_insert_contrat(
    p_type_contrat: str,
    p_date_debut: str,
    p_date_fin: str,
    p_salaire: float,
    p_id_emp: int
):
    """
    Insère un nouveau contrat
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Variables
        p_out_id_contrat = cursor.var(int)
        
        # Convertir les dates
        date_debut = datetime.strptime(p_date_debut, '%Y-%m-%d')
        date_fin = datetime.strptime(p_date_fin, '%Y-%m-%d')
        
        sql = """
            BEGIN
                PROC_INSERT_CONTRAT(
                    p_type_contrat => :p_type_contrat,
                    p_date_debut => :p_date_debut,
                    p_date_fin => :p_date_fin,
                    p_salaire => :p_salaire,
                    p_id_emp => :p_id_emp,
                    p_out_id_contrat => :p_out_id_contrat
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_type_contrat": p_type_contrat,
            "p_date_debut": date_debut,
            "p_date_fin": date_fin,
            "p_salaire": p_salaire,
            "p_id_emp": p_id_emp,
            "p_out_id_contrat": p_out_id_contrat
        })
        conn.commit()
        
        new_id = p_out_id_contrat.getvalue()
        
        return {
            "success": True,
            "procedure": "PROC_INSERT_CONTRAT",
            "new_contrat_id": new_id,
            "message": f"Contrat créé avec ID: {new_id}"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: PROC_MODIFIER_AFFECTATION
# ============================================================================
@router.put("/modifier_affectation")
def exec_modifier_affectation(p_id: int, p_poste: int, p_dept: int):
    """
    Modifie l'affectation d'un employé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                PROC_MODIFIER_AFFECTATION(
                    p_id => :p_id,
                    p_poste => :p_poste,
                    p_dept => :p_dept
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id": p_id,
            "p_poste": p_poste,
            "p_dept": p_dept
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PROC_MODIFIER_AFFECTATION",
            "message": "Affectation modifiée"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: PROC_MODIFIER_EMPLOYE
# ============================================================================
@router.put("/modifier_employe")
def exec_modifier_employe(
    p_id: int,
    p_nom: str,
    p_prenom: str,
    p_id_poste: int,
    p_id_dept: int,
    p_email: str,
    p_tel: str,
    p_date_naissance: str,
    p_adresse: str
):
    """
    Modifie les informations d'un employé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        date_naissance = datetime.strptime(p_date_naissance, '%Y-%m-%d')
        
        sql = """
            BEGIN
                PROC_MODIFIER_EMPLOYE(
                    p_id => :p_id,
                    p_nom => :p_nom,
                    p_prenom => :p_prenom,
                    p_id_poste => :p_id_poste,
                    p_id_dept => :p_id_dept,
                    p_email => :p_email,
                    p_tel => :p_tel,
                    p_date_naissance => :p_date_naissance,
                    p_adresse => :p_adresse
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id": p_id,
            "p_nom": p_nom,
            "p_prenom": p_prenom,
            "p_id_poste": p_id_poste,
            "p_id_dept": p_id_dept,
            "p_email": p_email,
            "p_tel": p_tel,
            "p_date_naissance": date_naissance,
            "p_adresse": p_adresse
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PROC_MODIFIER_EMPLOYE",
            "message": "Employé modifié"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: PROC_MODIFIER_SALAIRE
# ============================================================================
@router.put("/modifier_salaire")
def exec_modifier_salaire(p_id: int, p_nouveau_salaire: float):
    """
    Modifie le salaire d'un employé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                PROC_MODIFIER_SALAIRE(
                    p_id => :p_id,
                    p_nouveau_salaire => :p_nouveau_salaire
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id": p_id,
            "p_nouveau_salaire": p_nouveau_salaire
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PROC_MODIFIER_SALAIRE",
            "message": "Salaire modifié"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: PROC_RENEW_CONTRAT
# ============================================================================
@router.put("/renew_contrat")
def exec_renew_contrat(p_id_contrat: int, p_new_date_fin: str):
    """
    Renouvelle un contrat
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        new_date = datetime.strptime(p_new_date_fin, '%Y-%m-%d')
        
        sql = """
            BEGIN
                PROC_RENEW_CONTRAT(
                    p_id_contrat => :p_id_contrat,
                    p_new_date_fin => :p_new_date_fin
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_contrat": p_id_contrat,
            "p_new_date_fin": new_date
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PROC_RENEW_CONTRAT",
            "message": "Contrat renouvelé"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)



# ============================================================================
# PROCÉDURE: PROPOSE_SALARY_CHANGE
# ============================================================================
@router.post("/propose_salary_change")
def exec_propose_salary_change(
    p_id_emp: int,
    p_new_salary: float,
    p_proposed_by: str,
    p_motif: str
):
    """
    Propose un changement de salaire
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                PROPOSE_SALARY_CHANGE(
                    p_id_emp => :p_id_emp,
                    p_new_salary => :p_new_salary,
                    p_proposed_by => :p_proposed_by,
                    p_motif => :p_motif
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_emp": p_id_emp,
            "p_new_salary": p_new_salary,
            "p_proposed_by": p_proposed_by,
            "p_motif": p_motif
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PROPOSE_SALARY_CHANGE",
            "message": "Changement de salaire proposé"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: PR_UPDATE_DEPARTEMENT
# ============================================================================
@router.put("/update_departement")
def exec_update_departement(
    p_id_dept: int,
    p_nom: str,
    p_localisation: str
):
    """
    Met à jour un département
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                PR_UPDATE_DEPARTEMENT(
                    p_id_dept => :p_id_dept,
                    p_nom => :p_nom,
                    p_localisation => :p_localisation
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_dept": p_id_dept,
            "p_nom": p_nom,
            "p_localisation": p_localisation
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "PR_UPDATE_DEPARTEMENT",
            "message": "Département mis à jour"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: REJECT_SALARY_CHANGE
# ============================================================================
@router.post("/reject_salary_change")
def exec_reject_salary_change(
    p_request_id: int,
    p_reviewer: str,
    p_comment: str
):
    """
    Rejette une demande de changement de salaire
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                REJECT_SALARY_CHANGE(
                    p_request_id => :p_request_id,
                    p_reviewer => :p_reviewer,
                    p_comment => :p_comment
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_request_id": p_request_id,
            "p_reviewer": p_reviewer,
            "p_comment": p_comment
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "REJECT_SALARY_CHANGE",
            "message": "Demande de salaire rejetée"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

# ============================================================================
# PROCÉDURE: TRAITER_CONGE
# ============================================================================
@router.put("/traiter_conge")
def exec_traiter_conge(p_id_conge: int, p_statut: str):
    """
    Traite une demande de congé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = """
            BEGIN
                TRAITER_CONGE(
                    p_id_conge => :p_id_conge,
                    p_statut => :p_statut
                );
            END;
        """
        
        cursor.execute(sql, {
            "p_id_conge": p_id_conge,
            "p_statut": p_statut
        })
        conn.commit()
        
        return {
            "success": True,
            "procedure": "TRAITER_CONGE",
            "message": f"Congé traité avec statut: {p_statut}"
        }
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail=f"Oracle Error: {error_obj.message}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)


# ============================================================================
# PROCÉDURE: PROC_TERMINATE_CONTRAT
# ============================================================================
@router.put("/terminate_contrat")
def exec_terminate_contrat(p_id_contrat: int, p_date_fin: str):
    """
    Termine un contrat
    """
    conn = None
    cursor = None

    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        sql = """
            BEGIN
                PROC_TERMINATE_CONTRAT(
                    p_id_contrat => :p_id_contrat,
                    p_date_fin   => TO_DATE(:p_date_fin, 'YYYY-MM-DD')
                );
            END;
        """

        cursor.execute(sql, {
            "p_id_contrat": p_id_contrat,
            "p_date_fin": p_date_fin
        })

        conn.commit()

        return {
            "success": True,
            "procedure": "PROC_TERMINATE_CONTRAT",
            "id_contrat": p_id_contrat,
            "date_fin": p_date_fin,
            "message": "Contrat terminé avec succès"
        }

    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(
            status_code=400,
            detail=f"Oracle Error: {error_obj.message}"
        )

    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)


# ============================================================================
# ENDPOINT GÉNÉRIQUE (pour compatibilité)
# ============================================================================
@router.post("/{procedure_name}")
def execute_procedure_generic(procedure_name: str, params: Dict[str, Any] = {}):
    """
    Exécute une procédure Oracle de manière générique
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        call_params = {}
        out_params = {}
        
        for param_name, param_value in params.items():
            if param_name.lower().endswith('_out'):
                out_var = cursor.var(str)
                call_params[param_name] = out_var
                out_params[param_name] = out_var
            else:
                call_params[param_name] = param_value
        
        param_names = list(call_params.keys())
        if param_names:
            placeholders = ", ".join([f":{name}" for name in param_names])
            sql = f"BEGIN {procedure_name}({placeholders}); END;"
        else:
            sql = f"BEGIN {procedure_name}; END;"
        
        cursor.execute(sql, call_params)
        conn.commit()
        
        out_results = {}
        for out_name, out_var in out_params.items():
            if hasattr(out_var, 'getvalue'):
                out_results[out_name] = out_var.getvalue()
        
        response = {
            "success": True,
            "message": f"Procédure {procedure_name} exécutée",
            "procedure": procedure_name,
            "input_params": {k: v for k, v in params.items() if not k.lower().endswith('_out')},
        }
        
        if out_results:
            response["output_results"] = out_results
        
        return response
        
    except oracledb.Error as e:
        if conn:
            conn.rollback()
        error_obj, = e.args
        raise HTTPException(status_code=400, detail={
            "error": f"Erreur Oracle",
            "message": error_obj.message,
            "code": error_obj.code
        })
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)




# ============================================================================
# ENDPOINTS UTILITAIRES
# ============================================================================
@router.get("/test/{procedure_name}")
def test_procedure(procedure_name: str):
    """
    Test simple pour vérifier qu'une procédure existe
    """
    conn = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT object_name 
            FROM user_objects 
            WHERE object_type = 'PROCEDURE' 
            AND object_name = UPPER(:name)
        """, {"name": procedure_name})
        
        exists = cursor.fetchone() is not None
        
        cursor.close()
        
        return {
            "exists": exists,
            "procedure": procedure_name.upper(),
            "message": "Procédure trouvée" if exists else "Procédure non trouvée"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if conn:
            db.release_connection(conn)

@router.get("/list")
def list_procedures():
    """Liste toutes les procédures disponibles"""
    conn = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT object_name 
            FROM user_objects 
            WHERE object_type = 'PROCEDURE'
            ORDER BY object_name
        """)
        
        procedures = []
        for row in cursor.fetchall():
            proc_name = row[0]
            
            cursor.execute("""
                SELECT argument_name, in_out, data_type
                FROM user_arguments 
                WHERE object_name = :name
                ORDER BY sequence
            """, {"name": proc_name})
            
            params = []
            for arg in cursor.fetchall():
                if arg[0]:
                    params.append(f"{arg[0]} ({arg[1]})")
            
            procedures.append({
                "name": proc_name,
                "type": "PROCEDURE",
                "parameters": params,
                "endpoint": f"/procedures/{proc_name.lower()}"
            })
        
        return {"procedures": procedures}
        
    except Exception as e:
        return {"procedures": [], "error": str(e)}
    finally:
        if conn:
            db.release_connection(conn)