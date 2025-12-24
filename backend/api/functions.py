from fastapi import APIRouter, HTTPException
from database import db
from typing import Dict, Any, List, Optional
import oracledb
from datetime import datetime, date
import json

router = APIRouter(prefix="/functions", tags=["Functions"])






# ============================================================================
# FONCTION: FN_CONTRAT_DUREE_JOURS
# ============================================================================
@router.get("/contrat_duree_jours/{p_id_contrat}")
def exec_fn_contrat_duree_jours(p_id_contrat: int):
    """
    Calcule la durée en jours d'un contrat
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_CONTRAT_DUREE_JOURS(:p_id_contrat) FROM dual"
        cursor.execute(sql, {"p_id_contrat": p_id_contrat})
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_CONTRAT_DUREE_JOURS",
            "contrat_id": p_id_contrat,
            "duree_jours": result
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
# FONCTION: FN_COUNT_EMPLOYES_POSTE
# ============================================================================
@router.get("/count_employes_poste/{p_posteid}")
def exec_fn_count_employes_poste(p_posteid: int):
    """
    Compte le nombre d'employés pour un poste
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_COUNT_EMPLOYES_POSTE(:p_posteid) FROM dual"
        cursor.execute(sql, {"p_posteid": p_posteid})
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_COUNT_EMPLOYES_POSTE",
            "poste_id": p_posteid,
            "nombre_employes": result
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
# FONCTION: FN_EMP_A_CONTRAT_ACTIF
# ============================================================================
@router.get("/emp_a_contrat_actif/{p_id_emp}")
def exec_fn_emp_a_contrat_actif(p_id_emp: int):
    """
    Vérifie si un employé a un contrat actif
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_EMP_A_CONTRAT_ACTIF(:p_id_emp) FROM dual"
        cursor.execute(sql, {"p_id_emp": p_id_emp})
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_EMP_A_CONTRAT_ACTIF",
            "employee_id": p_id_emp,
            "a_contrat_actif": bool(result),
            "message": "A un contrat actif" if result else "N'a pas de contrat actif"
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
# FONCTION: FN_EMP_DEJA_FORME
# ============================================================================
@router.get("/emp_deja_forme")
def exec_fn_emp_deja_forme(p_id_emp: int, p_id_form: int):
    """
    Vérifie si un employé est déjà inscrit à une formation
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_EMP_DEJA_FORME(:p_id_emp, :p_id_form) FROM dual"
        cursor.execute(sql, {
            "p_id_emp": p_id_emp,
            "p_id_form": p_id_form
        })
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_EMP_DEJA_FORME",
            "employee_id": p_id_emp,
            "formation_id": p_id_form,
            "deja_inscrit": bool(result),
            "message": "Déjà inscrit" if result else "Pas encore inscrit"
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
# FONCTION: FN_INTITULE_POSTE
# ============================================================================
@router.get("/intitule_poste/{p_posteid}")
def exec_fn_intitule_poste(p_posteid: int):
    """
    Récupère l'intitulé d'un poste
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_INTITULE_POSTE(:p_posteid) FROM dual"
        cursor.execute(sql, {"p_posteid": p_posteid})
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_INTITULE_POSTE",
            "poste_id": p_posteid,
            "intitule": result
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
# FONCTION: FN_NB_EMP_PAR_DEPT
# ============================================================================
@router.get("/nb_emp_par_dept/{p_id_dept}")
def exec_fn_nb_emp_par_dept(p_id_dept: int):
    """
    Compte le nombre d'employés par département
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_NB_EMP_PAR_DEPT(:p_id_dept) FROM dual"
        cursor.execute(sql, {"p_id_dept": p_id_dept})
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_NB_EMP_PAR_DEPT",
            "departement_id": p_id_dept,
            "nombre_employes": result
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
# FONCTION: FN_SALAIRE_DEPUIS_CONTRAT_ACTIF
# ============================================================================
@router.get("/salaire_depuis_contrat_actif/{p_id_emp}")
def exec_fn_salaire_depuis_contrat_actif(p_id_emp: int):
    """
    Récupère le salaire depuis le contrat actif d'un employé
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FN_SALAIRE_DEPUIS_CONTRAT_ACTIF(:p_id_emp) FROM dual"
        cursor.execute(sql, {"p_id_emp": p_id_emp})
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FN_SALAIRE_DEPUIS_CONTRAT_ACTIF",
            "employee_id": p_id_emp,
            "salaire_contrat": float(result) if result is not None else None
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
# FONCTION: FUNC_NBR_DEPARTEMENTS (sans paramètres)
# ============================================================================
@router.get("/nbr_departements")
def exec_func_nbr_departements():
    """
    Retourne le nombre total de départements
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        sql = "SELECT FUNC_NBR_DEPARTEMENTS() FROM dual"
        cursor.execute(sql)
        
        result = cursor.fetchone()[0]
        
        return {
            "success": True,
            "function": "FUNC_NBR_DEPARTEMENTS",
            "nombre_departements": result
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
# FONCTION: FN_NB_EMPLOYE (sans paramètres)
# ============================================================================
@router.get("/nb_employes")
def get_nb_employes():
    conn = db.get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT FN_NB_EMPLOYE FROM dual")
        nb, = cursor.fetchone()

        return {
            "success": True,
            "nb_employes": nb
        }

    finally:
        cursor.close()
        db.release_connection(conn)


# ============================================================================
# FONCTION: FN_NB_CONTRATS_ACTIFS (sans paramètres)
# ============================================================================

@router.get("/nb-contrats-actifs")
def get_nb_contrats_actifs():
    """
    Retourne le nombre de contrats actifs
    """
    conn = None
    cursor = None

    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        # Appel de la fonction Oracle
        cursor.execute("SELECT FN_NB_CONTRATS_ACTIFS FROM dual")
        nb_contrats, = cursor.fetchone()

        return {
            "success": True,
            "nb_contrats_actifs": nb_contrats
        }

    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(
            status_code=500,
            detail=f"Oracle Error: {error_obj.message}"
        )

    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)


# ============================================================================
# FONCTION:FN_NB_FORMATIONS (sans paramètres)
# ============================================================================

@router.get("/nb-formations")
def get_nb_formations():
    conn = db.get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT FN_NB_FORMATIONS FROM dual")
        nb_formations, = cursor.fetchone()

        return {
            "success": True,
            "nb_formations": nb_formations
        }

    finally:
        cursor.close()
        db.release_connection(conn)


# ============================================================================
# nb-employes-formation
# ============================================================================

@router.get("/nb-employes-formation/{id_formation}")
def get_nb_employes_formation(id_formation: int):
    """
    Retourne le nombre d'employés inscrits dans une formation
    """
    conn = None
    cursor = None

    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        # Appel de la fonction Oracle
        cursor.execute(
            "SELECT FN_NB_EMPLOYES_FORMATION(:id_form) FROM dual",
            {"id_form": id_formation}
        )

        nb_employes, = cursor.fetchone()

        return {
            "success": True,
            "id_formation": id_formation,
            "nb_employes": nb_employes
        }

    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(
            status_code=500,
            detail=f"Oracle Error: {error_obj.message}"
        )

    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)



# ============================================================================
# FN_NB_POSTES
# ============================================================================

@router.get("/nb-postes")
def get_nb_postes():
    conn = db.get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT FN_NB_POSTES FROM dual")
        nb_postes, = cursor.fetchone()

        return {
            "success": True,
            "nb_postes": nb_postes
        }

    finally:
        cursor.close()
        db.release_connection(conn)

# ============================================================================
# ENDPOINT GÉNÉRIQUE POUR LES FONCTIONS
# ============================================================================
@router.post("/{function_name}")
def execute_function_generic(function_name: str, params: Dict[str, Any] = {}):
    """
    Exécute une fonction Oracle de manière générique
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Préparer les paramètres
        call_params = {}
        for key, value in params.items():
            # Convertir les dates si nécessaire
            if isinstance(value, str) and ('date' in key.lower()):
                try:
                    value = datetime.strptime(value, '%Y-%m-%d')
                except:
                    pass
            call_params[key] = value
        
        # Construire l'appel SQL
        if call_params:
            placeholders = ", ".join([f":{k}" for k in call_params.keys()])
            sql = f"SELECT {function_name}({placeholders}) FROM dual"
            cursor.execute(sql, call_params)
        else:
            sql = f"SELECT {function_name}() FROM dual"
            cursor.execute(sql)
        
        result = cursor.fetchone()[0]
        
        # Convertir le résultat
        if isinstance(result, (datetime, date)):
            result = result.isoformat()
        elif isinstance(result, oracledb.LOB):
            try:
                result = result.read()
            except:
                result = str(result)
        elif isinstance(result, bytes):
            try:
                result = result.decode('utf-8')
            except:
                result = str(result)
        
        return {
            "success": True,
            "function": function_name,
            "parameters": params,
            "result": result
        }
        
    except oracledb.Error as e:
        error_obj, = e.args
        raise HTTPException(status_code=400, detail={
            "error": "Oracle Error",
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
@router.get("/info/{function_name}")
def get_function_info(function_name: str):
    """
    Récupère les informations détaillées d'une fonction
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        # Infos de base
        cursor.execute("""
            SELECT 
                object_name,
                created,
                status,
                last_ddl_time
            FROM user_objects 
            WHERE object_name = UPPER(:name)
              AND object_type = 'FUNCTION'
        """, {"name": function_name})
        
        basic_info = cursor.fetchone()
        
        if not basic_info:
            raise HTTPException(404, f"Fonction '{function_name}' non trouvée")
        
        # Paramètres
        cursor.execute("""
            SELECT 
                argument_name,
                in_out,
                data_type,
                data_length,
                sequence
            FROM user_arguments 
            WHERE object_name = UPPER(:name)
            ORDER BY sequence
        """, {"name": function_name})
        
        params = []
        return_type = None
        
        for row in cursor:
            arg_name, in_out, data_type, data_length, seq = row
            
            if arg_name is None:  # C'est le type de retour
                return_type = {
                    "type": data_type,
                    "length": data_length
                }
            else:
                params.append({
                    "name": arg_name,
                    "direction": in_out or "IN",
                    "type": data_type,
                    "length": data_length,
                    "position": seq
                })
        
        # Déterminer le type
        func_type = "UNKNOWN"
        if return_type and 'CURSOR' in (return_type.get('type') or '').upper():
            func_type = "REF_CURSOR"
        elif not params:
            func_type = "NO_PARAMS"
        else:
            func_type = "WITH_PARAMS"
        
        return {
            "name": basic_info[0],
            "created": basic_info[1].isoformat() if basic_info[1] else None,
            "status": basic_info[2],
            "last_modified": basic_info[3].isoformat() if basic_info[3] else None,
            "type": func_type,
            "return_type": return_type,
            "parameters": params,
            "endpoint": f"/functions/{function_name.lower()}"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(500, str(e))
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)

@router.get("/list")
def list_all_functions():
    """
    Liste toutes les fonctions disponibles
    """
    conn = None
    cursor = None
    
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            SELECT 
                o.object_name,
                o.status,
                COUNT(DISTINCT a.argument_name) as param_count,
                MAX(CASE WHEN a.data_type LIKE '%CURSOR%' THEN 1 ELSE 0 END) as returns_cursor
            FROM user_objects o
            LEFT JOIN user_arguments a ON o.object_name = a.object_name
            WHERE o.object_type = 'FUNCTION'
            GROUP BY o.object_name, o.status
            ORDER BY o.object_name
        """)
        
        functions = []
        for row in cursor:
            func_name, status, param_count, returns_cursor = row
            
            func_type = "REF_CURSOR" if returns_cursor == 1 else "SCALAR"
            
            functions.append({
                "name": func_name,
                "type": func_type,
                "status": status,
                "parameter_count": param_count,
                "endpoint": f"/functions/{func_name.lower()}"
            })
        
        return {
            "count": len(functions),
            "functions": functions
        }
        
    except Exception as e:
        raise HTTPException(500, str(e))
    finally:
        if cursor:
            cursor.close()
        if conn:
            db.release_connection(conn)