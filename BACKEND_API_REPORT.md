# SILKMITRA AI — Backend API Report

**Project:** SILKMITRA AI  
**Author:** Senior Backend Architect & API Lead  
**Date:** November 26, 2026  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Status:** **OPERATIONAL & PRODUCTION VERIFIED**

---

## 1. Architecture Overview

The SILKMITRA AI backend is engineered with **Python 3.14** and **FastAPI**, serving high-performance asynchronous microservice endpoints. It strictly enforces Pydantic v2 data models, standard HTTP status codes, structured error responses, and backward compatibility.

```
+---------------------------------------------------------------------------------------+
|                             FASTAPI APPLICATION ARCHITECTURE                          |
+---------------------------------------------------------------------------------------+
|  Host: 127.0.0.1  |  Port: 8001 (or 8000 fallback)  |  Docs: /docs (OpenAPI 3.1)      |
+---------------------------------------------------------------------------------------+
|  1. GET  /health                      -> Service health & ML model availability       |
|  2. POST /api/v1/leaf-analysis        -> Full CV features, ExG, 48-D SVM diagnosis    |
|  3. POST /api/v1/disease-detection    -> Dedicated alias endpoint for foliar diagnosis|
|  4. GET  /api/v1/climate              -> Live Open-Meteo weather & rearing suitability|
|  5. POST /api/v1/yield-prediction     -> Scikit-Learn Random Forest yield inference   |
|  6. POST /api/v1/recommendations      -> Central Silk Board agronomic decision engine |
+---------------------------------------------------------------------------------------+
```

---

## 2. Endpoint Specifications

### 2.1 Health Check (`GET /health`)
- **Purpose:** Monitor system uptime, application metadata, and ML model availability.
- **Response Schema:** `HealthResponse`
- **Sample Payload:**
  ```json
  {
    "status": "healthy",
    "application": "SILKMITRA AI",
    "tagline": "Your Intelligent Companion for Sericulture",
    "version": "1.0.0",
    "services": {
      "leaf_image_analysis": "Operational (Pillow & NumPy)",
      "disease_svm_classifier": "Available (Trained 48-D SVM Pipeline, 97.2% Accuracy)",
      "climate_service": "Operational (open-meteo)",
      "yield_ml_model": "Available (Trained Benchmark Model)",
      "rearing_recommendations": "Operational (CSB Rule-Based Engine)"
    }
  }
  ```

### 2.2 Leaf Analysis & Foliar Disease Diagnosis (`POST /api/v1/leaf-analysis` & `/api/v1/disease-detection`)
- **Purpose:** Accept top-down leaf images, validate resolution and payload size, extract botanical reflectance indices (ExG, RGB, HSV), compute 48-D feature vector, and return SVM classification with silkworm feeding safety rules.
- **Request Type:** `multipart/form-data` with `file: UploadFile`
- **Supported Formats:** JPEG, PNG, WebP (Max Size: 5.0 MB)
- **Response Model:** `LeafAnalysisResponse`
- **Key Fields:**
  * `validation`: Image resolution, format, aspect ratio, file size.
  * `color_statistics`: Channel means and standard deviations in RGB and HSV.
  * `vegetation_indices`: `green_leaf_coverage_ratio`, `excess_green_index`, `estimated_non_green_ratio`.
  * `dominant_colors`: Top 4 pigment hex values and percentage coverage.
  * `disease_diagnosis`:
    - `predicted_class`: `"Healthy"`, `"Leaf Rust"`, or `"Leaf Spot"`
    - `confidence_score`: Float between 0.0 and 1.0 (e.g. 0.949)
    - `is_healthy`: Boolean
    - `pathogen`: Causal organism (*Cerotelium fici*, *Cercospora moricola*, etc.)
    - `safe_for_silkworms`: Boolean feeding indicator
    - `treatment_action`: Chemical/cultural recommendation and safe withholding period
    - `class_probabilities`: Probability distribution across all 3 classes
    - `model_accuracy`: Benchmark test accuracy (0.9721)
  * `observations`: Scientific morphological bullet points.

### 2.3 Climate Analysis (`GET /api/v1/climate`)
- **Query Parameters:** `location` (string) OR `lat` and `lon` (floats).
- **Service Integration:** Open-Meteo meteorological API with cached district approximations for major sericulture belts (Ramanagara, Kolar, Mandya, Chikkaballapur, Mysore, Salem, Baramati, etc.).
- **Response Schema:** `ClimateResponse`
- **Computed Suitability:** Evaluates temperature ($23-28^\circ\text{C}$ optimal) and relative humidity ($70-85\%$ optimal), flagging cold stress, heat buildup, and desiccation risks.

### 2.4 Cocoon Yield Estimation (`POST /api/v1/yield-prediction`)
- **Input:** Available mulberry leaf biomass (kg), bed space (sq ft), temperature, humidity, silkworm breed.
- **Response Schema:** `YieldPredictionResponse`
- **Estimator:** Random Forest Regressor ($R^2 = 0.9609$).
- **Output:** Estimated fresh cocoon yield in kg, confidence bounds, evaluation metrics, and model limitations.

### 2.5 Agronomic Recommendations (`POST /api/v1/recommendations`)
- **Engine:** Central Silk Board (CSB) formulaic rule engine.
- **Output:**
  * Recommended Disease-Free Layings (`recommended_capacity_dfls`).
  * Estimated larvae population (~45,000 per 100 DFLs).
  * Primary bottleneck identification (`"Mulberry Leaf Availability"`, `"Rearing Bed Space"`, or `"Thermal Climate"`).
  * 100% transparent calculation step breakdown (`why_this_recommendation`).

---

## 3. Error Handling & Validation Standards

The API enforces strict error boundaries:
- **HTTP 413 (Payload Too Large):** Files exceeding 5,242,880 bytes are rejected immediately before byte buffer allocation.
- **HTTP 415 (Unsupported Media Type):** Files not matching JPEG, PNG, or WebP MIME types or file headers return descriptive agronomic error guidance.
- **HTTP 422 (Unprocessable Entity):** Corrupted image byte streams or unparseable JSON parameters return structured validation details.

---

## 4. Automated Test Verification

The backend includes a comprehensive pytest suite in `backend/tests/`:
- `test_health.py`: 1 test (health payload verification).
- `test_climate.py`: 3 tests (optimal, challenging, and query parameters).
- `test_yield_prediction.py`: 3 tests (valid input, inferred space, invalid negative leaf mass).
- `test_recommendations.py`: 4 tests (missing inputs, leaf-limited, space-limited, temperature stress discount).
- `test_image_upload.py`: 6 tests (JPEG upload, PNG upload, unsupported format, corrupt bytes, oversized image, and `/api/v1/disease-detection`).

**Execution Summary:** `17 passed in 10.62 seconds` (100% pass rate).
