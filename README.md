# SILKMITRA AI (सिल्कमित्र / ಸಿಲ್ಕ್ ಮಿತ್ರ / सिल्कमित्र)

> **Your Intelligent Companion for Sericulture** — An AI/ML-assisted full-stack platform for mulberry leaf pathology screening, real-time sericulture climate monitoring, user-defined silkworm rearing capacity estimation, cocoon yield benchmarking, and Central Silk Board (CSB)-referenced decision support.

[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2016.4.6%20%2F%20React%2019-black)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%200.141%20%2F%20Python%203.14-009688)](https://fastapi.tiangolo.com/)
[![License: AGPL-3.0](https://img.shields.io/badge/License-AGPL--3.0-blue.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/Backend%20Tests-51%20Passed-brightgreen)](backend/tests/)

---

## 1. Project Overview

**SILKMITRA AI** assists mulberry growers and silkworm farmers in evaluating foliage safety, ambient rearing microclimate, and sustainable larval rearing capacity before initiating a silkworm crop cycle. Built with a multilingual Next.js 16 interface and a FastAPI Python backend, the platform combines deterministic visual signal analysis, calibrated machine learning models, live meteorological telemetry, and explainable CSB/CSRTI agronomic guidance.

## 2. Problem Statement

Smallholder sericulture farmers face recurrent crop failures from three compounding factors:
1. **Unscreened Diseased Mulberry Foliage:** Feeding leaves infected with *Cerotelium fici* (Leaf Rust) or *Cercospora moricola* (Leaf Spot) causes silkworm digestive distress, flacherie, and poor cocoon shell weight; premature harvesting after fungicide sprays adds agrochemical toxicity risks.
2. **Resource-Larvae Mismatch:** Brushing more Disease-Free Layings (DFLs) / silkworms than a farm's mulberry biomass or rearing shed floor space can sustain causes late-age starvation and crowding losses in the 4th and 5th instars.
3. **Microclimate & Information Barriers:** Sudden dry heat or excess humidity accelerates leaf desiccation or white muscardine spread, while authoritative Central Silk Board (CSB) manuals are rarely accessible in farmers' regional languages during critical rearing stages.

## 3. Proposed Solution

SILKMITRA AI integrates five specialized subsystems into a unified, accessible web platform:
- **Two-Stage Computer Vision Leaf Screening** (OpenCV/Pillow quality gate + YOLOv8n spatial candidate ROI proposer + 48-D feature RBF SVM disease classifier with confidence abstention).
- **Live & Offline-Resilient Climate Evaluation** via Open-Meteo real-time weather and CSB Chawki/Late-Age thermal-humidity advisories.
- **Centralized Silkworm Rearing Capacity Calculator** computing exact integer capacity (`Maximum Worms (1 Cycle)`) from mulberry leaf harvest and shed floor area.
- **Cross-Module Decision Engine & Multilingual AI Assistant** coupling leaf safety, weather stress, and farm capacity in **English**, **Hindi (हिन्दी)**, **Kannada (ಕನ್ನಡ)**, and **Marathi (मराठी)**.
- **Transparent Experimental Cocoon Yield Benchmark & Field Intake Pipeline** preserving provenance separation between synthetic benchmarks and real farm harvests.

## 4. Project Objectives

1. Provide fast, interpretable mulberry leaf screening (`Healthy`, `Leaf Rust`, `Leaf Spot`, and `< 0.60` `Uncertain / Inconclusive` safety abstention).
2. Enforce strict scientific honesty by separating trained ML models, user-defined capacity rules, and unvalidated experimental benchmarks.
3. Prevent non-mulberry general-crop detector labels from leaking to farmers while localizing candidate foliar regions visually.
4. Deliver chemical-specific fungicide safe waiting periods (`Carbendazim: 5–7 days`, `Mancozeb: 10 days`, `Carbendazim + Plantomycin: 15 days`) across four Indian sericulture languages.
5. Maintain an extensible field collection workflow (`collected_samples` + `real_farm_yield_collection_template.csv`) to support future multi-farm ML validation.

## 5. Key Features

- **Multilingual UI & Backend Localization (`en`, `hi`, `kn`, `mr`):** Instant language switching across navigation, forms, SVG YOLO visualizations, calculation explanations, and assistant guidance.
- **Image Quality & Format Gate:** Validates JPEG/PNG/WebP magic bytes (up to 15 MB), strips EXIF metadata on farmer submissions, and measures Laplacian blur, brightness, and contrast before diagnosis.
- **Two-Stage Vision Pipeline:** Interactive SVG bounding-box overlays (`YoloVisualization.js`) paired with holistic 48-D spectral/texture SVM classification.
- **Silkworm Rearing Capacity Prediction:** Identifies whether mulberry leaf harvest or rearing shed area is the limiting constraint and reports individual silkworm count.
- **Climate Telemetry & Hub Fallback:** Supports GPS geolocation plus 13 preconfigured Indian sericulture hubs (`Ramanagara`, `Mysuru`, `Mandya`, `Chikkaballapura`, `Kolar`, `Baramati`, `Sangli`, `Salem`, `Anantapur`, etc.) with 15-minute TTL caching.
- **Integrated Decision Engine & Farmer Session History:** Persists anonymous farmer sessions in SQLite (`silkmitra.db`) and JSON for side-by-side cycle comparison (`FarmerHistoryCompare.js`).
- **Rule-Based Sericulture Assistant & Knowledge Base:** Citation-backed offline Q&A mapped to CSB Pamphlets and CSRTI Mysuru bulletins.

## 6. System Architecture

For detailed component diagrams and data flow, see [`docs/architecture.md`](docs/architecture.md).

```
Frontend (Next.js 16 App Router, React 19)  <--->  FastAPI Backend (Port 8001)
 ├── Multi-route UX & 4-Language Context             ├── Scoped Per-IP Sliding-Window Rate Limiter
 ├── Serialized SVG ROI Overlay (YoloVisualization)  ├── Stage 1 (YOLOv8n) + Stage 2 (48-D SVM)
 └── API Client w/ Retry-After & Deduplication       ├── Climate Service (Open-Meteo + Hub Normals)
                                                     ├── Centralized Rearing Capacity Engine
                                                     ├── Integrated Decision Engine & Offline Assistant
                                                     └── SQLite + JSON Farmer Intake & History
```

## 7. Technology Stack

| Layer | Verified Technologies & Versions |
|---|---|
| **Frontend** | Next.js `^16.4.6` (App Router, Webpack build), React `^19.3.1`, Custom CSS Design System |
| **Backend** | Python `3.14.6`, FastAPI `0.141.1`, Uvicorn, Pydantic v2, HTTPX, Requests |
| **Computer Vision & ML** | Scikit-learn `1.9.0` (RBF SVM, K-Means, Regression), Ultralytics `8.4.219` (YOLOv8n), PyTorch `2.15.0+cpu`, OpenCV `5.0.0`, Scikit-Image, Pillow, NumPy `2.5.2`, Pandas, Joblib |
| **Weather Telemetry** | Open-Meteo Free Forecast API (default keyless), Optional OpenWeatherMap |
| **Persistence** | SQLite (`sqlite3`) + JSON manifests |
| **Testing** | Pytest `9.1.1`, FastAPI TestClient, Playwright `^1.65.1` |

## 8. Frontend Implementation

Located under `src/`:
- **Pages (`src/app/`):** Home (`/`), Leaf Analysis (`/leaf-analysis`), Climate Analysis (`/climate-analysis`), Rearing Capacity / Yield Route (`/yield-prediction`), Recommendations (`/recommendations`), Methodology (`/how-it-works`), and About (`/about`).
- **Core Components (`src/components/`):** `Navbar.js`, `ImageUpload.js`, `ImagePreview.js`, `AnalysisResults.js`, `YoloVisualization.js`, `YieldPrediction.js`, `RearingRecommendation.js`, `ClimateCard.js`, `ExplanationPanel.js`, `FarmerDashboard.js`, `FarmerHistoryCompare.js`, `SericultureAssistant.js`.
- **State & i18n (`src/context/`, `src/lib/`):** `LanguageContext.js`, `translations.js`, `localizeBackend.js`, and `api.js` (with submission guards and `Retry-After` handling).

## 9. Backend Implementation

Located under `backend/app/`:
- `main.py`: FastAPI lifecycle warm-up (`YOLOv8n` + `SVM`), scoped rate-limiting middleware, security headers (`nosniff`, `DENY`, `Referrer-Policy`), hardened CORS, and 18+ API routes.
- `config.py` & `schemas.py`: Environment-backed `Settings` and strict Pydantic v2 validation models.
- `services/`: Modular services for image decoding (`image_service.py`), leaf visual analysis (`leaf_analysis.py`), climate checks (`climate_service.py`), rearing capacity (`rearing_capacity.py`), guidance (`recommendation.py`), multi-module decision fusion (`decision_engine.py`), multilingual assistant (`assistant_service.py`), knowledge base (`knowledge_service.py`), farmer intake (`data_collection_service.py`), and history (`farmer_history_service.py`).

## 10. AI/ML Methodology

Detailed experimental logs and protocol specifications are available in [`docs/methodology.md`](docs/methodology.md) and [`SCIENTIFIC_VALIDATION_FINAL_REPORT.md`](SCIENTIFIC_VALIDATION_FINAL_REPORT.md).

## 11. Mulberry Leaf Disease Analysis

Uploaded photographs pass through:
1. **Format & Size Check (`image_service.py`):** Accepts JPEG/PNG/WebP up to 15 MB, validates magic bytes, strips EXIF telemetry on saved intake copies.
2. **Quality & Colorimetric Analysis (`leaf_analysis.py`):** Evaluates Laplacian blur (`blur_score`), luminance, contrast, HSV distributions, **Excess Green Index (`ExG = 2G - R - B`)**, MiniBatchKMeans dominant color palette, Local Binary Patterns (LBP), and contour morphology (`auxiliary_features.py`).

## 12. YOLOv8 Implementation (Stage 1 Spatial ROI Proposer)

- **Artifact:** `backend/app/ml/yolo_foliar_disease.pt` (`6.17 MB`, `3,141,891` parameters, trained at `320x320` on `1,896` PlantDoc-derived general foliar images across 17 non-mulberry classes).
- **Measured Performance (`backend/app/ml/experiments_yolo.py`):**
  - PlantDoc Test (`n=284`): Precision `0.2668`, Recall `0.2386`, `mAP50 = 0.1123`, `mAP50-95 = 0.0696` (`43.84 ms` CPU inference).
  - Independent Mulberry Cross-Domain Test (`n=163`, `conf >= 0.15`): `39.06%` (`25/64`) trigger rate on Healthy leaves texture, `51.35%` on Leaf Rust, `84.00%` on Leaf Spot.
- **Production Safety Guard:** Because the YOLO checkpoint carries non-mulberry PlantDoc labels, `yolo_detector.py` suppresses crop names and outputs normalized bounding boxes labeled `"Candidate Foliar ROI"` / `"Candidate Foliar Region (General Plant ROI Model — Stage 1 Only)"`. Clinical diagnosis belongs strictly to Stage 2.

## 13. SVM Classification (Stage 2 Mulberry Classifier)

- **Artifact:** `backend/app/ml/disease_svm_model.joblib` (`Pipeline[StandardScaler, SVC(C=1.0, kernel='rbf', class_weight='balanced', probability=True)]`) consuming **48 handcrafted descriptors** (`18` HSV/Lab moments, `16` GLCM texture features at `d=1,2`, `7` log Hu moments, `7` vegetation/chlorophyll indices).
- **Verified Leak-Free Performance (`backend/app/ml/experiments_svm.py`, `1,074` unique CC0 Kaggle BSDB Mulberry photos grouped by `dhash <= 6`):**
  - **5-Fold `StratifiedGroupKFold` (`N=1,074` across `1,068` clusters):** Accuracy **`0.9553 ± 0.0075`**, Macro F1 **`0.9445 ± 0.0093`**, Brier **`0.0727 ± 0.0098`**.
  - **Untouched Held-Out Test (`n=163` from `70/15/15` split):** Accuracy **`0.9816` (`160/163`)**, Macro F1 **`0.9736`** (`Healthy: 1.0000`, `Leaf Rust: 0.9796`, `Leaf Spot: 0.9412`), OvR ROC-AUC **`0.9958`**, ECE **`0.0391`**.
  - **Uncertainty Threshold (`0.60`):** Routes predictions below `60%` confidence to `Uncertain / Inconclusive` (`97.55%` test coverage at `98.11%` selective accuracy).

## 14. Cocoon Yield Estimation & Archived Regression Benchmark

- **Status:** **Archived / Inactive in active farmer workflows.**
- `backend/app/ml/yield_model.joblib` was fit on `80` synthetic benchmark records (`sample_yield_data.csv`, `0` real-farm records).
- Reproducible multi-model comparison (`backend/app/ml/experiments_yield.py`) showed `Ridge (alpha=1)` (`Test MAE: 2.0860 kg`, `R²: 0.9903`) and `SVR (RBF, C=50)` (`5-fold CV MAE: 2.1609 kg`, `R²: 0.9907`) outperform legacy `RandomForest (d=6, n=100)` (`Test MAE: 5.8223 kg`, `5-fold CV MAE: 7.2551 kg`).
- A schema/provenance gate (`backend/app/ml/yield_data_validator.py`) + [`data/templates/real_farm_yield_collection_template.csv`](data/templates/real_farm_yield_collection_template.csv) block production retraining until `>= 30` verified multi-farm harvest rows are gathered.

## 15. Climate Integration Using Open-Meteo

`backend/app/services/climate_service.py` queries the free Open-Meteo Forecast API (`temperature_2m`, `relative_humidity_2m`, `weather_code`, `wind_speed_10m`, `precipitation`) with a 15-minute in-memory TTL cache and offline regional norms for 13 Indian sericulture districts. It evaluates Chawki (`26–28°C`, `80–85% RH`) vs Late-Age (`23–26°C`, `70–75% RH`) suitability and flags desiccation (`<60% RH`) or Muscardine fungal risk (`>85% RH`).

## 16. Rearing Capacity & CSB Recommendation Engine

- **Centralized Rearing Capacity (`rearing_capacity.py`):** Computes the user-defined single-cycle silkworm capacity:
  $$\text{Maximum Worms (1 Cycle)} = \left\lfloor \min\!\left(\frac{\text{Leaf Harvest (kg)}}{1100} \times 50000,\; \frac{\text{Shed Area (sq ft)}}{400} \times 50000\right) \right\rfloor$$
  explicitly returning `is_scientifically_validated: false`, `is_ml_trained: false`, bottleneck identification (`Mulberry Leaf Harvest` vs `Rearing Shed Area` vs `Balanced`), and `csb_reference_note` comparing CSB shoot vs plucked-leaf 100-DFL norms.
- **Recommendation & Decision Engine (`recommendation.py`, `decision_engine.py`):** Couples pathology status, ambient climate, and resource bottlenecks into actionable checklists, chemical-specific waiting periods (`0.1–0.2% Carbendazim: 5–7 days`, `0.2% Mancozeb: 10 days`, `Carbendazim + Plantomycin: 15 days`), and mandatory SEO escalation for uncertain or severe pathology.

## 17. API Architecture

Interactive Swagger UI is exposed in development at `/docs` (`/redoc` disabled in production). Key endpoints:
- `GET /health` & `GET /ready`: Health telemetry, loaded ML availability, and SQLite readiness.
- `POST /api/v1/leaf-analysis` & `POST /api/v1/disease-detection`: Image upload -> quality + color + Stage-1 YOLO + Stage-2 SVM classification.
- `GET /api/v1/climate`: Real-time weather and CSB rearing room suitability.
- `POST /api/v1/rearing-capacity`, `POST /api/v1/yield-prediction`, `POST /api/v1/recommendations`: Whole-number silkworm count, limiting factor, and guidance.
- `POST /api/v1/decision-support`: Integrated multi-module synthesis.
- `POST /api/v1/assistant/chat`: Multilingual (`en`, `hi`, `kn`, `mr`) CSB-cited Q&A.
- `POST /api/v1/farmer/collect-sample`, `GET /api/v1/expert/samples`, `POST /api/v1/expert/verify-sample`: Field sample submission & SEO sign-off.
- `GET/POST /api/v1/farmer/history`, `GET /api/v1/farmer/history/compare`, `GET /api/v1/knowledge`: Session history & verified CSB reference topics.

## 18. Project Folder Structure

```
SILKMITRA-AI/
├── backend/
│   ├── app/
│   │   ├── main.py                        # FastAPI app, rate-limiter, warm-up, endpoints
│   │   ├── config.py                      # Environment configuration
│   │   ├── db.py                          # SQLite schema & connection helpers
│   │   ├── schemas.py                     # Pydantic v2 request/response contracts
│   │   ├── services/                      # Domain services (capacity, climate, CV, assistant, decision)
│   │   ├── ml/                            # Feature extraction, SVM, YOLO, validators & experiments
│   │   └── data/                          # Knowledge JSON & sample benchmark CSV
│   ├── tests/                             # 51 Pytest unit & integration tests
│   ├── requirements.txt
│   └── .env.example
├── src/
│   ├── app/                               # Next.js 16 App Router pages
│   ├── components/                        # React 19 UI & SVG visualization components
│   ├── context/LanguageContext.js         # Global language state
│   └── lib/                               # API client, translations, backend localization
├── data/
│   ├── metadata/                          # Deduplicated dataset manifests & 70/15/15 splits CSV
│   └── templates/                         # Farmer harvest & rearing collection templates
├── docs/                                  # architecture.md, methodology.md, references.md
├── .env.example
├── .gitignore
├── LICENSE                                # AGPL-3.0 (compatible with Ultralytics YOLOv8)
├── package.json
└── next.config.mjs
```

> **Note on Excluded Large / Sensitive Artifacts:** Raw high-resolution image archives (`SILKMITRA_DATA/`, `10.9 GB`), `.env` / `.env.local` secret files, `node_modules/`, `.next/`, local SQLite databases (`silkmitra.db`), and temporary backups are excluded via `.gitignore` to keep the repository lightweight and credential-safe.

## 19. Installation Instructions

### Prerequisites
- **Node.js:** `v20+` (verified on `v24.18.0`, `npm 11.16.0`)
- **Python:** `3.10+` (verified on `3.14.6`)

```bash
# 1. Clone the repository
git clone https://github.com/sanskrutikore018-droid/SILKMITRA-AI.git
cd SILKMITRA-AI

# 2. Install Frontend dependencies
npm install

# 3. Create Python virtual environment and install Backend dependencies
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r backend/requirements.txt
```

## 20. Environment Configuration

Copy the template files without committing real keys:

```bash
# Frontend (.env.local)
cp .env.example .env.local
# Default: NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001

# Backend (backend/.env)
cp backend/.env.example backend/.env
# WEATHER_PROVIDER=open-meteo (requires no API key)
```

## 21. Running the Backend

```bash
uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001 --reload
```

- Health check: `http://127.0.0.1:8001/health`
- Interactive Swagger API Docs (development mode): `http://localhost:8001/docs`

## 22. Running the Frontend

```bash
# Development server:
npm run dev

# Or Production build & start:
npm run build
npm run start
```

Open `http://localhost:3000` in your browser.

## 23. Testing Instructions

```bash
# Run complete Backend test suite (51 unit & API integration tests)
pytest backend/tests -v

# Run Frontend production compilation check
npm run build
```

## 24. Limitations

1. **Disease Class Scope (`3` classes):** The SVM classifier covers `Healthy`, `Leaf Rust`, and `Leaf Spot`. `Powdery Mildew` (`Phyllactinia corylea`) and `Tukra` lack authentic local labeled imagery (`0` images) and are not predicted.
2. **Geographic Domain Bias:** The `1,074` unique curated training/test leaf images come from BSDB Rajshahi, Bangladesh; independent field evaluation across diverse Indian mulberry varieties (`V1`, `K2`, `S36`) under farmer smartphone lighting remains **Pending**.
3. **YOLOv8n Scope:** Current YOLO weights are pretrained on PlantDoc general crop lesions (`mAP50 = 0.1123`); YOLO provides spatial candidate ROI localization only until mulberry-specific bounding-box annotations are curated.
4. **Rearing Capacity & Cocoon Yield Ground Truth:** The rearing capacity formula (`1100 kg / 400 sq ft / 50,000 worms`) is a user-defined calculation rule pending multi-farm field validation, and cocoon yield regression remains archived due to `0` real-farm harvest records.

## 25. Future Enhancements

1. Curate `>= 500` expert-verified smartphone photographs per class across Karnataka and Maharashtra including `Powdery Mildew` and `Tukra` (per [`EXPERT_VALIDATION_PROTOCOL.md`](EXPERT_VALIDATION_PROTOCOL.md)).
2. Annotate lesion bounding boxes on mulberry imagery to train a dedicated mulberry-native YOLOv8/YOLO11 detector (`mAP50 >= 0.70` gate).
3. Collect multi-season harvest records across `>= 30` independent farms using `data/templates/real_farm_yield_collection_template.csv` to replace the archived synthetic yield benchmark.
4. Pair rearing shed IoT/hygrometer loggers with regional Open-Meteo baselines.

## 26. References & Credits

See [`docs/references.md`](docs/references.md) for full scientific citations (Central Silk Board / CSRTI Mysuru, Kaggle `nahiduzzaman13` BSDB Mulberry Dataset DOIs, Open-Meteo) and complete third-party open-source license attributions.

## 27. License

Distributed under the **GNU Affero General Public License v3.0 (`AGPL-3.0`)**. See [`LICENSE`](LICENSE) for terms and dependency compatibility notes.
