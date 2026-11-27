# SILKMITRA AI — RESTful API Specification & Developer Guide

**API Version:** `v1.0.0`  
**Base URL:** `http://127.0.0.1:8001` (or `http://localhost:8001`)  
**Interactive Swagger UI:** `http://127.0.0.1:8001/docs`  
**ReDoc Reference:** `http://127.0.0.1:8001/redoc`  
**Content-Type:** `application/json` (or `multipart/form-data` for file uploads)  

---

## 1. Overview & Architecture

The SILKMITRA AI backend is engineered with **FastAPI** (Python 3.14/3.11+), leveraging Pydantic v2 schemas for strict data validation, async I/O via `httpx`, and scientific machine learning pipelines using `scikit-learn`, `OpenCV`, and `Pillow`.

All responses return standard HTTP status codes (`200 OK`, `400 Bad Request`, `404 Not Found`, `422 Unprocessable Entity`, `500 Internal Server Error`). Internal stack traces are never leaked to clients.

```mermaid
graph LR
    Client["Client (Next.js / Mobile APK)"] --> Gateway["FastAPI Server (:8001)"]
    Gateway --> ML["48-D SVM & YOLOv8n Pipeline"]
    Gateway --> Weather["Open-Meteo Meteorological Service"]
    Gateway --> CSB["CSB Agronomic Rule Engine"]
    Gateway --> RF["Yield Random Forest Regressor"]
    Gateway --> DataColl["Field Data Collection & Review"]
    Gateway --> KB["Verified Knowledge Base"]
```

---

## 2. Endpoint Index

| Method | Endpoint | Description | Tag |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | System health and operational availability of all ML models | System |
| `POST` | `/api/v1/leaf-analysis` | Complete computer vision analysis & 48-D SVM disease diagnosis | Leaf Analysis |
| `POST` | `/api/v1/disease-detection` | Alias for `/api/v1/leaf-analysis` | Disease Detection |
| `GET` | `/api/v1/climate` | Real-time meteorological observations & microclimate suitability | Climate |
| `POST` | `/api/v1/yield-prediction` | Silk cocoon harvest estimation using benchmark regression model | Machine Learning |
| `POST` | `/api/v1/recommendations` | Explainable silkworm capacity (DFLs) & bottleneck diagnosis | Recommendations |
| `POST` | `/api/v1/farmer/collect-sample` | Submit field leaf photograph with privacy-preserving metadata | Data Collection |
| `GET` | `/api/v1/expert/samples` | List collected farmer samples for pathologist review | Expert Verification |
| `POST` | `/api/v1/expert/verify-sample` | Certify clinical diagnosis and add expert advisory notes | Expert Verification |
| `GET` | `/api/v1/knowledge` | Query verified CSB/CSRTI sericulture bulletins | Knowledge Base |
| `GET` | `/api/v1/knowledge/{topic_id}` | Retrieve comprehensive scientific dossier on a single topic | Knowledge Base |
| `GET` | `/api/v1/farmer/history` | Retrieve anonymous session history records | Farmer History |
| `POST` | `/api/v1/farmer/history` | Store an anonymous session record locally | Farmer History |

---

## 3. Detailed Endpoint Specifications

### 3.1 System Health
- **Endpoint:** `GET /health`
- **Response Format:**
```json
{
  "status": "healthy",
  "application": "SILKMITRA AI",
  "tagline": "Your Intelligent Companion for Sericulture",
  "version": "1.0.0",
  "services": {
    "leaf_image_analysis": "Operational (Pillow & NumPy)",
    "foliar_yolo_detector": "Available (Trained YOLOv8n Object Detector)",
    "disease_svm_classifier": "Available (Trained 48-D SVM Pipeline, 97.2% Accuracy)",
    "climate_service": "Operational (Open-Meteo)",
    "yield_ml_model": "Available (Trained Benchmark Model)",
    "rearing_recommendations": "Operational (CSB Rule-Based Engine)"
  }
}
```

---

### 3.2 Mulberry Leaf Image Analysis & Disease Diagnosis
- **Endpoint:** `POST /api/v1/leaf-analysis` (or `POST /api/v1/disease-detection`)
- **Content-Type:** `multipart/form-data`
- **Parameters:**
  - `file`: Binary image file (`image/jpeg`, `image/png`, `image/webp`). Max size: 15 MB.
- **Example cURL:**
```bash
curl -X POST "http://127.0.0.1:8001/api/v1/leaf-analysis" \
  -H "accept: application/json" \
  -F "file=@sample_mulberry_leaf.jpg;type=image/jpeg"
```
- **Response Schema:**
```json
{
  "success": true,
  "validation": {
    "is_valid": true,
    "filename": "sample_mulberry_leaf.jpg",
    "format": "JPEG",
    "width": 1024,
    "height": 768,
    "aspect_ratio": 1.33,
    "file_size_bytes": 245100
  },
  "vegetation_indices": {
    "excess_green_index": 0.38,
    "green_leaf_coverage_ratio": 84.5,
    "estimated_non_green_ratio": 15.5
  },
  "disease_diagnosis": {
    "predicted_class": "Healthy",
    "predicted_condition": "Healthy Mulberry Foliage",
    "confidence_score": 0.9412,
    "is_healthy": true,
    "is_uncertain": false,
    "pathogen": "None (Certified Control - Morus alba / Morus indica)",
    "visible_symptom_information": "Strong chlorophyll reflectance detected (Green ratio: 84.5%, Excess Green Index: 0.38). Low texture dissimilarity.",
    "advisory_status": "Healthy Mulberry Foliage",
    "treatment_action": "No chemical or biological treatment required. Follow standard harvest and feeding schedule.",
    "safe_for_silkworms": true,
    "class_probabilities": {
      "Healthy": 0.9412,
      "Leaf Rust": 0.0381,
      "Leaf Spot": 0.0207
    },
    "model_name": "Support Vector Machine (RBF Kernel, 48-D Features)",
    "model_version": "v1.1-curated",
    "model_accuracy": 0.9721,
    "known_limitations": [
      "Trained on Kaggle Mulberry Leaf Dataset (nahiduzzaman13) and field specimens across 3 validated classes.",
      "Powdery Mildew (Phyllactinia corylea) is absent from verified training set.",
      "Tukra is caused by salivary phytotoxins of the pink mealybug (Maconellicoccus hirsutus), an insect pest.",
      "A 60% probability threshold is strictly enforced."
    ],
    "recommended_next_action": "Safe to feed to silkworms after routine surface cleaning and drying."
  },
  "yolo_detection": {
    "model_available": true,
    "detected_boxes": [],
    "box_count": 0,
    "pipeline_stage": "Stage 1 Lesion Spatial Localization"
  }
}
```

---

### 3.3 Sericulture Microclimate
- **Endpoint:** `GET /api/v1/climate`
- **Query Parameters:**
  - `location`: District or cluster name (e.g. `ramanagara`, `mandya`, `mysuru`, `baramati`).
  - `lat`: Optional latitude float.
  - `lon`: Optional longitude float.
- **Example cURL:**
```bash
curl -X GET "http://127.0.0.1:8001/api/v1/climate?location=ramanagara"
```
- **Response Highlights:**
```json
{
  "success": true,
  "data": {
    "location_name": "Ramanagara (Silk City, Karnataka)",
    "temperature_c": 26.2,
    "relative_humidity_pct": 74.0,
    "weather_condition": "Partly cloudy",
    "wind_speed_kmh": 12.4,
    "source": "Open-Meteo Meteorological Service",
    "rearing_suitability": {
      "status": "Optimal",
      "temperature_evaluation": "26.2°C is within the optimal rearing range (23°C - 28°C).",
      "humidity_evaluation": "74% RH is ideal for silkworm rearing.",
      "rapid_drying_risk": false,
      "chawki_recommendation": "Chawki (1st & 2nd instar): Requires 26-28°C and 80-85% RH.",
      "late_age_recommendation": "Late Age (4th & 5th instar): Requires 24-26°C and 70-75% RH."
    },
    "microclimate_disclaimer": "Regional outdoor ambient readings. Silkworm rearing rooms require microclimate regulation."
  }
}
```

---

### 3.4 Cocoon Yield Estimation
- **Endpoint:** `POST /api/v1/yield-prediction`
- **Request Body:**
```json
{
  "mulberry_leaf_quantity_kg": 1150.0,
  "rearing_space_sqft": 450.0,
  "leaf_freshness_index": 0.85,
  "temperature_c": 25.0,
  "humidity_pct": 75.0,
  "silkworm_breed": "Crossbreed (PM x CSR2)",
  "rearing_season": "Kharif",
  "dfl_count": 100
}
```
- **Response Highlights:**
```json
{
  "success": true,
  "estimated_cocoon_yield_kg": 72.4,
  "yield_range_min_kg": 63.7,
  "yield_range_max_kg": 81.1,
  "units": "kg fresh green cocoons",
  "model_name": "Random Forest Regressor (Benchmark Trained)",
  "evaluation_metrics": {
    "held_out_mae_kg": 5.82,
    "held_out_rmse_kg": 6.63,
    "held_out_r2": 0.9609
  },
  "linear_regression_comparison": {
    "model_name": "Linear Regression Baseline",
    "held_out_mae_kg": 2.62,
    "held_out_r2": 0.9885
  },
  "disclaimer": "Experimental yield estimate – not validated on real farm production records."
}
```

---

### 3.5 Explainable Silkworm Capacity Recommendation
- **Endpoint:** `POST /api/v1/recommendations`
- **Request Body:**
```json
{
  "mulberry_leaf_quantity_kg": 1150.0,
  "rearing_space_sqft": 450.0,
  "temperature_c": 25.5,
  "humidity_pct": 72.0,
  "target_breed": "Crossbreed (PM x CSR2)"
}
```
- **Response Highlights:**
```json
{
  "success": true,
  "status": "Personalized Guidance Generated (Central Silk Board Benchmarks)",
  "recommended_capacity_dfls": 100,
  "estimated_larvae_count": 45000,
  "breed_used": "Crossbreed (PM x CSR2)",
  "leaf_norm_per_dfl_kg": 11.5,
  "space_norm_per_dfl_sqft": 4.5,
  "chawki_leaf_kg": 46.0,
  "late_age_leaf_kg": 1000.5,
  "suggested_action": "Procure 100 DFLs of Crossbreed (PM x CSR2). Your 450 sq ft tray space provides comfortable spacing margin.",
  "primary_bottleneck": "Mulberry Leaf Availability",
  "why_this_recommendation": [
    "1. Available Leaf Biomass: 1150.0 kg fresh mulberry foliage available. At CSB standard norm of 11.5 kg leaf/DFL, foliage supports up to 100 DFLs.",
    "2. Rearing Bed Space: 450.0 sq ft available. Accommodates up to 100 DFLs.",
    "3. Bottleneck Analysis: Leaf quantity is the limiting factor.",
    "4. Climate Assessment: Temperature 25.5°C is within optimal rearing bounds (23-28°C).",
    "5. Feed Schedule Breakdown: Total 1150.0 kg leaf needed -> Chawki: 46.0 kg (4%), 3rd instar: 103.5 kg (9%), Late Age: 1000.5 kg (87%).",
    "6. Larvae & Space Summary: 100 DFLs yield ~45,000 larvae.",
    "7. Agronomic Assumptions: Assumes healthy foliage, 4 feeds daily, and 85-90% hatching rate."
  ]
}
```

---

### 3.6 Real Agricultural Data Collection & Expert Verification
- **Farmer Collection:** `POST /api/v1/farmer/collect-sample` (`multipart/form-data`)
  - `file`: Image file
  - `farmer_reported_label`: Farmer's observation ('Healthy', 'Leaf Rust', 'Unknown')
  - `district`: District/Taluk string (privacy-preserving)
  - `mulberry_variety`: e.g. "V1", "G4", "S36", "Unknown"
- **Expert Sample Review:** `GET /api/v1/expert/samples?status_filter=pending_review`
- **Expert Verification:** `POST /api/v1/expert/verify-sample`
  - Body: `{ "sample_id": "SMPL_1234", "expert_id": "SEO_MYS_04", "verified_label": "Leaf Rust", "expert_notes": "Abaxial yellow pustules confirmed under hand lens.", "status": "verified_by_expert" }`

---

### 3.7 Verified Sericulture Knowledge Base
- **List & Search:** `GET /api/v1/knowledge?category=Mulberry Pathology&search=rust`
- **Single Topic:** `GET /api/v1/knowledge/pathology_leaf_rust`

---

### 3.8 Anonymous Farmer History Tracking
- **Retrieve History:** `GET /api/v1/farmer/history?limit=20`
- **Record Session:** `POST /api/v1/farmer/history`
