# SILKMITRA AI — Backend Architecture Audit Report

**Date of Audit:** November 29, 2026  
**Audited Location:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\backend`  
**Application:** SILKMITRA AI (v1.0.0) — Your Intelligent Companion for Sericulture  
**Framework:** Python 3.14.6, FastAPI, Uvicorn, SQLite (WAL mode)  
**Auditor:** Senior Full-Stack Software Architect & AI/ML Systems Specialist  

---

## 1. Executive Summary

This Backend Architecture Audit evaluates the production readiness, scientific rigor, API security, and machine learning integrity of the SILKMITRA AI FastAPI backend. The application delivers intelligent decision support for sericulture farmers, encompassing:
1. High-resolution mulberry leaf visual diagnostics (Stage 1 YOLOv8 spatial localization + Stage 2 48-D SVM fine-grained classification).
2. Real-time meteorological intelligence and rearing suitability analysis (Open-Meteo live API + 15-min in-memory TTL caching + 13-district agro-climatic fallback normals).
3. Silk cocoon yield estimation (Random Forest Regressor benchmarked against Linear Regression with explicit synthetic data disclosures).
4. Explainable sericulture rearing recommendation engine (Central Silk Board / CSRTI Mysuru agronomic package of practices, distinguishing shoot rearing from tray plucking).
5. Quad-lingual sericulture AI assistant (English, Hindi, Kannada, Marathi with 8-step structured explanations and CSB citations).
6. Anonymous farmer session history and real agricultural sample collection with pathologist review workflows.

---

## 2. API Architecture & Endpoint Inventory

The backend exposes 16 versioned, typed endpoints under FastAPI:

| Endpoint Path | HTTP Method | Service / Handler | Description | Authentication / Rate Limit |
| :--- | :---: | :--- | :--- | :--- |
| `/` | `GET` | Root Welcome | Welcome banner, version, documentation links | Public |
| `/health` | `GET` | System Health | Real-time health status of 6 internal services | Public |
| `/api/v1/leaf-analysis` | `POST` | `leaf_analysis.py` | Full visual analysis, 48-D features, YOLO ROI & SVM | 15 MB limit, MIME validation |
| `/api/v1/disease-detection`| `POST` | `leaf_analysis.py` | Dedicated disease detection alias endpoint | 15 MB limit, MIME validation |
| `/api/v1/climate` | `GET` | `climate_service.py` | Weather observations, suitability & fallback normals | In-memory 15-min TTL cache |
| `/api/v1/yield-prediction` | `POST` | `yield_prediction.py`| Cocoon yield estimation with baseline comparison | Pydantic strict validation |
| `/api/v1/recommendations` | `POST` | `recommendation.py` | Capacity & feeding schedule calculation | Pydantic strict validation |
| `/api/v1/decision-support`| `POST` | `decision_engine.py`| Multi-module cross-validation and risk arbitration | Pydantic strict validation |
| `/api/v1/assistant/chat` | `POST` | `assistant_service.py`| Quad-lingual conversational assistant (EN, HI, KN, MR) | 8-step structured guidance |
| `/api/v1/knowledge/topics`| `GET` | `knowledge_service.py`| Full directory of certified sericulture topics | Public |
| `/api/v1/knowledge/topic/{id}` | `GET` | `knowledge_service.py`| Single topic retrieval with CSB citations | 404 handled |
| `/api/v1/knowledge/search`| `GET` | `knowledge_service.py`| Full-text keyword and category search | Public |
| `/api/v1/farmer-history` | `GET` | `farmer_history_service.py`| Anonymous farmer session retrieval | SQLite WAL persistent |
| `/api/v1/farmer-history` | `POST` | `farmer_history_service.py`| Append farmer session record | SQLite WAL persistent |
| `/api/v1/farmer-history` | `DELETE`| `farmer_history_service.py`| Purge anonymous history records | Admin / Local user |
| `/api/v1/farmer-history/compare`| `GET` | `farmer_history_service.py`| Comparative session delta analytics | Public |
| `/api/v1/data-collection/samples`| `GET` | `data_collection_service.py`| List collected field leaf samples with filters | Filterable by status |
| `/api/v1/data-collection/submit` | `POST` | `data_collection_service.py`| Farmer field sample upload with consent | 15 MB limit, disk storage |
| `/api/v1/data-collection/verify` | `POST` | `data_collection_service.py`| Expert pathologist verification and labeling | Header: `X-Expert-Key` |

---

## 3. Machine Learning Models & Artifact Audit

| Model Pipeline | File Path | File Size | Format | Architecture / Parameters | Status |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Disease Classifier** | `backend/app/ml/disease_svm_model.joblib` | 167.6 KB | Scikit-learn Pipeline | SVM (RBF Kernel, C=1.0, 48 features) | **Verified Operational** (97.21% test accuracy) |
| **Disease Metadata** | `backend/app/ml/disease_svm_meta.json` | 4.35 KB | JSON | 3 classes: Healthy, Leaf Rust, Leaf Spot | **Verified Operational** |
| **YOLO Lesion Detector** | `backend/app/ml/yolo_foliar_disease.pt` | 6.46 MB | PyTorch / Ultralytics | YOLOv8n (3.2M params, 320x320 imgsz) | **Verified Operational** (Spatial ROI Localization) |
| **YOLO Metadata** | `backend/app/ml/yolo_foliar_disease_meta.json` | 1.41 KB | JSON | 17 foliar classes, experimental notice | **Verified Operational** |
| **Yield Predictor** | `backend/app/ml/yield_model.joblib` | 514.5 KB | Joblib | Random Forest Regressor (100 estimators) | **Verified Operational** (MAE 5.82 kg) |
| **Yield Metadata** | `backend/app/ml/yield_model_meta.json` | 1.86 KB | JSON | Calibration benchmarks & Linear Regression baseline | **Verified Operational** |

---

## 4. Database Architecture & Concurrency

- **Engine:** SQLite 3 with Write-Ahead Logging (`PRAGMA journal_mode = WAL;`) and synchronous normal mode (`PRAGMA synchronous = NORMAL;`).
- **Database File:** `backend/app/data/silkmitra.db` (61.4 KB).
- **Concurrency & Thread Safety:** Enabled via `check_same_thread=False` and connection scoped per request or helper method.
- **Migration Pipeline:** Automatically migrates historical sessions from `farmer_history/sessions.json` and collected field images from `collected_samples/manifest.json` on startup.

---

## 5. Security, Input Validation & Error Handling

1. **CORS Security:** Configured in `app/main.py` using explicit origin list and regex supporting localhost, local development IPs, and verified cloud deployment domains (`*.vercel.app`, `*.onrender.com`, `*.railway.app`).
2. **File Upload Security:**
   - Maximum upload size strictly capped at 15 MB.
   - Stream header verification via `Image.open().verify()` blocks polyglot attacks and header spoofing.
   - MIME and format restriction to `JPEG`, `PNG`, and `WebP`.
   - Automatic conversion to standard RGB eliminates alpha channel and CMYK color space anomalies.
3. **Exception Sanitization:**
   - Global HTTP and server exception handlers prevent unhandled stack traces and system path disclosure.
   - Pathologist verification endpoint (`/api/v1/data-collection/verify`) protected by `X-Expert-Key` header authentication.

---

## 6. Pre-Audit Findings & Required Hardening

Prior to Phase 2 hardening, three architectural deficiencies were uncovered:
1. **Climate Service Resilience Gap:** Open-Meteo failure returned `success=False, data=None` with no caching or offline fallback, rendering the climate card inoperative when disconnected.
2. **Manifest JSON Syntax Anomaly:** `manifest.json` contained two concatenated arrays (`][` at line 450), triggering a JSON parser notice during SQLite migration.
3. **Pillow Future Deprecation:** `data_collection_service.py` utilized deprecated `img.getdata()`, scheduled for removal in Pillow 14.

All three issues have been addressed and verified in Phase 2.
