from fastapi import APIRouter, HTTPException
from database import db
import oracledb
import os

# UN SEUL router avec préfixe /views
router = APIRouter(prefix="/views", tags=["Views"])

DSN = f"{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_SERVICE')}"

@router.get("/{name}")
def get_table_or_view(name: str, limit: int = 100):
    """
    Lire N'IMPORTE QUELLE table ou view Oracle
    Oracle gère les droits
    """
    conn = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute(f"SELECT * FROM {name} FETCH FIRST :limit ROWS ONLY", {"limit": limit})
        columns = [col[0] for col in cursor.description]
        rows = cursor.fetchall()

        data = [dict(zip(columns, row)) for row in rows]
        return data

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        if conn:
            db.release_connection(conn)

@router.post("/login")
def login(data: dict):
    try:
        # Connexion avec les identifiants Oracle de l'utilisateur
        connection = oracledb.connect(
            user=data["username"],
            password=data["password"],
            dsn=DSN
        )

        cursor = connection.cursor()

        # Récupérer les rôles Oracle
        cursor.execute("SELECT granted_role FROM user_role_privs")
        roles = [r[0] for r in cursor.fetchall()]

        cursor.close()
        connection.close()

        return {
            "status": "success",
            "roles": roles
        }

    except oracledb.DatabaseError:
        raise HTTPException(status_code=401, detail="Identifiants Oracle invalides")
    

@router.get("/employes/global")
def get_employes_global():
    """
    Liste globale des employés (via la VIEW V_EMPLOYE_GLOBAL)
    """
    conn = None
    cursor = None

    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ID_EMP,
                NOM,
                PRENOM,
                INTITULE_POSTE,
                NOM_DEPT,
                LOCALISATION,
                TYPE_CONTRAT,
                DATE_DEBUT_CONTRAT,
                DATE_FIN_CONTRAT,
                SALAIRE_BASE,
                SALAIRE,
                STATUT_CONTRAT,
                FORMATIONS_IDS
            FROM V_EMPLOYE_GLOBAL
            ORDER BY NOM, PRENOM
        """)

        rows = cursor.fetchall()
        columns = [col[0].lower() for col in cursor.description]

        data = [dict(zip(columns, row)) for row in rows]

        return {
            "success": True,
            "count": len(data),
            "data": data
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




@router.get("/departements")
def get_departements():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ID_DEPT,
                NOM_DEPT,
                LOCALISATION
            FROM RH_PROJET.V_DEPARTEMENT
            ORDER BY NOM_DEPT
        """)

        rows = cursor.fetchall()
        columns = [col[0].lower() for col in cursor.description]
        data = [dict(zip(columns, row)) for row in rows]

        return {"success": True, "count": len(data), "data": data}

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


@router.get("/postes")
def get_postes():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ID_POSTE,
                INTITULE_POSTE,
                DESCRIPTION,
                NIVEAU
            FROM RH_PROJET.V_POSTE
            ORDER BY INTITULE_POSTE
        """)

        rows = cursor.fetchall()
        columns = [col[0].lower() for col in cursor.description]
        data = [dict(zip(columns, row)) for row in rows]

        return {"success": True, "count": len(data), "data": data}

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


@router.get("/contrats")
def get_contrats():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ID_CONTRAT,
                ID_EMP,
                TYPE_CONTRAT,
                DATE_DEBUT,
                DATE_FIN,
                SALAIRE_BASE,
                STATUT
            FROM RH_PROJET.V_CONTRAT
            ORDER BY DATE_DEBUT DESC
        """)

        rows = cursor.fetchall()
        columns = [col[0].lower() for col in cursor.description]
        data = [dict(zip(columns, row)) for row in rows]

        return {"success": True, "count": len(data), "data": data}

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

@router.get("/formations")
def get_formations():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ID_FORM,
                TITRE_FORM,
                ORGANISME,
                DATE_FORM,
                DUREE_JOURS
            FROM RH_PROJET.V_FORMATION
            ORDER BY DATE_FORM DESC
        """)

        rows = cursor.fetchall()
        columns = [col[0].lower() for col in cursor.description]
        data = [dict(zip(columns, row)) for row in rows]

        return {"success": True, "count": len(data), "data": data}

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


@router.get("/conges")
def get_conges():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT
                ID_CONGE,
                ID_EMP,
                TYPE_CONGE,
                DATE_DEBUT,
                DATE_FIN,
                STATUT
            FROM RH_PROJET.V_CONGE
            ORDER BY DATE_DEBUT DESC
        """)

        rows = cursor.fetchall()
        columns = [col[0].lower() for col in cursor.description]
        data = [dict(zip(columns, row)) for row in rows]

        return {"success": True, "count": len(data), "data": data}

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