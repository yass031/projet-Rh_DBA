from fastapi import FastAPI
from api.views import router as views_router
from api.procedures import router as procedures_router
from api.functions import router as functions_router
from fastapi.middleware.cors import CORSMiddleware  # <-- IMPORTANT

app = FastAPI(title="RH Backend - Oracle")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Ton frontend React
    allow_credentials=True,
    allow_methods=["*"],  # GET, POST, PUT, DELETE, etc.
    allow_headers=["*"],  # Tous les headers
)

app.include_router(views_router)
app.include_router(procedures_router)
app.include_router(functions_router)

