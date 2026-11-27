"""
Pydantic Schemas for SILKMITRA AI
Strict typing, transparent validation, and clear documentation.
"""
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field

# --- Health Schemas ---
class HealthResponse(BaseModel):
    status: str = "healthy"
    application: str = "SILKMITRA AI"
    tagline: str = "Your Intelligent Companion for Sericulture"
    version: str = "1.0.0"
    services: Dict[str, str]

# --- Leaf Image Analysis Schemas ---
class ImageValidationResult(BaseModel):
    is_valid: bool
    filename: str
    format: str
    width: int
    height: int
    aspect_ratio: float
    file_size_bytes: int

class ColorStatistics(BaseModel):
    mean_rgb: List[float] = Field(description="[R, G, B] channel means (0-255)")
    std_rgb: List[float] = Field(description="[R, G, B] channel standard deviations")
    mean_hsv: List[float] = Field(description="[Hue (0-360), Saturation (0-100), Value (0-100)]")

class VegetationIndices(BaseModel):
    excess_green_index: float = Field(description="2*G - R - B index normalized (-1 to 1)")
    green_leaf_coverage_ratio: float = Field(description="Estimated % of pixels exhibiting chlorophyll green hue")
    estimated_non_green_ratio: float = Field(description="Estimated % of non-green / chlorotic / background pixels")

class DominantColor(BaseModel):
    hex: str
    rgb: List[int]
    percentage: float

class DiseaseDiagnosis(BaseModel):
    predicted_class: str = Field(description="'Healthy', 'Leaf Rust', 'Leaf Spot', or 'Uncertain / Inconclusive'")
    predicted_condition: Optional[str] = Field(None, description="Detailed diagnostic condition")
    confidence_score: float = Field(description="Prediction probability (0.0 to 1.0) indicating feature similarity, not guaranteed accuracy")
    is_healthy: bool
    is_uncertain: bool = False
    pathogen: str = Field(description="Causal organism or botanical description")
    visible_symptom_information: Optional[str] = Field(None, description="Explainable visual features and reflectance findings")
    advisory_status: str
    treatment_action: str
    safe_for_silkworms: bool
    class_probabilities: Dict[str, float]
    model_name: str = "Support Vector Machine (RBF Kernel, 48-D Features)"
    model_version: str = "v1.1-curated"
    model_architecture: str = "Support Vector Machine (RBF Kernel, 48-D Features)"
    model_accuracy: float = 0.9721
    known_limitations: List[str] = []
    recommended_next_action: Optional[str] = None

class YoloLesionDetection(BaseModel):
    model_available: bool = False
    detected_boxes: List[Dict[str, Any]] = []
    box_count: int = 0
    dominant_lesion: Optional[str] = None
    highest_confidence: Optional[float] = None
    model_architecture: str = "YOLOv8n (3.2M params, Ultralytics)"
    pipeline_stage: str = "Stage 1 Lesion Spatial Localization"
    candidate_regions: List[Dict[str, Any]] = []
    training_dataset_context: str = "Trained on Plant Foliar Lesion Benchmark (17 general classes, 1,896 images). Stage 1 localizes candidate bounding boxes; Stage 2 SVM 48-D determines certified mulberry diagnosis."

class LeafAnalysisResponse(BaseModel):
    success: bool
    validation: ImageValidationResult
    color_statistics: ColorStatistics
    vegetation_indices: VegetationIndices
    dominant_colors: List[DominantColor]
    disease_diagnosis: Optional[DiseaseDiagnosis] = None
    yolo_detection: Optional[YoloLesionDetection] = None
    auxiliary_features: Optional[Dict[str, Any]] = None
    processing_status: str
    analysis_mode: str
    observations: List[str]
    limitations: List[str]

# --- Climate Schemas ---
class ClimateQuery(BaseModel):
    location: Optional[str] = None
    lat: Optional[float] = None
    lon: Optional[float] = None

class RearingSuitability(BaseModel):
    status: str = Field(description="'Optimal', 'Suboptimal', or 'Challenging'")
    temperature_evaluation: str
    humidity_evaluation: str
    advisory_notes: List[str]
    optimal_temperature_range: str = "23°C - 28°C (Ideal ~25°C)"
    optimal_humidity_range: str = "70% - 85% (Chawki 80-85%, Late age 70-75%)"
    microclimate_disclaimer: str = "Regional outdoor ambient conditions. Indoor rearing room microclimate (temperature, airflow, humidity) differs and requires active rearing house management."
    chawki_recommendation: str = "Chawki (1st & 2nd instar): Requires 26-28°C and 80-85% RH. Protect tender chopped leaves with paraffin paper."
    late_age_recommendation: str = "Late Age (4th & 5th instar): Requires 24-26°C and 70-75% RH. Ensure cross-ventilation to remove bed moisture and metabolic heat."
    rapid_drying_risk: bool = Field(False, description="True if ambient humidity is <60%, causing rapid mulberry leaf desiccation")

class ClimateData(BaseModel):
    location_name: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    temperature_c: Optional[float] = None
    relative_humidity_pct: Optional[float] = None
    weather_condition: Optional[str] = None
    wind_speed_kmh: Optional[float] = None
    precipitation_mm: Optional[float] = None
    source: str
    retrieval_time: str
    is_sample_data: bool
    rearing_suitability: RearingSuitability
    microclimate_disclaimer: Optional[str] = "Regional outdoor ambient readings. Silkworm rearing rooms require microclimate regulation."

class ClimateResponse(BaseModel):
    success: bool
    data: Optional[ClimateData] = None
    message: str
    provider_status: str

# --- Yield Prediction Schemas ---
class YieldPredictionRequest(BaseModel):
    mulberry_leaf_quantity_kg: float = Field(..., gt=0, le=10000, description="Fresh mulberry leaf available in kg")
    rearing_space_sqft: Optional[float] = Field(None, gt=0, le=5000, description="Rearing tray/bed floor area in sq ft")
    leaf_freshness_index: Optional[float] = Field(0.85, ge=0.0, le=1.0, description="Freshness / moisture proxy (0.0 to 1.0)")
    temperature_c: Optional[float] = Field(25.0, ge=10.0, le=45.0, description="Rearing room temperature in °C")
    humidity_pct: Optional[float] = Field(75.0, ge=20.0, le=100.0, description="Rearing room relative humidity in %")
    silkworm_breed: Optional[str] = Field("Crossbreed (PM x CSR2)", description="Silkworm hybrid breed")
    rearing_season: Optional[str] = Field("General", description="Agricultural season (e.g., 'Kharif', 'Rabi', 'Summer')")
    dfl_count: Optional[int] = Field(None, description="Actual or planned DFL count")

class YieldPredictionResponse(BaseModel):
    success: bool
    estimated_cocoon_yield_kg: Optional[float]
    yield_range_min_kg: Optional[float]
    yield_range_max_kg: Optional[float]
    units: str = "kg fresh green cocoons"
    model_name: str
    model_status: str
    evaluation_metrics: Optional[Dict[str, Any]] = None
    linear_regression_comparison: Optional[Dict[str, Any]] = None
    features_used: Dict[str, Any]
    disclaimer: str = "Experimental yield estimate – not validated on real farm production records."
    limitations: List[str]

# --- Rearing Recommendation Schemas ---
class RecommendationRequest(BaseModel):
    mulberry_leaf_quantity_kg: Optional[float] = Field(None, gt=0, le=10000, description="Mulberry leaf quantity in kg")
    rearing_space_sqft: Optional[float] = Field(None, gt=0, le=5000, description="Rearing space in sq ft")
    temperature_c: Optional[float] = Field(None, ge=10.0, le=45.0, description="Ambient or rearing temperature in °C")
    humidity_pct: Optional[float] = Field(None, ge=20.0, le=100.0, description="Ambient or rearing humidity %")
    leaf_coverage_ratio: Optional[float] = Field(None, ge=0.0, le=1.0, description="Calculated greenness ratio from image")
    target_breed: Optional[str] = Field("Crossbreed (PM x CSR2)", description="Intended breed: 'Crossbreed (PM x CSR2)' or 'Bivoltine Double Hybrid (CSR2 x CSR4)'")

class RecommendationResponse(BaseModel):
    success: bool
    status: str
    recommended_capacity_dfls: Optional[int] = Field(None, description="Recommended Disease-Free Layings (DFLs)")
    estimated_larvae_count: Optional[int] = Field(None, description="Approximate larvae count (~45,000 per 100 DFLs)")
    breed_used: Optional[str] = "Crossbreed (PM x CSR2)"
    leaf_norm_per_dfl_kg: Optional[float] = 11.5
    space_norm_per_dfl_sqft: Optional[float] = 4.5
    chawki_leaf_kg: Optional[float] = Field(None, description="Chawki stage (1st-2nd instar) feed requirement (~4% of total leaf)")
    late_age_leaf_kg: Optional[float] = Field(None, description="Late age stage (4th-5th instar) feed requirement (~87% of total leaf)")
    suggested_action: str
    primary_bottleneck: str
    inputs_used: Dict[str, Any]
    missing_information: List[str]
    why_this_recommendation: List[str]
    climate_advisory: Optional[str] = None
    limitations: List[str]

# --- Verified Sericulture Knowledge Base Schemas ---
class SericultureKnowledgeItem(BaseModel):
    topic_id: str
    title: str
    category: str
    summary: str
    scientific_rationale: str
    recommended_practice: str
    official_sources: List[str]
    csb_bulletin_reference: Optional[str] = None

class KnowledgeBaseResponse(BaseModel):
    total_topics: int
    topics: List[SericultureKnowledgeItem]

# --- Anonymous Farmer History Schemas ---
class FarmerSessionRecord(BaseModel):
    session_id: str
    timestamp: str
    session_type: str = Field(description="'leaf_diagnosis', 'rearing_recommendation', 'yield_estimate'")
    inputs_summary: Dict[str, Any]
    outcome_summary: Dict[str, Any]
    notes: Optional[str] = None

class FarmerHistoryResponse(BaseModel):
    total_records: int
    sessions: List[FarmerSessionRecord]

# --- Real Agricultural Data Collection & Expert Verification Schemas ---
class CollectedSampleRecord(BaseModel):
    sample_id: str = Field(description="Unique identifier for the collected sample (e.g. SMPL_a1b2c3d4)")
    filename: str = Field(description="Stored filename on server disk")
    farmer_reported_label: str = Field(description="Farmer-reported observation ('Healthy', 'Leaf Rust', 'Cercospora Leaf Spot', 'Powdery Mildew', 'Tukra-associated symptoms', 'Unknown')")
    mulberry_variety: Optional[str] = Field("Unknown", description="Mulberry botanical variety (e.g., 'V1', 'S36', 'Kanva-2', 'G4', 'Unknown')")
    district: str = Field(description="Privacy-preserving location at District / Taluk level (no raw GPS coordinates)")
    collection_date: str = Field(description="Date of collection in YYYY-MM-DD format")
    weather_condition: Optional[str] = Field(None, description="Observed weather during sample plucking")
    image_source: str = Field("Farmer Mobile Camera", description="Capture mode: 'Farmer Mobile Camera', 'Extension Survey', 'Research Plot'")
    consent_given: bool = Field(True, description="Farmer provided consent for non-commercial research use")
    expert_verification_status: str = Field("pending_review", description="'pending_review', 'verified_by_expert', 'disputed', 'rejected'")
    verified_label: Optional[str] = Field(None, description="Clinical disease or symptom label assigned by verified pathologist")
    expert_id: Optional[str] = Field(None, description="Identifier of the reviewing sericulture extension officer or pathologist")
    expert_notes: Optional[str] = Field(None, description="Agronomic findings and advisory rationale from expert")
    verification_date: Optional[str] = Field(None, description="Timestamp of expert review")

class SampleSubmissionResponse(BaseModel):
    success: bool
    sample_id: str
    message: str
    record: CollectedSampleRecord

class ExpertVerificationRequest(BaseModel):
    sample_id: str
    expert_id: str = Field(description="Authorized Sericulture Extension Officer (SEO) or Plant Pathologist ID")
    verified_label: str = Field(description="Confirmed diagnosis ('Healthy', 'Leaf Rust', 'Cercospora Leaf Spot', 'Powdery Mildew', 'Tukra-associated symptoms', 'Non-Mulberry Leaf', 'Unusable Image')")
    expert_notes: str = Field(description="Detailed microscopic or morphological observations")
    status: str = Field("verified_by_expert", description="'verified_by_expert' or 'rejected'")

class ExpertVerificationResponse(BaseModel):
    success: bool
    sample_id: str
    message: str
    updated_record: CollectedSampleRecord

