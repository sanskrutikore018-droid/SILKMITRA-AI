# PRODUCTION READINESS AUDIT
**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Audit Date:** November 29, 2026  
**Auditor:** Senior Software Architect, Security Engineer & Cloud Deployment Specialist  
**Target Environment:** Public Cloud Production (Containerized / Serverless / Virtual Host)  
**Status:** AUDIT COMPLETED — ARCHITECTURAL UPGRADE & TESTING ROADMAP DEFINED

---

## 1. EXECUTIVE SUMMARY

SILKMITRA AI is an AI-powered agricultural decision support platform engineered to assist Indian sericulture farmers with mulberry leaf health diagnostics, meteorological rearing conditions, silkworm capacity estimation, and cocoon yield forecasting.

This audit evaluates the entire system—frontend, backend, ML pipelines, databases, network protocols, cybersecurity posture, and cloud hosting feasibility—to determine exact production readiness for public internet access by real farmers.

### Overall Assessment:
- **Core Strengths:**
  - Robust modular FastAPI backend with 11 distinct REST endpoints.
  - 100% test pass rate across 35 automated integration tests.
  - Zero hydration errors in Next.js 16 / React 19 frontend; clean SSR and client rendering across 10 static routes.
  - Complete multilingual dictionary coverage across English (EN), Hindi (HI), Kannada (KN), and Marathi (MR).
  - 100% free, keyless meteorological intelligence powered by Open-Meteo.
  - Explicit scientific transparency and strict separation between physical visual metrics, statistical ML models, and agronomic guidelines.
- **Production Vulnerabilities & Blockers Identified:**
  1. **Persistence Bottleneck:** Local flat JSON storage (`sessions.json` and `manifest.json`) is vulnerable to concurrent write collisions, file corruption, and ephemeral container disk resets upon deployment.
  2. **Security & Admin Authorization:** Expert verification endpoints lack authentication headers; anyone can approve or reject farmer sample records.
  3. **CORS & Domain Hardcoding:** Backend CORS regex and frontend API base URL need dynamic cloud domain support for remote mobile farmer browsers.
  4. **Pesticide / Safety Guidance Precision:** Recommendations must strictly avoid prescribing unverified chemical dosages or unvalidated waiting intervals without Central Silk Board extension references.
  5. **Model Transparency:** YOLO detector must remain explicitly designated as a candidate foliar localization tool rather than a certified mulberry diagnostic engine.

---

## 2. SYSTEM ARCHITECTURE AUDIT

```
+-------------------------------------------------------------------------+
|                  FARMER CLIENT (Mobile Web / Desktop)                  |
|          Next.js 16.4.6, React 19.3.1, Responsive CSS, WebP/JPEG       |
|            Languages: English (EN), Hindi (HI), Kannada (KN),           |
|                              Marathi (MR)                               |
+------------------------------------+------------------------------------+
                                     | HTTPS / JSON / Multipart
                                     v
+------------------------------------+------------------------------------+
|                      FASTAPI BACKEND (Python 3.14)                      |
|                  Port 8001 / Production WSGI/ASGI Server               |
|            CORS Middleware, Rate Limiting, Pydantic v2 Schemas          |
+------------------+-----------------+-------------------+----------------+
                   |                 |                   |
                   v                 v                   v
+------------------+---+  +----------+---------+  +------+----------------+
|  COMPUTER VISION     |  | REAL-TIME CLIMATE  |  | SERICULTURE DECISION  |
|  & ML PIPELINES      |  | & SATELLITE API    |  | & AGRONOMIC ENGINE    |
|                      |  |                    |  |                       |
| - Pillow validation  |  | - Open-Meteo API   |  | - CSB/CSRTI Rules     |
| - 48-D SVM Pipeline  |  | - 13 Regional Hubs |  | - Shoot vs Tray Norms |
| - YOLOv8n Detector   |  | - Bioclimatic Eval |  | - Yield Benchmark     |
| - ExG & Quality Index|  | - Microclimate Warn|  | - Multilingual AI Chat|
+----------------------+  +--------------------+  +-----------------------+
                   |                                     |
                   +------------------+------------------+
                                      |
                                      v
+-------------------------------------+-----------------------------------+
|                     DATA PERSISTENCE & STORAGE                          |
|  Current: Local JSON (sessions.json, manifest.json, images/)            |
|  Production Target: Thread-Safe SQLite (WAL) / PostgreSQL & Cloud S3    |
+-------------------------------------------------------------------------+
```

---

## 3. DETAILED SUBSYSTEM AUDIT

### 3.1 Frontend Subsystem (Next.js 16 / React 19)
- **Routes:** 10 routes pre-rendered statically:
  - `/` (Home, Living Mulberry Garden Hero, Integrated Farmer Dashboard, Analysis Workspace, Yield & Climate modules)
  - `/leaf-analysis` (Dedicated Computer Vision studio)
  - `/climate-analysis` (Regional climate & sericulture suitability)
  - `/yield-prediction` (Cocoon yield estimator with benchmark disclosure)
  - `/recommendations` (Explainable DFL capacity & feeding schedule)
  - `/about`, `/how-it-works`, `/_not-found`, `/icon.svg`
- **Hydration & State:** Initial render deterministically outputs English (`en`) matching server HTML. Client preferences from `localStorage` sync strictly post-mount via `useEffect`. Zero console warnings on clean browsers.
- **API Communication (`src/lib/api.js`):**
  - Uses `NEXT_PUBLIC_API_BASE_URL` with multi-candidate fallback probing.
  - AbortController timeout enforcement: 15s for image processing, 8-10s for API endpoints.
  - *Production Action Required:* Ensure cloud frontend builds inject `NEXT_PUBLIC_API_BASE_URL` pointing to the public HTTPS backend API.

### 3.2 Backend Subsystem (FastAPI / Uvicorn)
- **Endpoints:**
  1. `GET /` — Service discovery and health links.
  2. `GET /health` — Live status of all 6 core subservices.
  3. `POST /api/v1/leaf-analysis` — Full image processing & disease detection pipeline.
  4. `GET /api/v1/climate` — Real-time Open-Meteo weather integration.
  5. `POST /api/v1/yield-prediction` — Silk cocoon yield prediction.
  6. `POST /api/v1/recommendations` — CSB rule-based rearing capacity planning.
  7. `POST /api/v1/farmer/collect-sample` — Privacy-preserving sample ingestion (EXIF GPS stripped).
  8. `GET /api/v1/expert/samples` & `POST /api/v1/expert/verify-sample` — Expert pathologist review lifecycle.
  9. `GET /api/v1/knowledge` & `GET /api/v1/knowledge/{id}` — Central Silk Board reference knowledge base.
  10. `GET /api/v1/farmer/history` & `POST /api/v1/farmer/history` — Anonymous farmer session records.
  11. `POST /api/v1/assistant/chat` — 8-step verified sericulture assistant in 4 languages.
  12. `POST /api/v1/decision-support` — Integrated multi-module decision arbitration.

### 3.3 Machine Learning & Computer Vision
- **SVM Disease Classifier (`disease_svm_model.joblib`):**
  - RBF Kernel SVM with StandardScaler.
  - 48 engineered physical features (HSV, LAB, GLCM textures, Hu moments, vegetation indices).
  - Classes: `Healthy`, `Leaf Rust`, `Leaf Spot`.
  - Performance: 97.21% test accuracy, 0.940 5-fold cross-validation F1-score on Nahiduzzaman13 dataset.
  - *Safety Boundary:* Out-of-distribution or low-confidence (<60%) samples are flagged as `Uncertain`, prompting daylight re-photographing and extension officer consultation.
- **YOLO Foliar Detector (`yolo_foliar_disease.pt`):**
  - YOLOv8n trained for 3 epochs on `plant-disease-clean-v1` (17 general foliar disease classes).
  - Role: First-stage region proposal for candidate lesion bounding boxes.
  - *Transparency Requirement:* Must be explicitly labeled as general foliar lesion localization, not a certified mulberry-specific disease model.
- **Yield Model (`yield_model.joblib`):**
  - Random Forest Regressor trained on 80 synthetic calibration records based on Central Silk Board parameters.
  - MAE: ±5.82 kg green cocoons.
  - *Transparency Requirement:* Clearly labeled as an agronomic benchmark approximation; not trained on commercial multi-season farm accounts.

### 3.4 Climate Service & Microclimate Boundaries
- **Provider:** Open-Meteo API (100% keyless, free worldwide telemetry).
- **Fallback Table:** 13 pre-calibrated major sericulture clusters across Karnataka, Maharashtra, Andhra Pradesh, and Tamil Nadu.
- **Bioclimatic Rules:** Central Silk Board thresholds (Optimal: 23–28°C, 70–85% RH).
- **Physical Boundary Notice:** Outdoor meteorological conditions are clearly stated as regional macroclimate. Farmers are warned that silkworm rearing tray microclimates must be regulated independently with ventilation, heating, or wet gunny bags.

### 3.5 Data Persistence & Storage
- **Current State:**
  - `backend/app/data/farmer_history/sessions.json`
  - `backend/app/data/collected_samples/manifest.json`
  - `backend/app/data/collected_samples/images/*.jpg`
- **Audit Findings:** Flat JSON files will corrupt or lose data under concurrent write operations and are wiped out if deployed to ephemeral serverless containers (like Vercel, Render free instances, or AWS Lambda).
- **Production Recommendation:** Implement thread-safe SQLite with Write-Ahead Logging (WAL) for persistent VM/container hosting, or PostgreSQL / Supabase for distributed cloud deployments. Store collected images on S3-compatible cloud storage (or local persistent volume).

---

## 4. CYBERSECURITY AUDIT

| Security Dimension | Current State | Risk Level | Production Remediation |
| :--- | :--- | :--- | :--- |
| **API Keys & Secrets** | Free Open-Meteo (no key required). Dummy key in example env file. | Medium | Remove dummy key from template; enforce strict `.gitignore` and `.env` template placeholders. |
| **CORS Configuration** | Allows localhost, 127.0.0.1, and private LAN IP regex. | Low | Configure production frontend domain explicitly in `CORS_ORIGINS`. |
| **Input Validation** | Pydantic v2 schemas for all JSON payloads. | Low | Already strong; add explicit range bounds on numerical inputs. |
| **File Upload Security** | Size capped at 15 MB; MIME type verified; Pillow header check; EXIF stripped. | Low | Already robust against EXIF leakage and oversized files. |
| **Path Traversal** | Sample IDs use UUID hex; no user-supplied filenames written to disk. | Low | Secure. |
| **Authentication** | Anonymous for farmers (privacy-preserving). Expert endpoints open. | High | Add Bearer Token / API Key check on `/api/v1/expert/*` endpoints. |
| **Error Leakage** | Global exception handlers catch unhandled errors and return sanitized JSON. | Low | Stack traces suppressed in production mode. |
| **Rate Limiting** | Not currently implemented. | Medium | Add slowapi / memory-based rate limiting to prevent image upload abuse. |

---

## 5. PRODUCTION READINESS CHECKLIST

- [x] Backend automated tests pass (35/35 integration tests).
- [x] Frontend Next.js production build succeeds with 0 errors across all 10 routes.
- [x] Clean browser session verified with 0 hydration errors.
- [x] All 4 languages (EN, HI, KN, MR) verified dynamically.
- [ ] Migrate local JSON storage to thread-safe SQLite / PostgreSQL.
- [ ] Add authentication token protection to expert verification routes.
- [ ] Add rate-limiting middleware to image upload and assistant chat.
- [ ] Clean environment templates (remove exposed test keys).
- [ ] Prepare comprehensive cloud deployment guides and architecture specifications.
