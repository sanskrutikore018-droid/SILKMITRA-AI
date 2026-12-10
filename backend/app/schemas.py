"""
Pydantic Schemas for SILKMITRA AI
Strict typing, transparent validation, and clear documentation.
"""
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, field_validator

# --- Health Schemas ---
class HealthResponse(BaseModel):
    status: str = "healthy"
    application: str = "SILKMITRA AI"
    tagline: str = "Your Intelligent Companion for Sericulture"
    version: str = "1.0.0"
    services: Dict[str, str]

# --- Leaf Image Analysis Schemas ---
class ImageQualityAssessment(BaseModel):
    blur_score: float = Field(description="Laplacian variance (>60 indicates sharp focus, <60 indicates blur)")
    is_blurry: bool = Field(description="True if image focus is insufficient for reliable visual texture analysis")
    brightness_mean: float = Field(description="Mean pixel luminance across grayscale (0-255)")
    lighting_status: str = Field(description="'Optimal Lighting', 'Under-exposed / Too Dark', or 'Over-exposed / Glare'")
    contrast_score: float = Field(description="Standard deviation of pixel luminance (>25 optimal, <25 low contrast)")
    quality_rating: str = Field(description="'Good', 'Fair', or 'Poor / Degraded'")
    quality_warnings: List[str] = []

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
    quality_warning: Optional[str] = Field(None, description="Warning if blur, underexposure or poor lighting is detected")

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
    image_quality: Optional[ImageQualityAssessment] = None
    multiple_symptoms: Optional[Dict[str, Any]] = None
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

# --- Silkworm Rearing Capacity Prediction Schemas ---
class RearingCapacityRequest(BaseModel):
    mulberry_leaf_quantity_kg: float = Field(..., gt=0, le=100000, description="Available fresh mulberry leaf harvest in kg")
    rearing_space_sqft: float = Field(..., gt=0, le=100000, description="Available rearing shed area in sq ft")
    silkworm_breed: Optional[str] = Field("Crossbreed (PM x CSR2)", description="Silkworm breed context (does not modify the active capacity formula)")
    leaf_freshness_index: Optional[float] = Field(0.88, ge=0.0, le=1.0, description="Optional leaf freshness metadata")
    temperature_c: Optional[float] = Field(None, ge=10.0, le=45.0, description="Optional rearing room temperature in °C")
    humidity_pct: Optional[float] = Field(None, ge=20.0, le=100.0, description="Optional rearing room relative humidity in %")

    @field_validator("silkworm_breed")
    @classmethod
    def validate_supported_breed(cls, v: Optional[str]) -> str:
        val = (v or "Crossbreed (PM x CSR2)").strip()
        if not val:
            return "Crossbreed (PM x CSR2)"
        return val

class RearingCapacityResponse(BaseModel):
    success: bool
    recommended_silkworm_count: int = Field(..., description="Primary whole-number output: floor(min(leaf_limited_capacity, space_limited_capacity))")
    leaf_limited_capacity: int = Field(..., description="Silkworms supported by mulberry leaf harvest: floor((leaf_kg / 1100) * 50000)")
    space_limited_capacity: int = Field(..., description="Silkworms supported by rearing shed area: floor((shed_area_sqft / 400) * 50000)")
    limiting_factor: str = Field(..., description="Limiting constraint ('Mulberry Leaf Harvest', 'Rearing Shed Area', or 'Balanced (Leaf & Shed Area Aligned)')")
    breed_used: str = Field(..., description="Selected breed context (retained for display; does not alter capacity formula)")
    calculation_explanation: List[str] = Field(..., description="Step-by-step calculation breakdown")
    is_scientifically_validated: bool = Field(False, description="False until independently validated on multi-farm field harvest data")
    is_ml_trained: bool = Field(False, description="False because rule-based formula is active (no synthetic ML trained)")
    # Backward-compatible aliases & supplementary fields
    recommended_silkworms: int = Field(..., description="Alias of recommended_silkworm_count")
    equivalent_dfls: Optional[float] = Field(None, description="Optional legacy alias (null in user-defined worm formula)")
    leaf_supported_silkworms: int = Field(..., description="Alias of leaf_limited_capacity")
    space_supported_silkworms: int = Field(..., description="Alias of space_limited_capacity")
    limiting_resource: str = Field(..., description="Alias of limiting_factor")
    limiting_resource_code: str = Field(..., description="'leaf', 'space', or 'balanced'")
    inputs_summary: Dict[str, Any]
    calculation_metadata: Dict[str, Any]
    explanation: List[str]
    climate_advisory: Optional[str] = None
    assumptions_and_limitations: List[str]
    disclaimer: str

# --- Legacy Yield Prediction Schemas (preserved for historical record compatibility) ---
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
    mulberry_leaf_quantity_kg: Optional[float] = Field(None, gt=0, le=100000, description="Mulberry leaf harvest quantity in kg")
    rearing_space_sqft: Optional[float] = Field(None, gt=0, le=100000, description="Rearing shed area in sq ft")
    temperature_c: Optional[float] = Field(None, ge=10.0, le=45.0, description="Ambient or rearing temperature in °C")
    humidity_pct: Optional[float] = Field(None, ge=20.0, le=100.0, description="Ambient or rearing humidity %")
    leaf_coverage_ratio: Optional[float] = Field(None, ge=0.0, le=1.0, description="Calculated greenness ratio from image")
    target_breed: Optional[str] = Field("Crossbreed (PM x CSR2)", description="Intended breed: 'Crossbreed (PM x CSR2)' or 'Bivoltine Double Hybrid (CSR2 x CSR4)'")
    rearing_method: Optional[str] = Field("Shoot Rearing", description="Method: 'Shoot Rearing' or 'Tray Rearing (Leaf Plucking)'")
    rearing_stage: Optional[str] = Field("Complete Cycle", description="'Complete Cycle', 'Chawki Only (1st-2nd Instar)', or 'Late Age Only (3rd-5th Instar)'")

class RecommendationResponse(BaseModel):
    success: bool
    status: str
    recommended_silkworm_count: Optional[int] = Field(None, description="Primary whole-number recommendation: recommended silkworm population")
    leaf_limited_capacity: Optional[int] = Field(None, description="Silkworms supported by mulberry leaf quantity alone")
    space_limited_capacity: Optional[int] = Field(None, description="Silkworms supported by rearing bed floor space alone")
    limiting_factor: Optional[str] = Field(None, description="Limiting resource factor")
    calculation_explanation: List[str] = Field(default_factory=list, description="Step-by-step calculation breakdown")
    is_scientifically_validated: bool = Field(False, description="False until independently validated on multi-farm field harvest data")
    is_ml_trained: bool = Field(False, description="False because rule-based formula is active (no synthetic ML trained)")
    recommended_capacity_dfls: Optional[int] = Field(None, description="Deprecated legacy DFL field (null under worm formula)")
    estimated_larvae_count: Optional[int] = Field(None, description="Alias of recommended_silkworm_count")
    breed_used: Optional[str] = "Crossbreed (PM x CSR2)"
    rearing_method_used: Optional[str] = "User-Defined Capacity Rule"
    rearing_stage_used: Optional[str] = "Complete Cycle"
    leaf_norm_per_dfl_kg: Optional[float] = None
    space_norm_per_dfl_sqft: Optional[float] = None
    chawki_leaf_kg: Optional[float] = Field(None, description="Chawki stage (1st-2nd instar) feed requirement (~4% of total leaf)")
    late_age_leaf_kg: Optional[float] = Field(None, description="Late age stage (4th-5th instar) feed requirement (~87% of total leaf)")
    stage_feed_breakdown: Optional[Dict[str, float]] = None
    stage_space_breakdown: Optional[Dict[str, float]] = None
    feeding_frequency: Optional[str] = None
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

# --- Sericulture AI Assistant Schemas ---
class AssistantChatRequest(BaseModel):
    message: str = Field(..., description="Farmer natural language inquiry")
    language: Optional[str] = Field("en", description="'en', 'hi', 'kn', or 'mr'")
    farm_context: Optional[Dict[str, Any]] = Field(None, description="Optional active state: leaf condition, climate, DFL count")

class AssistantChatResponse(BaseModel):
    success: bool
    answer: str = Field(description="Clear, simple answer tailored for farmers")
    topic: str = Field(description="Recognized sericulture topic or pathology")
    category: str = Field(description="Topic category (Pathology, Microclimate, Rearing, Pest/Vector, Hygiene)")
    why_explanation: str = Field(description="Underlying biological or agronomic reason")
    practical_steps: List[str] = Field(description="Actionable to-do steps for the farmer")
    official_sources: List[str] = Field(description="Authoritative Central Silk Board / CSRTI citations")
    csb_reference: Optional[str] = None
    requires_expert_consultation: bool = False
    expert_trigger_reason: Optional[str] = None
    disclaimer: str = "Guidance based on verified Central Silk Board bulletins. For chemical or bio-spray interventions, always verify safe feeding waiting periods with your local Sericulture Extension Officer."

# --- Integrated Sericulture Decision Engine Schemas ---
class DecisionEngineRequest(BaseModel):
    leaf_analysis: Optional[Dict[str, Any]] = None
    climate_data: Optional[Dict[str, Any]] = None
    rearing_capacity: Optional[Dict[str, Any]] = None
    yield_prediction: Optional[Dict[str, Any]] = None
    farm_params: Optional[Dict[str, Any]] = None

class CrossModuleInsight(BaseModel):
    source_modules: str = Field(description="Modules connected (e.g. 'Leaf Analysis -> Rearing Capacity')")
    impact: str = Field(description="Agronomic impact on farm operations")
    reasoning: str = Field(description="Biological / mathematical rationale")

class DecisionEngineResponse(BaseModel):
    success: bool
    overall_status: str = Field(description="'Optimal', 'Caution', or 'Action Required'")
    status_color: str = Field(description="HEX code (#8BC34A, #F5A623, #E74C3C)")
    executive_summary: str = Field(description="Concise, plain-language synthesis for the farmer")
    immediate_actions: List[str] = Field(description="Top priority actions to perform today")
    cross_module_insights: List[CrossModuleInsight] = Field(description="Coupled insights connecting leaf, weather, and rearing")
    farmer_checklist: List[str] = Field(description="Step-by-step to-do checklist for this rearing stage")
    expert_escalation_needed: bool = False
    expert_escalation_guidance: Optional[str] = None
    explainable_reasoning: List[str] = []
    limitations: List[str] = []

class SessionComparisonResponse(BaseModel):
    success: bool
    session_1: FarmerSessionRecord
    session_2: FarmerSessionRecord
    differences: Dict[str, Any]
    summary_trajectory: str
    provenance_labels: Dict[str, str] = {
        "inputs": "Farmer Manual Input",
        "climate": "External Meteorological Retrieval (Open-Meteo)",
        "leaf_diagnosis": "AI Model Inference (48-D SVM)",
        "yield_prediction": "AI Regressor (Random Forest Benchmark)"
    }


