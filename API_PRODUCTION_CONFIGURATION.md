# SILKMITRA AI — Production API Configuration & Integration Specification

**System:** SILKMITRA AI (Intelligent Sericulture Decision Support System)  
**API Specification Version:** 1.0.0 (Production Verified)  
**Base URL (Production Cloud):** `https://api.silkmitra.yourdomain.com` (or `/api` via Reverse Proxy)  
**Base URL (Localhost):** `http://127.0.0.1:8001`  
**Interactive OpenAPI Docs:** `/docs` (Swagger UI) | `/redoc` (ReDoc)  

---

## 1. Production Network & Protocol Standards

1. **Protocol:** Strict HTTPS (TLS 1.2 or TLS 1.3 required in production).
2. **Standard Payload Encodings:**
   - JSON endpoints: `Content-Type: application/json; charset=utf-8`
   - File uploads: `Content-Type: multipart/form-data; boundary=...`
3. **CORS Headers:** Pre-flight `OPTIONS` responses return approved origin headers:
   - `Access-Control-Allow-Origin: <Request Origin>`
   - `Access-Control-Allow-Methods: GET, POST, OPTIONS`
   - `Access-Control-Allow-Headers: Content-Type, Authorization, X-Expert-Token`
   - `Access-Control-Allow-Credentials: true`

---

## 2. Production Endpoint Directory & Contract Reference

### 2.1 System Monitoring
#### `GET /health`
- **Purpose:** Cloud liveness and readiness probe for load balancers and container orchestrators.
- **Headers:** None required.
- **Timeout:** 2 seconds.
- **Success Response (`200 OK`):**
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

### 2.2 Meteorological & Climate Intelligence
#### `GET /api/v1/climate`
- **Purpose:** Fetches real-time ambient weather (temperature, relative humidity, wind speed, precipitation) and evaluates silkworm rearing comfort index.
- **Query Parameters:**
  - `latitude` (float, optional): GPS latitude (e.g., `12.7209` for Ramanagara).
  - `longitude` (float, optional): GPS longitude (e.g., `77.2799`).
  - `district` (string, optional): Regional sericulture district fallback (e.g., `"Ramanagara"`).
- **Timeout:** 5 seconds.
- **Upstream Fallback:** If Open-Meteo is unreachable or coordinates are out-of-bounds, falls back automatically to regional CSRTI historical averages with `fallback_used: true`.
- **Success Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "temperature_c": 28.4,
    "relative_humidity_pct": 47.0,
    "apparent_temperature_c": 27.9,
    "wind_speed_kmh": 12.5,
    "precipitation_mm": 0.0,
    "source": "Open-Meteo Live API",
    "district": "Ramanagara",
    "silkworm_comfort_status": "Moderate Heat Stress",
    "temperature_comfort": "Above Optimal (23-28°C)",
    "humidity_comfort": "Deficit (<70-85% RH)"
  }
}
```

---

### 2.3 Leaf Image Computer Vision & Foliar Disease Diagnosis
#### `POST /api/v1/leaf-analysis` (Alias: `POST /api/v1/disease-detection`)
- **Purpose:** Processes a mulberry leaf photograph through a dual-model computer vision pipeline:
  1. 48-D Color & Texture feature extraction (OpenCV, GLCM, Hu moments) -> Scikit-Learn SVM Classifier.
  2. Deep Learning Foliar Lesion Bounding Box Localization -> Ultralytics YOLOv8n.
- **Request Format:** `multipart/form-data`
  - `file`: Binary file stream (`.jpg`, `.jpeg`, `.png`, `.webp`). Maximum size: 10 MB.
- **Client Timeout:** **15 seconds** (CPU feature extraction + YOLO inference takes ~2.2s under load).
- **Success Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "primary_diagnosis": "Leaf Rust (Cerotelium fici)",
    "confidence_score": 0.942,
    "severity_category": "Moderate",
    "estimated_affected_area_pct": 14.8,
    "image_quality": {
      "is_valid": true,
      "sharpness_score": 384.2,
      "brightness_mean": 138.4,
      "quality_warning": null
    },
    "yolo_localization": {
      "detections_count": 3,
      "bounding_boxes": [
        {"x1": 120, "y1": 145, "x2": 210, "y2": 230, "confidence": 0.88, "class_name": "leaf_rust"}
      ]
    },
    "scientific_disclaimer": "AI foliar classification is an advisory tool. Consult a Sericulture Extension Officer before applying fungicidal sprays."
  }
}
```
- **Error Codes:**
  - `400 Bad Request`: Empty file, corrupted image stream, or unsupported MIME type.

---

### 2.4 Machine Learning Cocoon Yield Estimation
#### `POST /api/v1/yield-prediction`
- **Purpose:** Estimates harvest cocoon yield (kg) and cocoon shell percentage using a Random Forest regressor trained on CSB benchmark rearing logs.
- **Request Format:** `application/json`
```json
{
  "dfl_count": 100,
  "silkworm_breed": "Bivoltine (FC1 x FC2)",
  "season": "Post-Monsoon",
  "farming_system": "Irrigated",
  "mulberry_variety": "V1",
  "leaf_yield_per_acre_kg": 5000,
  "temperature_c": 25.5,
  "humidity_pct": 78.0
}
```
- **Timeout:** 3 seconds.
- **Success Response (`200 OK`):**
```json
{
  "predicted_yield_kg": 68.4,
  "expected_yield_range_min_kg": 62.0,
  "expected_yield_range_max_kg": 74.5,
  "cocoon_shell_ratio_pct": 19.8,
  "benchmark_reference": "CSRTI Mysore Irrigated Bivoltine Standards",
  "confidence_level": "Benchmark Model Approximation"
}
```
- **Error Codes:**
  - `422 Unprocessable Entity`: Negative or zero `dfl_count`, invalid breed string.

---

### 2.5 Agronomic Rearing Recommendations & Decision Support
#### `POST /api/v1/recommendations`
- **Purpose:** Calculates required rearing bed floor space ($sq.ft$), mulberry leaf consumption schedule ($kg$), and thermal mitigation strategies based on CSB rearing guidelines.
- **Request Format:** `application/json`
```json
{
  "dfl_count": 100,
  "silkworm_breed": "Bivoltine (FC1 x FC2)",
  "rearing_method": "Shoot Rearing",
  "rearing_space_sqft": 450,
  "leaf_availability_kg": 1100,
  "current_temperature_c": 31.0,
  "current_humidity_pct": 52.0
}
```
- **Timeout:** 3 seconds.
- **Success Response (`200 OK`):**
```json
{
  "status": "success",
  "capacity_assessment": {
    "recommended_dfls": 90,
    "limiting_factor": "Rearing Bed Floor Space Deficit (Requires 500 sq.ft for 100 DFLs in 5th instar)",
    "space_utilization_pct": 111.1
  },
  "microclimate_guidance": {
    "temperature_action": "High thermal stress (>28°C). Hang wet gunny bags on rearing room windows and sprinkle water on roof.",
    "humidity_action": "Moisture deficit (<70%). Place water basins under rearing racks to raise humidity during chawki/late stage."
  },
  "feeding_schedule": {
    "total_leaf_required_kg": 1000,
    "daily_rate_kg_by_instar": [
      {"instar": "1st Instar (Chawki)", "leaf_kg": 20},
      {"instar": "2nd Instar", "leaf_kg": 40},
      {"instar": "3rd Instar", "leaf_kg": 100},
      {"instar": "4th Instar", "leaf_kg": 220},
      {"instar": "5th Instar", "leaf_kg": 620}
    ]
  }
}
```

---

### 2.6 Knowledge Assistant Chatbot
#### `POST /api/v1/assistant/chat`
- **Purpose:** Answers farmer questions regarding silkworm disease symptoms (Grasserie, Flacherie, Pebrine, Muscardine), disinfection protocols, and mulberry agronomy.
- **Request Format:** `application/json`
```json
{
  "message": "How do I prevent grasserie disease in silkworms?",
  "language": "en"
}
```
- **Timeout:** 5 seconds.
- **Success Response (`200 OK`):**
```json
{
  "answer": "Grasserie (Nuclear Polyhedrosis) is caused by BmNPV virus. Caterpillars appear yellowish, swollen, and their body ruptures discharging white infectious hemolymph.\n\nPrevention Steps:\n1. Dust Vijetha / Ankush bed disinfectant at 3-4 g/sq.ft after each moult.\n2. Maintain rearing temperature below 28°C and provide active ventilation.\n3. Remove and burn infected worms immediately into a disinfectant pot containing 2% bleaching powder solution.",
  "confidence": 0.95,
  "topic": "Silkworm Disease - Grasserie",
  "source": "Central Silk Board Rearing Manual",
  "matched_query": "how to control grasserie"
}
```

---

### 2.7 Farmer History & Session Tracking
#### `POST /api/v1/history/save`
- **Purpose:** Stores an anonymous farmer decision snapshot (leaf scan result, weather, rearing calculation) in SQLite `silkmitra.db`.
- **Request Format:** `application/json` (Passes complete `FarmerSessionRecord`).
- **Success Response (`200 OK`):**
```json
{
  "success": true,
  "session_id": "session_20261129_120401",
  "message": "Session saved successfully to persistent database"
}
```

#### `GET /api/v1/history/sessions`
- **Purpose:** Retrieves saved farmer session history records with pagination.
- **Query Parameters:** `limit` (int, default: 20), `offset` (int, default: 0).
- **Success Response (`200 OK`):**
```json
{
  "success": true,
  "total": 49,
  "sessions": [ ... ]
}
```

---

### 2.8 Administrative Sample Curation (Protected)
#### `POST /api/v1/expert/verify-sample`
- **Purpose:** Allows sericulture researchers or extension officers to verify collected foliar samples and correct diagnostic ground truths.
- **Header:** `X-Expert-Token: <SECRET_KEY>` (Required)
- **Request Format:** `application/json`
```json
{
  "sample_id": "samp_84920",
  "verified_label": "Mulberry Leaf Spot (Cercospora moricola)",
  "expert_id": "csb_officer_mysore",
  "clinical_notes": "Concentric rings confirmed on lower leaf surface."
}
```
- **Response Codes:**
  - `200 OK`: `{"success": true, "message": "Sample certified"}`
  - `401 Unauthorized`: Missing or incorrect `X-Expert-Token`.

---

## 3. Client Retry, Timeout & Backoff Policies

| Endpoint Type | Recommended Timeout | Max Retries | Backoff Strategy | Fallback Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Climate (`/climate`)** | 5.0 s | 2 | Exponential (1s, 2s) | District lookup table |
| **Leaf Analysis (`/leaf-analysis`)** | 15.0 s | 1 | None (Heavy CPU task) | User prompt to re-take image |
| **Yield (`/yield-prediction`)** | 4.0 s | 2 | Linear (1s) | CSB theoretical formula |
| **Recommendations (`/recommendations`)** | 4.0 s | 2 | Linear (1s) | CSB standard rule lookup |
| **Knowledge Chat (`/assistant/chat`)** | 5.0 s | 2 | Exponential (1s, 2s) | Offline static rule reply |
| **History Save (`/history/save`)** | 3.0 s | 3 | Exponential (500ms, 1s, 2s) | Local browser localStorage cache |
