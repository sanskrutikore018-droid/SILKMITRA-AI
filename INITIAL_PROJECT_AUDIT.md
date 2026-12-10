# SILKMITRA AI — Initial Project Discovery & Baseline Audit

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Evaluation Phase:** Phase 0 Baseline Discovery & Architectural Audit  
**Date:** November 29, 2026  
**Auditor:** Senior Full-Stack Software Architect, QA Automation Specialist & AI/ML Engineer  
**Project Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Baseline Status:** **FUNCTIONAL BASELINE VERIFIED — ENTERING FRONTEND AUDIT & HARDENING**  

---

## 1. Project Directory & Architectural Topology

SILKMITRA AI is engineered as a decoupled modern full-stack application:
- **Frontend Directory (`/src`):** Next.js 16.4.6 (App Router), React 19.3.1, Tailwind CSS, Lucide SVG iconography.
- **Backend Directory (`/backend/app`):** Python 3.14/3.11 FastAPI ASGI microservice architecture.
- **Embedded Machine Learning (`/backend/app/ml`):** Scikit-Learn SVM (48-D Color/Texture), Ultralytics YOLOv8n foliar lesion localizer, Random Forest yield predictor.
- **Persistence Layer (`/backend/app/data`):** SQLite database in Write-Ahead Logging (`WAL`) mode (`silkmitra.db`), dual-sync JSON mirrors (`sessions.json`, `manifest.json`).

```
SilkmitraAi/
├── src/
│   ├── app/
│   │   ├── layout.js                 # Global RootLayout with LanguageProvider
│   │   ├── globals.css               # Global typography, color tokens, animations
│   │   ├── page.js                   # Unified Home Landing Page & Dashboard
│   │   ├── about/page.js             # Dedicated About SILKMITRA story page
│   │   ├── climate-analysis/page.js  # Dedicated Sericulture Climate Intelligence
│   │   ├── how-it-works/page.js      # System scientific methodology breakdown
│   │   ├── leaf-analysis/page.js     # Dedicated Leaf Studio (CV & YOLO scanner)
│   │   ├── recommendations/page.js   # CSB Silkworm Capacity & Rearing Advisor
│   │   └── yield-prediction/page.js  # Machine Learning Cocoon Yield Estimator
│   ├── components/
│   │   ├── Navbar.js                 # Sticky Navigation with Language Selector & Status Dot
│   │   ├── HeroSection.js            # Mulberry Garden Hero with Live CV Scanner Badge
│   │   ├── FarmerDashboard.js        # Integrated Decision Support & History Tab
│   │   ├── ClimateCard.js            # Weather Card with Rearing Suitability Index
│   │   ├── ImageUpload.js            # Drag-and-drop & Camera capture file handler
│   │   ├── ImagePreview.js           # High-resolution image canvas preview
│   │   ├── YoloVisualization.js      # Bounding box candidate lesion canvas overlay
│   │   ├── AnalysisResults.js        # Diagnostic card with confidence & leaf metrics
│   │   ├── YieldPrediction.js        # Interactive harvest yield calculator form
│   │   ├── RearingRecommendation.js  # CSB Shoot/Tray rearing capacity calculator
│   │   ├── ExplanationPanel.js       # Bottleneck diagnosis & microclimate actions
│   │   ├── SericultureAssistant.js   # Multilingual AI sericulture chatbot
│   │   ├── FarmerHistoryCompare.js   # Session-to-session comparative delta viewer
│   │   ├── SericultureChronicle.js   # 5-millennia sericulture cultural storytelling
│   │   ├── AboutSection.js           # Editorial chapter on sericulture technology
│   │   ├── HowItWorks.js             # 4-step computer vision process visualizer
│   │   ├── FeatureCards.js           # Core capability showcase cards
│   │   ├── FloatingLeaves.js         # Animated canvas ambient background
│   │   ├── Silkworm.js               # Interactive Bombyx mori instar visualizer
│   │   └── Footer.js                 # Comprehensive agricultural footer & disclaimers
│   ├── context/
│   │   └── LanguageContext.js        # Centralized i18n state manager (EN, HI, KN, MR)
│   └── lib/
│       ├── api.js                    # Resilient backend API client with cloud adaptor
│       ├── localizeBackend.js        # Dynamic translation mapper for backend responses
│       └── translations.js           # 1,655-line centralized multilingual dictionary
├── backend/
│   ├── app/
│   │   ├── main.py                   # FastAPI Application & Route definitions
│   │   ├── config.py                 # Pydantic Settings & Environment configuration
│   │   ├── schemas.py                # Strict Pydantic v2 Request/Response Models
│   │   ├── db.py                     # SQLite WAL Database Engine & Migration Manager
│   │   ├── data/
│   │   │   ├── silkmitra.db          # Active SQLite Relational Database (WAL mode)
│   │   │   ├── collected_samples/    # Field leaf photographs & metadata
│   │   │   └── farmer_history/       # Historical JSON mirror backup
│   │   ├── ml/
│   │   │   ├── disease_svm_model.joblib   # Trained 48-D Color & Texture SVM Classifier (163 KB)
│   │   │   ├── yolo_foliar_disease.pt     # Trained YOLOv8n Lesion Detector (6.2 MB)
│   │   │   ├── yield_model.joblib         # Trained Random Forest Yield Regressor (502 KB)
│   │   │   ├── feature_extractor.py       # OpenCV GLCM, Hu moments & Color histograms
│   │   │   ├── auxiliary_features.py      # HSV/LAB, ExG greenness & contour metrics
│   │   │   ├── yolo_detector.py           # Ultralytics inference & fallback handler
│   │   │   └── model_loader.py            # Singleton model deserialization loaders
│   │   └── services/
│   │       ├── leaf_analysis.py           # CV image pipeline & dual-model inference
│   │       ├── climate_service.py         # Open-Meteo live client & 13-district fallback
│   │       ├── yield_prediction.py        # Yield prediction calculation service
│   │       ├── recommendation.py          # CSB rearing capacity & bottleneck engine
│   │       ├── assistant_service.py       # 8-step multilingual knowledge chatbot
│   │       ├── decision_engine.py         # Integrated cross-module decision synthesizer
│   │       ├── farmer_history_service.py  # SQLite history persistence & comparison
│   │       ├── data_collection_service.py # Anonymous sample collection & review
│   │       └── knowledge_service.py       # CSB/CSRTI verified bulletins database
│   └── tests/
│       ├── test_health.py                 # Backend health probe test
│       ├── test_image_upload.py           # File validation, corruption & MIME tests
│       ├── test_climate.py                # Weather retrieval & fallback tests
│       ├── test_yield_prediction.py       # ML yield estimation tests
│       ├── test_recommendations.py        # CSB rearing capacity rule tests
│       ├── test_assistant_and_decision.py # Assistant 8-step and decision engine tests
│       ├── test_knowledge_and_history.py  # Knowledge base & SQLite history tests
│       └── test_data_collection.py        # Sample collection & expert token tests
└── package.json                      # Next.js 16.4.6, React 19.3.1 dependencies
```

---

## 2. Existing Technologies & Verification Status

| Layer | Technology | Version | Operational Status |
| :--- | :--- | :---: | :---: |
| **Frontend Framework** | Next.js (App Router, Webpack) | 16.4.6 | **Verified** (Build passes, 10/10 static routes) |
| **UI Library** | React & React DOM | 19.3.1 | **Verified** (Zero hydration mismatch) |
| **Styling** | Tailwind CSS & Inline Tokens | Latest | **Verified** (Consistent botanical dark theme) |
| **Backend Framework**| FastAPI (ASGI) | 0.141.1 | **Verified** (Running on port 8001, HTTP 200) |
| **ASGI Server** | Uvicorn | 0.52.4 | **Verified** (Listening on `127.0.0.1:8001`) |
| **Scientific ML** | Scikit-Learn | 1.9.0 | **Verified** (SVM 97.2% accuracy, RF Yield model) |
| **Computer Vision** | OpenCV & Scikit-Image | 5.0.0 / 0.26.0 | **Verified** (GLCM, Hu moments, HSV histograms) |
| **Deep Learning** | PyTorch & Ultralytics YOLOv8 | 2.15.0 / 8.4.219 | **Verified** (Foliar lesion candidate localizer) |
| **Database Engine** | SQLite (WAL Mode) | 3.45+ | **Verified** (`silkmitra.db`, zero data loss) |
| **Meteorology** | Open-Meteo REST API | Live HTTPS | **Verified** (GPS-driven with 13-district fallback) |
| **Internationalization**| Custom React Context | 4 Languages | **Verified** (EN, HI, KN, MR dictionaries active) |

---

## 3. Baseline Test Results & Benchmark Findings

### 3.1 Backend Test Results (`pytest backend/tests`)
- **Total Tests Executed:** 35
- **Passed:** 35 (100%)
- **Failed:** 0
- **Duration:** 31.77 seconds

### 3.2 Frontend Production Build Results (`npm run build`)
- **Compiled successfully:** 3.9 seconds
- **Static Pages Generated:** 10/10 (`/`, `/_not-found`, `/about`, `/climate-analysis`, `/how-it-works`, `/icon.svg`, `/leaf-analysis`, `/recommendations`, `/yield-prediction`)
- **Build Errors:** 0
- **TypeScript / Syntax Errors:** 0

### 3.3 End-to-End Multilingual Verification (`scratch/test_phase8_multilingual_simulation.py`)
- **Kannada Persona (Ramanagara):** PASSED [OK] (Diagnosis, Live Climate 28.9°C, Yield 73.8kg, Capacity 100 DFLs, Kannada Chat, SQLite Saved)
- **Marathi Persona (Baramati):** PASSED [OK] (Diagnosis, Live Climate 29.5°C, Yield 118.6kg, Capacity 144 DFLs, Marathi Chat, SQLite Saved)
- **Hindi Persona (Dehradun):** PASSED [OK] (Diagnosis, Live Climate 21.8°C, Yield 72.9kg, Capacity 80 DFLs, Hindi Chat, SQLite Saved)
- **English Persona (Mysuru):** PASSED [OK] (Diagnosis, Live Climate 28.6°C, Yield 137.1kg, Capacity 180 DFLs, English Chat, SQLite Saved)

---

## 4. Initial Audit Findings: Bugs, Gaps & Areas for Refinement

1. **Frontend Climate Microclimate Disclaimer:**  
   While `ClimateCard.js` displays outdoor weather, farmers must be explicitly alerted in all four languages that **outdoor ambient weather does not equal rearing room indoor microclimate**.
2. **Translation Key Consistency:**  
   Some subpages (`/leaf-analysis`, `/climate-analysis`, `/yield-prediction`, `/recommendations`) have inline fallback strings in English that should cleanly map to the centralized `translations.js` dictionary in Hindi, Kannada, and Marathi.
3. **Mobile Responsive Viewport (320px - 390px):**  
   On ultra-narrow mobile viewports (320px screen width), the language selector pill in `Navbar.js` and the action buttons in `ImageUpload.js` need careful padding adjustments to prevent text clipping or horizontal scroll.
4. **YOLO Candidate Localization Transparency:**  
   The YOLO visualization canvas overlay must clearly state that lesion boxes are **candidate computer vision regions of interest (ROI)** rather than certified clinical pathologist diagnoses.
5. **Offline / Backend Failure UI Feedback:**  
   When the FastAPI backend is offline or unreachable, frontend cards must display a clear, friendly "Backend Offline / Retrying Connection" banner rather than raw console exceptions or silent fallback.

---

## 5. Recommended Execution Sequence

In strict compliance with project guidelines, work proceeds in the following mandatory order:
- **Phase 0:** Baseline Discovery & Initial Project Audit (Complete).
- **Phase 1:** **Complete Frontend Audit & Fixing (First Priority):**
  - Section A: Visual & Design Audit
  - Section B: Responsive Design (320px to 1920px)
  - Section C: Multilingual Functionality (EN, HI, KN, MR parity & persistence)
  - Section D: Hydration & Console Errors (Root-cause elimination)
  - Section E: Functionality Audit (Every interactive control verified)
  - Section F: Climate Interface Audit (Live vs Cached vs Offline transparency)
  - Section G: API Integration & Failure States
  - Section H: Accessibility & Farmer UX
  - Section I: Production Build, Test Suite, and Phase 1 Reports
- **Phase 2:** Complete Backend Audit & Fixing (Starts only after Phase 1 sign-off).
- **Phase 3:** End-to-End Integration Testing across 4 languages.
- **Phase 4:** Final Deployment Readiness Report.
