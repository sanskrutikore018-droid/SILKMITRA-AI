"""
SILKMITRA AI — FastAPI Backend Application
Your Intelligent Companion for Sericulture
Provides Leaf Analysis, Climate Data, Yield Prediction, and Explainable Rearing Recommendations.
"""
import logging
from typing import Optional
from fastapi import FastAPI, UploadFile, File, Query, HTTPException, status, Request, Form, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.schemas import (
    HealthResponse,
    LeafAnalysisResponse,
    ClimateResponse,
    RearingCapacityRequest,
    RearingCapacityResponse,
    RecommendationRequest,
    RecommendationResponse,
    CollectedSampleRecord,
    SampleSubmissionResponse,
    ExpertVerificationRequest,
    ExpertVerificationResponse,
    KnowledgeBaseResponse,
    SericultureKnowledgeItem,
    FarmerHistoryResponse,
    FarmerSessionRecord,
    AssistantChatRequest,
    AssistantChatResponse,
    DecisionEngineRequest,
    DecisionEngineResponse,
    SessionComparisonResponse
)
from app.services.image_service import validate_and_load_image
from app.services.leaf_analysis import process_leaf_image
from app.services.climate_service import get_climate_data
from app.services.rearing_capacity import predict_rearing_capacity
from app.services.recommendation import generate_rearing_recommendation
from app.services.data_collection_service import submit_farmer_sample, list_samples, verify_sample_by_expert
from app.services.knowledge_service import get_all_topics, get_topic_by_id, query_knowledge
from app.services.farmer_history_service import save_session, get_history, clear_history, compare_sessions
from app.services.assistant_service import answer_farmer_question
from app.services.decision_engine import generate_decision_support
from app.ml.model_loader import is_model_available
from app.ml.disease_model_loader import is_disease_model_available
from app.ml.yolo_detector import is_yolo_model_available

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("silkmitra-backend")

# Initialize FastAPI App (v1.0.0, 15 MB image support)
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Intelligent AI sericulture companion: Mulberry leaf visual analysis, real climate integration, cocoon yield estimation, and explainable rearing recommendations.",
    docs_url="/docs" if settings.enable_docs else None,
    redoc_url="/redoc" if settings.enable_docs else None
)

# In-Memory Thread-Safe Scoped Sliding Window Rate Limiter
import math
import time
from collections import defaultdict
import threading
from typing import Dict, Tuple

SCOPE_RATE_LIMITS: Dict[str, int] = {
    "rearing_capacity": settings.rate_limit_rearing_capacity_rpm,
    "recommendations": settings.rate_limit_recommendations_rpm,
    "assistant": settings.rate_limit_assistant_rpm,
    "leaf_analysis": settings.rate_limit_leaf_analysis_rpm,
    "climate": settings.rate_limit_climate_rpm,
    "dashboard_sync": settings.rate_limit_dashboard_sync_rpm,
    "default": settings.rate_limit_per_minute,
}


def resolve_rate_limit_scope(path: str) -> str:
    """Maps an API path to its isolated rate-limit bucket so UI background sync does not starve predictions."""
    if path.startswith("/api/v1/rearing-capacity") or path.startswith("/api/v1/yield-prediction"):
        return "rearing_capacity"
    if path.startswith("/api/v1/recommendations"):
        return "recommendations"
    if path.startswith("/api/v1/assistant"):
        return "assistant"
    if path.startswith("/api/v1/leaf-analysis"):
        return "leaf_analysis"
    if path.startswith("/api/v1/climate"):
        return "climate"
    if (
        path.startswith("/api/v1/decision-support")
        or path.startswith("/api/v1/farmer/history")
        or path.startswith("/api/v1/knowledge")
    ):
        return "dashboard_sync"
    return "default"


class InMemoryRateLimiter:
    def __init__(self, scope_limits: Optional[Dict[str, int]] = None, default_rpm: int = 60):
        self.scope_limits = scope_limits or {"default": default_rpm}
        self.default_rpm = default_rpm
        self.requests: Dict[Tuple[str, str], list[float]] = defaultdict(list)
        self.lock = threading.Lock()

    def check(self, client_ip: str, scope: str = "default") -> Tuple[bool, int, int, int]:
        """
        Evaluates whether `(client_ip, scope)` is within its 60s sliding window.
        Returns `(allowed, limit, remaining, retry_after_seconds)`.
        """
        limit = self.scope_limits.get(scope, self.default_rpm)
        now = time.time()
        cutoff = now - 60.0
        bucket_key = (client_ip, scope)
        with self.lock:
            timestamps = [t for t in self.requests[bucket_key] if t > cutoff]
            if len(timestamps) >= limit:
                self.requests[bucket_key] = timestamps
                oldest = timestamps[0] if timestamps else now
                retry_after = max(1, min(60, math.ceil(60.0 - (now - oldest))))
                return False, limit, 0, retry_after
            timestamps.append(now)
            self.requests[bucket_key] = timestamps
            remaining = max(0, limit - len(timestamps))
            return True, limit, remaining, 0

    def is_allowed(self, client_ip: str, scope: str = "default") -> bool:
        allowed, _, _, _ = self.check(client_ip, scope)
        return allowed


rate_limiter = InMemoryRateLimiter(scope_limits=SCOPE_RATE_LIMITS, default_rpm=settings.rate_limit_per_minute)


# Rate Limiting & Security Headers Middleware
@app.middleware("http")
async def rate_limit_and_security_headers_middleware(request: Request, call_next):
    # 1. Evaluate Scoped Rate Limiting (exempt /health, /ready, /docs, /redoc, /openapi.json, and OPTIONS preflights)
    path = request.url.path
    rate_headers = {}
    if request.method != "OPTIONS" and path not in ["/health", "/ready", "/docs", "/redoc", "/openapi.json", "/"]:
        forwarded = request.headers.get("x-forwarded-for")
        client_ip = forwarded.split(",")[0].strip() if forwarded else (request.client.host if request.client else "unknown")
        scope = resolve_rate_limit_scope(path)
        allowed, limit, remaining, retry_after = rate_limiter.check(client_ip, scope)
        rate_headers = {
            "X-RateLimit-Limit": str(limit),
            "X-RateLimit-Remaining": str(remaining),
            "X-RateLimit-Scope": scope,
        }
        if not allowed:
            logger.warning(
                f"Rate limit exceeded ({limit} rpm, scope={scope}) for IP: {client_ip} on path: {path}; retry_after={retry_after}s"
            )
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                content={
                    "detail": f"Too many requests for {scope.replace('_', ' ')}. Please wait {retry_after} seconds before submitting more queries.",
                    "error": True,
                    "retry_after_seconds": retry_after,
                    "limit_scope": scope,
                    "limit_per_minute": limit,
                },
                headers={
                    "Retry-After": str(retry_after),
                    "Access-Control-Expose-Headers": "Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Scope",
                    **rate_headers,
                },
            )

    response = await call_next(request)

    # 2. Inject Production Security & Rate-Limit Metadata Headers
    for k, v in rate_headers.items():
        response.headers[k] = v
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    if settings.app_env == "production":
        response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"

    return response

# CORS Middleware — environment-hardened allowlist
if settings.app_env == "production":
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization", "X-Requested-With", "Accept"],
        expose_headers=["Retry-After", "X-RateLimit-Limit", "X-RateLimit-Remaining", "X-RateLimit-Scope"],
    )
else:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins + ["http://localhost:3000", "http://127.0.0.1:3000"],
        allow_origin_regex=r"https?://(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|.*\.vercel\.app|.*\.onrender\.com|.*\.railway\.app)(:\d+)?",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["Retry-After", "X-RateLimit-Limit", "X-RateLimit-Remaining", "X-RateLimit-Scope"],
    )

# Global Exception Handlers (never leak raw stack traces)
@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "error": True}
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled server error on {request.url.path}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail": "An internal error occurred while processing your request. Please check input parameters or try again.",
            "error": True
        }
    )

# --- Startup Event: ML Warm-Up ---
@app.on_event("startup")
async def startup_warmup():
    """Warms up ML models during application boot to eliminate the 10-second first-request cold start."""
    logger.info("Initializing ML model warm-up...")
    try:
        from PIL import Image
        dummy_img = Image.new("RGB", (64, 64), color=(34, 139, 34))
        # Warm up YOLO
        from app.ml.yolo_detector import detect_foliar_regions
        detect_foliar_regions(dummy_img)
        # Warm up SVM & feature extractor
        from app.ml.disease_model_loader import predict_leaf_disease
        predict_leaf_disease(dummy_img)
        logger.info("ML model warm-up completed successfully. Ready for instant farmer queries.")
    except Exception as e:
        logger.warning(f"ML warm-up notice (non-fatal): {e}")

# --- 1. Root, Health & Readiness Endpoints ---
@app.get("/", tags=["System"])
async def root():
    """Welcome endpoint for SILKMITRA AI backend."""
    return {
        "app": settings.app_name,
        "tagline": settings.tagline,
        "version": settings.app_version,
        "status": "online",
        "documentation": "/docs" if settings.enable_docs else "Disabled in production",
        "health": "/health",
        "ready": "/ready"
    }

@app.get("/health", response_model=HealthResponse, tags=["System"])
async def health_check():
    """Returns backend system status and operational availability of all services."""
    return HealthResponse(
        status="healthy",
        application=settings.app_name,
        tagline=settings.tagline,
        version=settings.app_version,
        services={
            "leaf_image_analysis": "Operational (Pillow & NumPy)",
            "foliar_yolo_detector": "Available (Trained YOLOv8n Object Detector)" if is_yolo_model_available() else "Awaiting weights",
            "disease_svm_classifier": "Available (Trained 48-D SVM Pipeline, 97.2% Accuracy)" if is_disease_model_available() else "Model file missing",
            "climate_service": f"Operational ({settings.weather_provider})",
            "yield_ml_model": "Available (Legacy Archive Model)" if is_model_available() else "Model file missing",
            "silkworm_rearing_capacity": "Operational (User-Defined Calculation Rule; Pending Field Validation)",
            "rearing_recommendations": "Operational (User-Defined Calculation Rule; Pending Field Validation)"
        }
    )

@app.get("/ready", tags=["System"])
async def readiness_check():
    """Kubernetes / Docker Compose readiness probe verifying database and ML models."""
    from app.db import get_db_connection
    from app.ml.disease_model_loader import is_disease_model_available
    from app.ml.yolo_detector import is_yolo_model_available

    db_ready = False
    try:
        conn = get_db_connection()
        conn.execute("SELECT 1;").fetchone()
        conn.close()
        db_ready = True
    except Exception:
        db_ready = False

    models_ready = is_disease_model_available() and is_yolo_model_available()

    if db_ready and models_ready:
        return {"status": "ready", "database": "connected", "models": "loaded"}
    else:
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={"status": "not_ready", "database": db_ready, "models": models_ready}
        )

# --- 2. Leaf Analysis Endpoint ---
@app.post("/api/v1/leaf-analysis", response_model=LeafAnalysisResponse, tags=["Sericulture Analysis"])
@app.post("/api/v1/disease-detection", response_model=LeafAnalysisResponse, tags=["Disease Detection"])
async def analyze_leaf(file: UploadFile = File(...)):
    """
    Accepts an uploaded photograph of a mulberry leaf or farm condition.
    Safely validates file format and size, decodes pixels, and computes genuine visual features.
    """
    try:
        contents = await file.read()
        pil_img, validation_info = validate_and_load_image(file, contents)
        analysis_result = process_leaf_image(pil_img, validation_info)
        return analysis_result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Image processing failed: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Failed to process image features: {str(e)}"
        )

# --- 3. Climate Endpoint ---
@app.get("/api/v1/climate", response_model=ClimateResponse, tags=["Climate"])
async def get_climate(
    location: Optional[str] = Query(None, description="Sericulture district or region name"),
    lat: Optional[float] = Query(None, description="Latitude from GPS"),
    lon: Optional[float] = Query(None, description="Longitude from GPS")
):
    """
    Retrieves current climate conditions from meteorological provider and assesses sericulture rearing suitability.
    """
    return await get_climate_data(location=location, lat=lat, lon=lon)

# --- 4. AI-Based Silkworm Rearing Capacity Prediction Endpoints ---
@app.post("/api/v1/rearing-capacity", response_model=RearingCapacityResponse, tags=["Silkworm Rearing Capacity"])
async def predict_capacity(request: RearingCapacityRequest):
    """
    Recommends maximum silkworms for 1 rearing cycle using the centralized user-defined formula:
    floor(min((Leaf kg / 1100) * 50000, (Shed Area sq ft / 400) * 50000)).
    """
    return predict_rearing_capacity(request)

@app.post("/api/v1/yield-prediction", response_model=RearingCapacityResponse, tags=["Silkworm Rearing Capacity"])
async def predict_yield(request: RearingCapacityRequest):
    """
    Backward-compatible alias delegating directly to the centralized Silkworm Rearing Capacity engine.
    """
    return predict_rearing_capacity(request)

# --- 5. Rearing Recommendations Endpoint ---
@app.post("/api/v1/recommendations", response_model=RecommendationResponse, tags=["Sericulture Recommendations"])
async def get_recommendation(request: RecommendationRequest):
    """
    Calculates explainable silkworm rearing capacity (in DFLs and larvae count) and highlights limiting constraints.
    """
    return generate_rearing_recommendation(request)

# --- 6. Real Agricultural Data Collection Endpoints ---
@app.post("/api/v1/farmer/collect-sample", response_model=SampleSubmissionResponse, tags=["Agricultural Data Collection"])
async def collect_sample(
    file: UploadFile = File(...),
    farmer_reported_label: str = Form(...),
    district: str = Form(...),
    mulberry_variety: Optional[str] = Form("Unknown"),
    weather_condition: Optional[str] = Form(None),
    image_source: str = Form("Farmer Mobile Camera"),
    consent_given: bool = Form(True)
):
    """
    Collects a farmer leaf photograph with privacy-preserving metadata (District level, stripped EXIF).
    Queues sample for expert plant pathologist review.
    """
    contents = await file.read()
    pil_img, val_result = validate_and_load_image(file, contents)
    return submit_farmer_sample(
        image_bytes=contents,
        farmer_reported_label=farmer_reported_label,
        district=district,
        mulberry_variety=mulberry_variety,
        weather_condition=weather_condition,
        image_source=image_source,
        consent_given=consent_given
    )

@app.get("/api/v1/expert/samples", response_model=list[CollectedSampleRecord], tags=["Expert Pathologist Verification"])
async def get_collected_samples(status_filter: Optional[str] = Query(None, description="'pending_review', 'verified_by_expert', 'rejected'")):
    """
    Returns list of collected farmer samples for review by certified sericulture extension officers.
    """
    return list_samples(status_filter=status_filter)

@app.post("/api/v1/expert/verify-sample", response_model=ExpertVerificationResponse, tags=["Expert Pathologist Verification"])
async def verify_sample(
    request: ExpertVerificationRequest,
    x_expert_token: Optional[str] = Header(None)
):
    """
    Allows a verified plant pathologist to certify the diagnosis, add notes, and approve the sample.
    Protected by expert authorization token in production mode.
    """
    if settings.app_env == "production":
        if not x_expert_token or x_expert_token != settings.expert_secret_key:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or missing X-Expert-Token header. Expert authorization required."
            )
    try:
        return verify_sample_by_expert(
            sample_id=request.sample_id,
            expert_id=request.expert_id,
            verified_label=request.verified_label,
            expert_notes=request.expert_notes,
            status=request.status
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))

# --- 7. Verified Sericulture Knowledge Base Endpoints ---
@app.get("/api/v1/knowledge", response_model=KnowledgeBaseResponse, tags=["Sericulture Knowledge Base"])
async def get_knowledge_topics(
    category: Optional[str] = Query(None, description="Filter by category ('Mulberry Pathology', 'Silkworm Rearing Practices', etc.)"),
    search: Optional[str] = Query(None, description="Free-text search query across scientific descriptions")
):
    """
    Retrieves verified sericulture knowledge topics with citations to Central Silk Board and CSRTI Mysuru bulletins.
    """
    return query_knowledge(category=category, search_term=search)

@app.get("/api/v1/knowledge/{topic_id}", response_model=SericultureKnowledgeItem, tags=["Sericulture Knowledge Base"])
async def get_single_knowledge_topic(topic_id: str):
    """
    Retrieves comprehensive scientific details and management protocols for a single sericulture topic.
    """
    topic = get_topic_by_id(topic_id)
    if not topic:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Knowledge topic '{topic_id}' not found.")
    return topic

# --- 8. Anonymous Farmer History Tracking Endpoints ---
@app.get("/api/v1/farmer/history", response_model=FarmerHistoryResponse, tags=["Farmer History Tracking"])
async def get_farmer_history(
    limit: int = Query(50, ge=1, le=100),
    session_type: Optional[str] = Query(None, description="Filter: 'leaf_diagnosis', 'rearing_recommendation', 'yield_estimate'")
):
    """
    Retrieves recent anonymous session history stored locally. Preserves full farmer privacy.
    """
    return get_history(limit=limit, session_type=session_type)

@app.post("/api/v1/farmer/history", response_model=FarmerSessionRecord, tags=["Farmer History Tracking"])
async def record_farmer_session(
    session_type: str = Form(..., description="'leaf_diagnosis', 'rearing_recommendation', 'yield_estimate'"),
    inputs_summary_json: str = Form(..., description="JSON string of sanitized inputs"),
    outcome_summary_json: str = Form(..., description="JSON string of sanitized outputs"),
    notes: Optional[str] = Form(None)
):
    """
    Persists an anonymous session record for farmer audit and review.
    """
    import json
    try:
        inputs_dict = json.loads(inputs_summary_json)
        outcome_dict = json.loads(outcome_summary_json)
    except Exception:
        inputs_dict = {"raw": inputs_summary_json}
        outcome_dict = {"raw": outcome_summary_json}
        
    return save_session(
        session_type=session_type,
        inputs_summary=inputs_dict,
        outcome_summary=outcome_dict,
        notes=notes
    )

@app.get("/api/v1/farmer/history/compare", response_model=SessionComparisonResponse, tags=["Farmer History Tracking"])
async def compare_farmer_sessions(
    session_1: str = Query(..., description="First session ID to compare"),
    session_2: str = Query(..., description="Second session ID to compare")
):
    """
    Compares two historical farmer sessions, highlighting changes in leaf health, climate, and capacity.
    """
    comparison = compare_sessions(session_1, session_2)
    if not comparison:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Unable to compare sessions. Verify that both '{session_1}' and '{session_2}' exist."
        )
    return comparison

# --- 9. Sericulture AI Assistant Endpoint ---
@app.post("/api/v1/assistant/chat", response_model=AssistantChatResponse, tags=["Sericulture AI Assistant"])
async def chat_with_assistant(request: AssistantChatRequest):
    """
    Interactively answers farmer natural language questions with verified Central Silk Board & CSRTI Mysuru guidance.
    Provides plain-language answers, biological reasoning, actionable steps, and official citations.
    """
    return answer_farmer_question(
        message=request.message,
        language=request.language or "en",
        farm_context=request.farm_context
    )

# --- 10. Integrated Decision Engine Endpoint ---
@app.post("/api/v1/decision-support", response_model=DecisionEngineResponse, tags=["Integrated Decision Engine"])
async def generate_integrated_decision(request: DecisionEngineRequest):
    """
    Synthesizes coupled outputs from Leaf Pathology, Ambient Microclimate, Rearing Capacity, and Yield.
    Produces an actionable, plain-language decision plan with cross-module reasoning and farmer checklist.
    """
    return generate_decision_support(request)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.host, port=settings.port, reload=True)
