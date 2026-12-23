"""Entry point: creates the FastAPI app and wires everything together."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from loguru import logger

from app.api.health import router as health_router
from app.core.config import settings
from app.core.logging import setup_logging

setup_logging(settings.log_level)

app = FastAPI(title="AI Kubernetes Agent")

# Browsers block calls from localhost:3000 to localhost:8000 unless we allow it.
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)

logger.info("AI Kubernetes Agent backend is ready")
