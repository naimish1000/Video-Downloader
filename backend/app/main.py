
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from app.routes.downloader import router as downloader_router

app = FastAPI(title="ClipFetch API")

# Connect React frontend to FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Homepage
@app.get("/")
def home():
    return {"message": "ClipFetch API is running!"}


# Backend health check
@app.get("/api/health")
def health_check():
    return {"status": "success", "message": "Backend connected successfully"}


app.include_router(downloader_router)
