from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import admin, auth, categories, favorites, providers, reports, reviews
from app.db.database import Base, engine
from app.models import *  # noqa: F401,F403

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Local Service Finder API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(categories.router)
app.include_router(providers.router)
app.include_router(reviews.router)
app.include_router(favorites.router)
app.include_router(reports.router)
app.include_router(admin.router)


@app.get("/")
def root():
    return {"message": "Local Service Finder API is running"}
