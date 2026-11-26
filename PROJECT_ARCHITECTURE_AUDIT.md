# SILKMITRA AI — PROJECT ARCHITECTURE AUDIT REPORT

**Document Identifier:** SILKMITRA-ARCH-AUDIT-2026-V1.0  
**Project Name:** SILKMITRA AI – Your Intelligent Companion for Sericulture  
**Project Location:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Date of Audit:** November 26, 2026  
**Auditor Roles:** Senior Full-Stack Architect, AI/ML Engineer, QA Architect  
**Active Git Branch:** `yolo-development` (HEAD: `3977e7f`)  

---

## 1. Executive Summary

This architecture audit provides a comprehensive structural and functional evaluation of the existing **SILKMITRA AI** application prior to implementing modifications. The audit assesses:
- The decoupled Frontend (Next.js 16.4.6 / React 19.3.1) and Backend (FastAPI 0.115.11 / Python 3.14.6) services.
- The Two-Stage Computer Vision diagnostic pipeline (YOLOv8 spatial candidate lesion detection + 48-D SVM clinical pathology diagnosis).
- Auxiliary CV descriptors (Rotation-invariant Local Binary Patterns, Multi-channel Color Histograms, CLAHE, Contour Morphology).
- The 4-language localization architecture (English, Hindi, Kannada, Marathi).
- Rearing decision support (Central Silk Board / CSRTI Mysore standards) and meteorological integration (Open-Meteo).

---

## 2. Frontend Architecture

### 2.1 Technology Stack
- **Framework:** Next.js 16.4.6 (App Router paradigm with Webpack bundler).
- **UI Library:** React 19.3.1 (React Server Components + Client Boundary Hydration).
- **Styling:** Tailwind CSS + Custom CSS modules + CSS variables (`--font-heading`, `--font-editorial`, `--color-forest`, etc.).
- **Icons & Assets:** Heroicons, Lucide React, and optimized local WebP/JPEG botanical media assets.

### 2.2 App Router Route Hierarchy
```
src/app/
├── layout.js              (Root layout wrapping LanguageProvider & global styles)
├── page.js                (Main Dashboard / Living Mulberry Garden Showcase)
├── about/page.js          (About Sericulture & CSRTI Mysore Standards)
├── climate-analysis/page.js (Dedicated Microclimate Risk Evaluation)
├── how-it-works/page.js   (Mathematical and Algorithmic Explanation)
├── leaf-analysis/page.js  (Botanical Computer Vision & Two-Stage YOLO/SVM Studio)
├── recommendations/page.js(DFL Egg & Bed Space Capacity Engine)
└── yield-prediction/page.js (Cocoon Harvest Regressor)
```

### 2.3 Component Inventory & Dependency Graph
- **`Navbar.js`:** Floating pill navigation bar with active section tracking, compact language pill, live port 8001 status indicator, and mobile hamburger drawer.
- **`HeroSection.js`:** Sericulture-focused hero section with simulated telemetry radar and instant leaf-check action.
- **`AboutSection.js`:** Contextual sericulture history and CSRTI Mysore agronomic background.
- **`SericultureChronicle.js`:** Metamorphosis showcase (Chawki, Late Age, Chandrike Spinning, Silk Reeling).
- **`ImageUpload.js`:** Drag-and-drop file upload with 5 MB ceiling and MIME validation (JPEG, PNG, WebP).
- **`ImagePreview.js`:** Client-side thumbnail generation with metadata badge.
- **`YoloVisualization.js`:** Responsive coordinate-normalized SVG overlay (`viewBox="0 0 1000 1000"`) rendering Stage 1 candidate lesion boxes and Stage 2 SVM diagnoses.
- **`AnalysisResults.js`:** Unified diagnostic panel displaying disease predictions, auxiliary LBP texture, color histograms, and CSB treatments.
- **`ClimateCard.js`:** Live meteorological cards with thermal stress thresholds.
- **`YieldPrediction.js`:** Form inputs for cocoon weight estimation.
- **`RearingRecommendation.js`:** Explainable DFL capacity calculations and bio-fungicide withhold schedules.
- **`ExplanationPanel.js`:** "Why this recommendation?" agronomic reasoning drawer.
- **`Footer.js`:** CSRTI references and copyright notice.

---

## 3. Backend Architecture

### 3.1 Technology Stack
- **Framework:** FastAPI 0.115.11 running under Uvicorn 0.34.0 (Python 3.14.6).
- **Data Validation:** Pydantic models in `backend/app/schemas.py`.
- **Computer Vision & ML Libraries:**
  - `ultralytics` (YOLOv8n object detection).
  - `scikit-learn` & `joblib` (Support Vector Classifier & Random Forest Regressor).
  - `opencv-python` (`cv2`) for bilateral filtering, CLAHE, Otsu thresholding, contour extraction.
  - `scikit-image` (`skimage.feature.local_binary_pattern`) for uniform LBP texture extraction.
  - `pillow` (`PIL.Image`) for image decoding and dimension validation.
  - `numpy` for tensor and matrix operations.

### 3.2 Endpoint Architecture

| HTTP Verb | Path | Handler | Service Module | Primary Output |
|---|---|---|---|---|
| `GET` | `/health` | `health_check` | `app.main` | System status & model readiness |
| `POST` | `/api/v1/leaf-analysis` | `analyze_leaf` | `app.services.leaf_analysis` | Two-Stage YOLO + SVM + LBP + Contours |
| `POST` | `/api/v1/disease-detection` | `analyze_leaf` | `app.services.leaf_analysis` | Clinical pathology classification |
| `GET` | `/api/v1/climate` | `get_climate` | `app.services.climate_service` | Open-Meteo weather & risk score |
| `POST` | `/api/v1/yield-prediction` | `predict_yield` | `app.services.yield_prediction` | Random Forest harvest estimate (kg) |
| `POST` | `/api/v1/recommendations` | `get_recommendation` | `app.services.recommendation` | Explainable DFL capacity & feeding rules |

---

## 4. AI/ML Architecture

### 4.1 Two-Stage Foliar Pathology Pipeline
1. **Stage 1 — Spatial Candidate Extraction:**
   - Model: Ultralytics YOLOv8n (`yolo_foliar_disease.pt`, 3.2M params).
   - Function: Scans the leaf image to detect candidate lesion clusters $[x_1, y_1, x_2, y_2]$.
   - Truthful Grounding: Bounding boxes are NOT fabricated. Serves strictly as a spatial candidate ROI extractor.
2. **Stage 2 — Clinical Pathology Diagnosis:**
   - Model: Scikit-learn Support Vector Classifier (`disease_svm_model.joblib`).
   - Feature Contract: 48-Dimensional vector (HSV/RGB color moments, GLCM Haralick texture, Canny edge density, contour geometry).
   - Training Benchmark: 97.21% held-out test accuracy on 1,074 verified BSDB Rajshahi mulberry leaf photographs.
   - Diagnosed Classes: Certified Healthy, Leaf Rust (*Cerotelium fici*), and Leaf Spot (*Cercospora moricola*).
3. **Auxiliary Computer Vision Module (`backend/app/ml/auxiliary_features.py`):**
   - **LBP Texture:** Circular uniform patterns ($P=8, R=1$) computing uniformity, entropy, and roughness index.
   - **Color Histograms:** 8-bin HSV and RGB channel distributions.
   - **Contour Morphometry:** Area, perimeter, circularity, solidity, and aspect ratio.

### 4.2 Cocoon Yield Regression Model
- **Algorithm:** Random Forest Regressor (`yield_model.joblib`).
- **Benchmark Data:** `backend/app/data/sample_yield_data.csv` covering mulberry acreage, rearing space, silkworm breed (Bivoltine vs Multivoltine), and temperature/humidity averages.
- **Outputs:** Predicted cocoon harvest (kg), estimated grade (Grade A / B), and renditta factor.

---

## 5. API Communication & Network Configuration

- **Frontend API Client:** [src/lib/api.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/api.js) implements dynamic port fallback, testing candidate endpoints (`http://127.0.0.1:8001`, `http://localhost:8001`).
- **CORS Configuration:**
  - Allowed Origins: `http://localhost:3000`, `http://127.0.0.1:3000`.
  - Allowed Regex: `r"https?://(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?"` (supports local network mobile testing).
- **Timeout Management:** Client-side 15-second timeout handles initial CPU cold-start model weight loading.

---

## 6. Database or Storage Configuration

- **Storage Paradigm:** Stateless microservice architecture.
- **Client State:** Browser `localStorage` maintains user language preference under `silkmitra_preferred_lang`.
- **Model Storage:** Static model binaries committed in `backend/app/ml/`:
  - `yolo_foliar_disease.pt` (6.47 MB)
  - `disease_svm_model.joblib` (611 KB)
  - `yield_model.joblib` (243 KB)
- **External Database:** None required for MVP; zero database connection overhead or locking risks.

---

## 7. Existing Implemented Features

1. **Decoupled Persistent Service Execution:** Standalone scripts (`start_backend.bat`, `start_frontend.bat`, `run_app.bat`) with persistent disk logging.
2. **Two-Stage Foliar Pathology Pipeline:** YOLOv8n candidate localization + 48-D SVM classification + Auxiliary CV descriptors.
3. **Interactive SVG Visualizer:** Coordinate-normalized overlays (`viewBox="0 0 1000 1000"`) with responsive scaling and click-to-inspect ROI diagnosis.
4. **Meteorological Risk Engine:** Live Open-Meteo GPS queries with district fallbacks (Mysore, Mandya, Ramanagara, etc.).
5. **Cocoon Yield Estimator:** Random Forest regression with agronomic boundary validation.
6. **Central Silk Board Rearing Advisor:** Explainable DFL egg capacity, bed area spacing, and bio-fungicide withhold schedules.
7. **Multilingual Architecture:** 4-language support across English, Hindi, Kannada, and Marathi.

---

## 8. Identified Issues & Technical Debt

1. **Hydration Warning on Form Controls (`fdprocessedid`):**
   - *Status:* Verified as an external client DOM mutation by the **McAfee WebAdvisor** extension injecting `fdprocessedid` on `<button>`, `<input>`, and `<select>` tags before React 19 hydration.
   - *Remediation:* Confirmed clean application SSR HTML; documented verification procedure via Incognito mode.
2. **Multilingual Completeness in Deep Routed Pages:**
   - *Status:* The main dashboard (`/`) has complete translation coverage. Secondary route pages (`/about`, `/climate-analysis`, `/yield-prediction`, `/recommendations`) must be thoroughly audited to ensure 100% of headings, descriptions, input labels, error states, and recommendations update dynamically upon language selection.
3. **Dynamic Backend Advisory Translation:**
   - *Status:* While `src/lib/localizeBackend.js` translates primary disease names and withhold advisories, complex composite strings returned from recommendation endpoints require comprehensive dictionary coverage to ensure non-English users never see raw English sentences.
4. **Cold-Start Model Latency:**
   - *Status:* First inference request on CPU requires ~1.5s for PyTorch tensor allocation and SVM deserialization. Mitigated via warm memory caching.

---

## 9. Recommended Corrections & Execution Plan

1. **Phase 2 & 3 (Hydration & Frontend Audit):**
   - Re-verify SSR HTML across all 7 routes to guarantee zero internal hydration divergence.
   - Audit keys in all mapped list items (`navItems.map`, `stages.map`, `recommendations.map`).
2. **Phase 4 (Multilingual System Deepening):**
   - Audit all 7 route pages to ensure `t` and `translateBackend` are wired into all sub-views.
   - Audit `src/lib/translations.js` across `en`, `hi`, `kn`, and `mr` to ensure zero missing keys.
3. **Phase 5 & 6 (Backend & AI/ML Verification):**
   - Execute test queries against all backend endpoints.
   - Validate image upload sanitization, format rejections, and edge-case handling.
4. **Phase 7 (Scenario & Negative Testing):**
   - Execute end-to-end user journeys in Kannada, Hindi, Marathi, and English.
   - Perform negative tests: oversized file (>5 MB), corrupted image, missing inputs, network timeouts.
5. **Phase 10 & 11 (Final Audit & Deliverables):**
   - Run complete test suite and generate `SILKMITRA_FINAL_AUDIT_REPORT.md`.
