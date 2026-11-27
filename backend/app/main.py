"""
SILKMITRA AI — FastAPI Backend Application
Your Intelligent Companion for Sericulture
Provides Leaf Analysis, Climate Data, Yield Prediction, and Explainable Rearing Recommendations.
"""
import logging
from typing import Optional
from fastapi import FastAPI, UploadFile, File, Query, HTTPException, status, Request, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.schemas import (
    HealthResponse,
    LeafAnalysisResponse,
    ClimateResponse,
    YieldPredictionRequest,
    YieldPredictionResponse,
    RecommendationRequest,
    RecommendationResponse,
    CollectedSampleRecord,
    SampleSubmissionResponse,
    ExpertVerificationRequest,
    ExpertVerificationResponse,
    KnowledgeBaseResponse,
    SericultureKnowledgeItem,
    FarmerHistoryResponse,
    FarmerSessionRecord
)
from app.services.image_service import validate_and_load_image
from app.services.leaf_analysis import process_leaf_image
from app.services.climate_service import get_climate_data
from app.services.yield_prediction import predict_silk_yield
from app.services.recommendation import generate_rearing_recommendation
from app.services.data_collection_service import submit_farmer_sample, list_samples, verify_sample_by_expert
from app.services.knowledge_service import get_all_topics, get_topic_by_id, query_knowledge
from app.services.farmer_history_service import save_session, get_history, clear_history
from app.ml.model_loader import is_model_available
from app.ml.disease_model_loader import is_disease_model_available
from app.ml.yolo_detector import is_yolo_model_available

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("silkmitra-backend")

# Initialize FastAPI App
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Intelligent AI sericulture companion: Mulberry leaf visual analysis, real climate integration, cocoon yield estimation, and explainable rearing recommendations.",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware - allows localhost, 127.0.0.1, and local LAN devices
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins + ["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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

# --- 1. Health Endpoint ---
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
            "yield_ml_model": "Available (Trained Benchmark Model)" if is_model_available() else "Model file missing",
            "rearing_recommendations": "Operational (CSB Rule-Based Engine)"
        }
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

# --- 4. Yield Prediction Endpoint ---
@app.post("/api/v1/yield-prediction", response_model=YieldPredictionResponse, tags=["Machine Learning"])
async def predict_yield(request: YieldPredictionRequest):
    """
    Generates a silk cocoon yield prediction (kg) using trained regression model and benchmark features.
    """
    return predict_silk_yield(request)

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
async def verify_sample(request: ExpertVerificationRequest):
    """
    Allows a verified plant pathologist to certify the diagnosis, add notes, and approve the sample.
    """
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

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.host, port=settings.port, reload=True)
