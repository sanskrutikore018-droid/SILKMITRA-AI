# SILKMITRA AI — System Architecture

## 1. High-Level Multi-Tier Design

SILKMITRA AI follows a decoupled client-server architecture built with **Next.js 16 (App Router, React 19)** for the farmer interface and **Python FastAPI** for computer vision inference, climatic telemetry, agronomic rules, and SQLite/JSON persistence.

```
+-------------------------------------------------------------------------+
|                    Next.js 16 Frontend (Port 3000)                      |
|  App Router Pages: /, /leaf-analysis, /climate-analysis,                |
|  /yield-prediction, /recommendations, /how-it-works, /about             |
|  Localization: English | Hindi (हिन्दी) | Kannada (ಕನ್ನಡ) | Marathi (मराठी) |
+------------------------------------+------------------------------------+
                                     | REST JSON / Multipart FormData
                                     v
+-------------------------------------------------------------------------+
|                   FastAPI Backend (Port 8001)                           |
|  Middleware: Scoped Sliding-Window Rate Limiter + Security Headers +    |
|              Hardened CORS Allowlist                                    |
+--------+---------------------+---------------------+--------------------+
         |                     |                     |
         v                     v                     v
+-----------------+  +--------------------+  +---------------------------+
| Stage 1 & 2 CV  |  | Rearing Capacity   |  | Decision Support &        |
| leaf_analysis   |  | rearing_capacity   |  | Agronomic Assistant       |
| - Pillow / OCV  |  | - User-defined     |  | - decision_engine.py      |
| - ExG & KMeans  |  |   capacity formula |  | - assistant_service.py    |
| - YOLOv8n ROI   |  | - CSB norms check  |  | - knowledge_service.py    |
| - 48-D SVM      |  | - climate_service  |  | - Open-Meteo (15m cache)  |
+--------+--------+  +---------+----------+  +-------------+-------------+
         |                     |                           |
         +---------------------+---------------------------+
                               |
                               v
+-------------------------------------------------------------------------+
|                  Persistence & Dataset Manifests                        |
|  SQLite (silkmitra.db) | Collected Samples Manifest | Knowledge JSON    |
+-------------------------------------------------------------------------+
```

## 2. Frontend Architecture (`src/`)

- **App Router Pages (`src/app/`):**
  - `/` (`page.js`): Integrated farm workflow combining dashboard, capacity calculation, climate telemetry, leaf inspection, and farmer history comparison.
  - `/leaf-analysis`, `/climate-analysis`, `/yield-prediction`, `/recommendations`, `/how-it-works`, `/about`: Dedicated domain workflows sharing consistent capacity, language, and API wrappers.
- **Multilingual Subsystem:** `src/context/LanguageContext.js`, `src/lib/translations.js`, and `src/lib/localizeBackend.js` translate all UI strings, error notifications, calculation explanations, and backend pathology advisories dynamically across **English (`en`)**, **Hindi (`hi`)**, **Kannada (`kn`)**, and **Marathi (`mr`)**.
- **Centralized API Client (`src/lib/api.js`):** Handles `multipart/form-data` image uploads, structured JSON payloads, HTTP `429 Retry-After` handling, and request deduplication safeguards.

## 3. Backend Architecture (`backend/app/`)

- **Middleware (`main.py`):**
  - **Scoped Rate Limiter:** Isolated per-IP 60-second sliding windows (`rearing_capacity`, `recommendations`, `assistant`, `leaf_analysis`, `climate`, `dashboard_sync`, `default`) return standard `X-RateLimit-*` and `Retry-After` headers without allowing background dashboard syncs to starve interactive predictions.
  - **Security Headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection`, `Referrer-Policy`, and conditional HSTS in production.
- **Startup Model Warm-up:** Preloads `yolo_foliar_disease.pt` and `disease_svm_model.joblib` on startup to avoid first-request cold-start latency.
- **Privacy-Preserving Farmer Intake:** Image submissions strip EXIF GPS tags during server-side re-encoding (`PIL`) and store district-level metadata in `collected_samples/`.

## 4. API Endpoint Map

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/`, `/health`, `/ready` | Service status, ML readiness, SQLite probe |
| `POST` | `/api/v1/leaf-analysis`, `/api/v1/disease-detection` | Leaf quality audit, HSV/ExG, YOLOv8n Stage-1 ROI, 48-D SVM Stage-2 classification |
| `GET` | `/api/v1/climate` | Live Open-Meteo weather + CSB thermal/humidity suitability + hub fallback |
| `POST` | `/api/v1/rearing-capacity`, `/api/v1/yield-prediction` | Centralized capacity estimation (`Maximum Worms (1 Cycle)`) + CSB metadata note |
| `POST` | `/api/v1/recommendations` | Resource bottleneck identification, climate pairing, and capacity recommendations |
| `POST` | `/api/v1/decision-support` | Cross-module coupling (`Leaf Pathology` + `Climate` + `Rearing Capacity`) |
| `POST` | `/api/v1/assistant/chat` | Rule-based offline CSB/CSRTI sericulture Q&A across 4 languages |
| `GET/POST` | `/api/v1/knowledge`, `/api/v1/farmer/history`, `/api/v1/farmer/collect-sample`, `/api/v1/expert/verify-sample` | Verified CSB knowledge lookup, farmer session history & comparison, field intake |
