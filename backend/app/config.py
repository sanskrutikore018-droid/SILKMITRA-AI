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
    port: int = int(os.getenv("PORT", 8001))
    
    # CORS
    cors_origins: list[str] = [
        origin.strip() 
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000").split(",") 
        if origin.strip()
    ]
    
    # Image constraints (allow high-resolution mobile & DSLR field photographs up to 15 MB)
    max_upload_size_bytes: int = 15 * 1024 * 1024  # 15 MB
    allowed_mime_types: list[str] = ["image/jpeg", "image/png", "image/webp"]
    allowed_extensions: list[str] = [".jpg", ".jpeg", ".png", ".webp"]
    
    # Climate Provider
    weather_provider: str = os.getenv("WEATHER_PROVIDER", "open-meteo")
    openweathermap_api_key: str = os.getenv("OPENWEATHERMAP_API_KEY", "")
    
    # Database and Cloud Storage
    database_url: str = os.getenv("DATABASE_URL", "")
    
    # Security & Admin Access
    expert_secret_key: str = os.getenv("EXPERT_SECRET_KEY", "silkmitra_expert_dev_key")
    rate_limit_per_minute: int = int(os.getenv("RATE_LIMIT_PER_MINUTE", "60"))
    rate_limit_rearing_capacity_rpm: int = int(os.getenv("RATE_LIMIT_REARING_CAPACITY_RPM", "60"))
    rate_limit_recommendations_rpm: int = int(os.getenv("RATE_LIMIT_RECOMMENDATIONS_RPM", "60"))
    rate_limit_assistant_rpm: int = int(os.getenv("RATE_LIMIT_ASSISTANT_RPM", "45"))
    rate_limit_leaf_analysis_rpm: int = int(os.getenv("RATE_LIMIT_LEAF_ANALYSIS_RPM", "40"))
    rate_limit_climate_rpm: int = int(os.getenv("RATE_LIMIT_CLIMATE_RPM", "90"))
    rate_limit_dashboard_sync_rpm: int = int(os.getenv("RATE_LIMIT_DASHBOARD_SYNC_RPM", "120"))
    enable_docs: bool = os.getenv("ENABLE_DOCS", "true" if os.getenv("APP_ENV", "development") != "production" else "false").lower() == "true"
    
    # File Paths
    data_dir: Path = BASE_DIR / "app" / "data"
    ml_dir: Path = BASE_DIR / "app" / "ml"
    sample_dataset_path: Path = BASE_DIR / "app" / "data" / "sample_yield_data.csv"
    model_artifact_path: Path = BASE_DIR / "app" / "ml" / "yield_model.joblib"
    model_metadata_path: Path = BASE_DIR / "app" / "ml" / "yield_model_meta.json"

settings = Settings()
