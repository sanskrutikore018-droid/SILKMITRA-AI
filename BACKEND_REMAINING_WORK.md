# SILKMITRA AI — Backend Remaining Work & Technical Specification

**Document Version:** 1.0.0  
**Audit Date:** November 24, 2026  
**Auditor:** Senior Backend Systems Architect & API Engineer  
**Framework:** FastAPI 0.115.4, Python 3.12, Uvicorn, Scikit-Learn 1.5.2  
**Current Module Completion:** **70%**

---

## 1. Executive Summary

The SILKMITRA AI backend currently operates as a clean, performant, and asynchronous microservices API built on FastAPI. It successfully hosts 4 operational endpoints:
1. `GET /api/v1/climate` (Live weather via Open-Meteo with geocoding fallback)
2. `POST /api/v1/yield-prediction` (Scikit-Learn Random Forest Regressor)
3. `POST /api/v1/recommendations` (Central Silk Board agronomic formulas)
4. `POST /api/v1/leaf-analysis` (Physical computer vision via Pillow/NumPy ExG & KMeans)
5. `GET /health` (Microservices operational health check)

All 16 unit tests in `backend/tests/` pass with zero failures.

The remaining **30% of backend development** consists of:
1. Building the **YOLOv8 lesion detection endpoint** and **SVM pathogen classification inference pipeline**.
2. Implementing a **persistent relational database layer** (PostgreSQL/SQLite via SQLAlchemy) for farmer profiles, batches, and scan logs.
3. Adding **farmer authentication** (JWT and mobile OTP) and session management.
4. Implementing an **asynchronous worker / scheduler** for weather alerts and batch stage notifications.
5. Production hardening (rate limiting, strict CORS, and structured logging).

---

## 2. Inventory of Implemented vs. Incomplete Backend Endpoints

| Endpoint / Component | Method | Current Status | Implemented Functionality | Incomplete / Missing Functionality |
| :--- | :---: | :---: | :--- | :--- |
| `/health` | `GET` | **100% Done** | Checks status of 4 microservices; returns latency and health. | Database connection pool ping. |
| `/api/v1/climate` | `GET` | **95% Done** | Open-Meteo live integration, coordinate fallback, WMO code interpretation. | Multi-day predictive climate forecasting, humidity hazard alerts. |
| `/api/v1/yield-prediction` | `POST` | **90% Done** | Random Forest model inference, feature engineering, DFL yield bounds. | Climate feature cross-interaction, model versioning registry. |
| `/api/v1/recommendations` | `POST` | **90% Done** | CSB DFL, egg, leaf, and tray space calculations; bottleneck alerts. | Chemical/organic pathogen remedy recommendations with dosage rates. |
| `/api/v1/leaf-analysis` | `POST` | **60% Done** | Pillow/NumPy ExG calculation, green coverage %, RGB/HSV color clustering. | **YOLOv8 object detection**, bounding box generation, **SVM pathogen classification**. |
| `/api/v1/auth/*` | `POST` | **0% Missing** | Not implemented. | Farmer signup, mobile OTP login, JWT token issuance, refresh token rotation. |
| `/api/v1/batches/*` | `CRUD` | **0% Missing** | Not implemented. | Create rearing batch, log daily leaf feed, update instar stage, log cocoon yield. |
| `/api/v1/reports/pdf` | `POST` | **0% Missing** | Not implemented. | PDF advisory generation for Central Silk Board subsidy applications. |

---

## 3. Detailed Technical Specifications for Incomplete Backend Features

### Feature 1: Deep Learning Pathogen Inference Endpoints (P0 — Critical)
* **Target Service:** `backend/app/services/pathogen_service.py` (New Service)  
* **Target Router:** `backend/app/api/v1/endpoints/leaf_analysis.py`
* **Objective:** Expand the leaf analysis endpoint to incorporate deep learning detection and classification.
* **Schema Design:**
```python
class LesionBox(BaseModel):
    box_id: int
    class_name: str          # "cercospora_leaf_spot", "powdery_mildew", "leaf_rust", "tukra"
    confidence: float        # 0.0 to 1.0
    coordinates: List[float] # [ymin, xmin, ymax, xmax] normalized
    area_percentage: float

class LeafAnalysisResponse(BaseModel):
    # Existing Physical Metrics
    exg_index: float
    green_coverage_percentage: float
    dominant_colors: List[str]
    # New Pathogen Detection Metrics
    pathogen_detected: bool
    primary_disease: Optional[str]
    overall_severity_score: float # 0 to 100%
    severity_grade: str          # Healthy, Low, Moderate, Severe
    lesions: List[LesionBox]
    recommended_treatment: Dict[str, Any]
```

### Feature 2: Relational Database & ORM Layer (P1 — High)
* **Target Files:** `backend/app/db/session.py`, `backend/app/models/`, `backend/alembic/`
* **Objective:** Establish persistent storage using SQLAlchemy 2.0 and Alembic migrations.
* **Database Models:**
  1. `Farmer`: ID, mobile phone number, name, state, district, taluk, preferred language.
  2. `RearingBatch`: ID, farmer_id, silkworm_race, dfl_count, brushing_date, current_instar, status (active/completed).
  3. `LeafScanHistory`: ID, batch_id, image_hash, storage_url, exg_score, detected_disease, severity_score, created_at.
  4. `DailyLog`: ID, batch_id, date, feed_kg, temperature_c, humidity_rh, mortality_rate.

### Feature 3: Farmer Authentication & Mobile OTP (P1 — High)
* **Target Files:** `backend/app/api/v1/endpoints/auth.py`, `backend/app/core/security.py`
* **Objective:** Simple, passwordless or PIN-based authentication tailored for Indian farmers.
* **Flow:**
  1. Farmer enters 10-digit Indian mobile number (`+91XXXXXXXXXX`).
  2. Backend generates 6-digit OTP (cached in Redis / memory for 5 minutes).
  3. Farmer verifies OTP; backend issues JWT bearer token (`access_token`, `refresh_token`).
  4. Token secures `/batches` and `/scans/history` routes.

### Feature 4: PDF Advisory Report Generator (P2 — Medium)
* **Target File:** `backend/app/services/pdf_service.py`
* **Objective:** Generate a standardized Central Silk Board advisory report in PDF format containing:
  * Farmer details & farm location.
  * Mulberry leaf diagnostic results with embedded leaf image and annotated bounding boxes.
  * Climate summary and yield forecast certificate.
  * Agronomic treatment instructions in the farmer's selected language.

### Feature 5: Production Security & API Rate Limiting (P1 — Security)
* **Target File:** `backend/app/main.py`
* **Objective:** Prevent Denial of Service (DoS) attacks on heavy image processing and ML inference endpoints.
* **Requirements:**
  * Integrate `slowapi` rate limiter:
    * `/api/v1/leaf-analysis`: Limit to 10 uploads per minute per IP.
    * `/api/v1/climate`: Limit to 30 requests per minute per IP.
  * Restrict CORS origin list to verified production domains in production environment.

---

## 4. Priority, File Paths & Effort Estimates

| Task ID | Feature Description | Target Files | Priority | Est. Hours |
| :---: | :--- | :--- | :---: | :---: |
| **BE-01** | Pathogen Inference Service (YOLO + SVM Integration) | `backend/app/services/pathogen_service.py`<br>`backend/app/api/v1/endpoints/leaf_analysis.py` | **P0** | 16 hrs |
| **BE-02** | Database Layer (SQLAlchemy Models & Alembic) | `backend/app/db/`<br>`backend/app/models/` | **P1** | 14 hrs |
| **BE-03** | Farmer Authentication & Mobile OTP Endpoints | `backend/app/api/v1/endpoints/auth.py`<br>`backend/app/core/security.py` | **P1** | 10 hrs |
| **BE-04** | Batch Management CRUD Endpoints | `backend/app/api/v1/endpoints/batches.py` | **P1** | 12 hrs |
| **BE-05** | Rate Limiting (`slowapi`) & Security Hardening | `backend/app/main.py` | **P1** | 4 hrs |
| **BE-06** | PDF Export Service (ReportLab) | `backend/app/services/pdf_service.py` | **P2** | 8 hrs |
| **TOTAL** | | | | **64 hrs** |

