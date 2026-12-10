# SILKMITRA AI — PROJECT FINAL AUDIT REPORT

**Audit Date:** 2026-12-10  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Stack:** Next.js `16.4.6` (`--webpack`), React `19.3.1`, FastAPI (Python `3.14`), Uvicorn (`127.0.0.1:8001`), SQLite (`silkmitra.db`)

---

## 1. Current Architecture Overview

- **Frontend (`src/`):** Next.js App Router across 7 primary pages (`/`, `/leaf-analysis`, `/climate-analysis`, `/yield-prediction`, `/recommendations`, `/about`, `/how-it-works`), modular UI components (`Navbar.js`, `HeroSection.js`, `ImageUpload.js`, `ImagePreview.js`, `YoloVisualization.js`, `ClimateCard.js`, `YieldPrediction.js`, `RearingRecommendation.js`, `FarmerDashboard.js`, `SericultureAssistant.js`, `FarmerHistoryCompare.js`, `Footer.js`), centralized API client (`src/lib/api.js`), and 4-language i18n (`en`, `hi`, `kn`, `mr`) via `LanguageContext.js`, `translations.js`, and `localizeBackend.js`.
- **Backend (`backend/app/`):** FastAPI REST service exposing `/health`, `/ready`, `/docs`, `/api/v1/leaf-analysis`, `/api/v1/disease-detection`, `/api/v1/climate`, `/api/v1/rearing-capacity`, `/api/v1/yield-prediction`, `/api/v1/recommendations`, `/api/v1/decision-support`, `/api/v1/assistant/chat`, `/api/v1/knowledge*`, `/api/v1/farmer/history*`, `/api/v1/farmer/collect-sample`, and `/api/v1/expert/verify-sample`.
- **AI / ML & Rule Engines (`backend/app/ml/`, `backend/app/services/`):**
  - **Active ML (Mulberry Leaf Classification):** 48-D RBF SVM (`disease_svm_model.joblib`, `97.21%` accuracy on 215 held-out Kaggle samples across `Healthy`, `Leaf Rust`, `Leaf Spot`, strict `0.60` uncertainty gate).
  - **Experimental CV (ROI Localization):** YOLOv8n (`yolo_foliar_disease.pt`, 3 CPU epochs across 17 general plant classes, `mAP50: 0.1123`) supplying bounding-box crops to Stage 2 SVM.
  - **Deterministic Engines (Rule-Based):** Centralized user-defined rearing capacity rule `floor(min((Leaf / 1100) * 50000, (Area / 400) * 50000))` (`is_scientifically_validated: false`, `is_ml_trained: false`), Open-Meteo + 13 CSB historical climate fallback, CSB-cited Q&A assistant, and integrated decision synthesizer.
  - **Legacy Archive ML:** `yield_model.joblib` (Random Forest trained on 64 synthetic calibration rows; retained for archive compatibility only, not invoked in live predictions).

---

## 2. Working vs. Remaining / Problematic Areas

### Working Components Verified in Codebase
- Centralized single-source-of-truth capacity formula in `rearing_capacity.py` shared across `/rearing-capacity`, `/yield-prediction`, and `/recommendations`.
- Scoped sliding-window rate limiter with `Retry-After` & `X-RateLimit-*` headers and client-side single-flight deduplication in `src/lib/api.js`.
- Image validation (`validateLeafImageFile` on frontend; Pillow `verify()` + 15 MB + MIME/dimensions check on backend; EXIF stripping via clean RGB paste).
- SSR/CSR deterministic HTML rendering (`fdprocessedid` count = `0` in source; `localStorage` and `matchMedia` safely deferred to `useEffect`).
- `translations.js` structural parity: `536` flattened keys matched 1:1 across `en`, `hi`, `kn`, and `mr` (`0` missing keys; `0` missing `t.sec.key` lookups across JSX files).

### Issues Identified During Final Audit (Classified by Severity)

| ID | Severity | Component / File | Finding & Impact | Planned Resolution |
| :--- | :---: | :--- | :--- | :--- |
| **AUD-01** | **HIGH** | `src/lib/localizeBackend.js`, `backend/app/services/decision_engine.py` | `localizeBackend.js` still matched retired `DFLs` executive summaries instead of the updated `silkworms` strings emitted by `decision_engine.py`, leaving Hindi/Kannada/Marathi dashboard banners in English. | Add exact & regex localizations in `localizeBackend.js` for all current `decision_engine.py` outputs (`en`/`hi`/`kn`/`mr`). |
| **AUD-02** | **MEDIUM** | `src/components/FarmerDashboard.js` | When saving history or calling `SericultureAssistant` without a leaf scan (`leafResult === null`), `FarmerDashboard.js` defaulted `leaf_condition` to `'Healthy'` (`leaf_confidence: 0.95`), recording an unverified healthy scan. Also used falsy `temperature_c ? ...` instead of null check. | Save `'Not Scanned'` (`leaf_confidence: null`) to history, pass `null` to assistant when unscanned, localize `'Not Scanned'`, and guard temperature with explicit `typeof === 'number'` / null checks. |
| **AUD-03** | **MEDIUM** | `src/components/FarmerHistoryCompare.js` | Grid containers on History Compare (`minmax(220px, 1fr)` & `minmax(240px, 1fr)`) lacked `min(100%, ...)`, risking horizontal overflow inside narrow mobile tabs (`375px`). | Update to `minmax(min(100%, 220px), 1fr)` and `minmax(min(100%, 240px), 1fr)`. |
| **AUD-04** | **MEDIUM** | ML / Dataset Readiness (`yield_model.joblib`, `yolo_foliar_disease.pt`, `rearing_capacity.py`) | Legacy RF yield model uses synthetic data (archived); YOLOv8n uses general crop classes (`mAP50: 0.1123`); active silkworm capacity formula is a user-defined heuristic (`is_scientifically_validated: false`). | Keep transparent disclaimers (`is_scientifically_validated: false`, `is_ml_trained: false`) and document honestly across ML & Completion reports; do not fabricate accuracy/data. |
| **AUD-05** | **LOW** | `src/components/AnalysisResults.js`, `ExplanationPanel.js`, `Silkworm.js` | Unreferenced legacy components remain on disk (0 imports across `src/`). | Document cleanly as dormant technical debt without risky deletion. |
| **AUD-06** | **LOW** | `package.json`, Browser Extensions | No ESLint (`lint`) or JS unit-test runner configured in `package.json`; external browser extensions inject `fdprocessedid` pre-hydration in user browser profiles. | Verify Python compilation (`compileall`), full `pytest`, production `next build`, and real Playwright browser verification in clean Chromium/Edge. |
| **AUD-07** | **LOW** | Security & Deployment (`backend/.env`, `main.py`, Nginx/HTTPS) | `PORT=8001` & `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8001` run over local HTTP; production HTTPS reverse proxy (`nginx/`) and `.env` token rotation (`EXPERT_SECRET_KEY`) remain environment setup tasks prior to cloud go-live. | Document clear deployment & security checklist in `SECURITY_AUDIT_REPORT.md` and `DEPLOYMENT_GUIDE.md`. |
