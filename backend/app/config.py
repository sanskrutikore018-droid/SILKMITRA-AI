"""
Configuration settings for SILKMITRA AI Backend
Reads environment variables with sensible defaults.
"""
import os
from pathlib import Path
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent.parent

class Settings(BaseModel):
    app_name: str = os.getenv("APP_NAME", "SILKMITRA AI")
    app_version: str = "1.0.0"
    tagline: str = "Your Intelligent Companion for Sericulture"
    app_env: str = os.getenv("APP_ENV", "development")
    host: str = os.getenv("HOST", "127.0.0.1")
    port: int = int(os.getenv("PORT", 8000))
    
    # CORS
    cors_origins: list[str] = [
        origin.strip() 
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000").split(",") 
        if origin.strip()
    ]
    
    # Image constraints
    max_upload_size_bytes: int = 5 * 1024 * 1024  # 5 MB
    allowed_mime_types: list[str] = ["image/jpeg", "image/png", "image/webp"]
    allowed_extensions: list[str] = [".jpg", ".jpeg", ".png", ".webp"]
    
    # Climate Provider
    weather_provider: str = os.getenv("WEATHER_PROVIDER", "open-meteo")
    openweathermap_api_key: str = os.getenv("OPENWEATHERMAP_API_KEY", "")
    
    # File Paths
    data_dir: Path = BASE_DIR / "app" / "data"
    ml_dir: Path = BASE_DIR / "app" / "ml"
    sample_dataset_path: Path = BASE_DIR / "app" / "data" / "sample_yield_data.csv"
    model_artifact_path: Path = BASE_DIR / "app" / "ml" / "yield_model.joblib"
    model_metadata_path: Path = BASE_DIR / "app" / "ml" / "yield_model_meta.json"

settings = Settings()
