"""
Yield Model Loader
Safely loads serialized scikit-learn models and training metadata.
Handles missing or corrupted model artifacts gracefully.
"""
import json
import logging
from typing import Optional, Tuple, Any, Dict
import joblib
from app.config import settings

logger = logging.getLogger(__name__)

# Cache loaded model in memory
_CACHED_MODEL: Optional[Any] = None
_CACHED_METADATA: Optional[Dict[str, Any]] = None

def load_yield_model() -> Tuple[Optional[Any], Optional[Dict[str, Any]]]:
    """
    Attempts to load the trained model artifact and its metadata.
    Returns (model, metadata_dict) or (None, None).
    """
    global _CACHED_MODEL, _CACHED_METADATA
    
    if _CACHED_MODEL is not None and _CACHED_METADATA is not None:
        return _CACHED_MODEL, _CACHED_METADATA
        
    model_path = settings.model_artifact_path
    meta_path = settings.model_metadata_path
    
    if not model_path.exists() or not meta_path.exists():
        logger.warning(f"Yield model artifact not found at {model_path}. Predictions will be unavailable.")
        return None, None
        
    try:
        model = joblib.load(model_path)
        with open(meta_path, "r", encoding="utf-8") as f:
            metadata = json.load(f)
            
        _CACHED_MODEL = model
        _CACHED_METADATA = metadata
        logger.info(f"Loaded {metadata.get('model_name', 'Yield Model')} successfully.")
        return _CACHED_MODEL, _CACHED_METADATA
        
    except Exception as e:
        logger.error(f"Error loading yield model from {model_path}: {e}")
        return None, None

def is_model_available() -> bool:
    """Check if model is currently loaded and available for inference."""
    model, _ = load_yield_model()
    return model is not None
