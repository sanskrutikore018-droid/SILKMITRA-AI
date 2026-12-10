# SILKMITRA AI — TEST RESULTS REPORT

**Verification Date:** 2026-12-02  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Status:** All executed automated suites passed after the final code edit.

---

## 1. Backend Unit & API Integration Tests (`pytest`)

- **Command Executed:**
  ```powershell
  C:\Program Files\Python314\python.exe -m pytest backend/tests -v
  ```
- **Observed Result:** **`49 passed in 56.08s` (`exit code 0`, `0 failed`, `0 skipped`, `319 warnings`)**
- **Test Modules Covered:**
  - `backend/tests/test_assistant_and_decision.py`
  - `backend/tests/test_climate.py`
  - `backend/tests/test_data_collection.py`
  - `backend/tests/test_health.py`
  - `backend/tests/test_image_upload.py`
  - `backend/tests/test_knowledge_and_history.py`
  - `backend/tests/test_rate_limiting.py`
  - `backend/tests/test_rearing_capacity.py`
  - `backend/tests/test_recommendations.py`
  - `backend/tests/test_yield_prediction.py`
- **Key Assertions Verified:**
  - Exact capacity formula outputs for 50,000, 25,000, and 52,272 worm cases (`1100 kg / 400 sq ft` -> `50000`, `1200 kg / 400 sq ft` -> `50000`, `1100 kg / 500 sq ft` -> `50000`, `550 kg / 400 sq ft` -> `25000`, `1150 kg / 450 sq ft` -> `52272`).
  - Top-level `is_scientifically_validated is False` and `is_ml_trained is False` across capacity and recommendation responses; `leaf_norm_per_dfl_kg is None` and `space_norm_per_dfl_sqft is None` on `/api/v1/recommendations`.
  - Real image upload & SVM+YOLOv8n leaf inference, weather fallback handling, EXIF stripping without Pillow `getdata()` warnings, SQLite history persistence, and per-route rate limits.

---

## 2. Frontend Production Build Check

- **Command Executed:**
  ```powershell
  npm run build
  ```
  (executes `next build --webpack` on Next.js 16.4.6)
- **Observed Result:** **Compiled successfully in `4.8s` (`exit code 0`)**
- **Static Routes Prerendered (`10/10`):**
  - `/`
  - `/_not-found`
  - `/about`
  - `/climate-analysis`
  - `/how-it-works`
  - `/leaf-analysis`
  - `/recommendations`
  - `/robots.txt`
  - `/sitemap.xml`
  - `/yield-prediction`
- **Note on Linting:** `package.json` defines `dev`, `build`, and `start` scripts; no ESLint script (`lint`) is configured in the repository.

---

## 3. Multilingual i18n Key Parity Audit

- **Verification Scope:** `src/lib/translations.js` across `en`, `hi`, `kn`, `mr`.
- **Observed Result:** **`599` translation keys verified per language (`0` missing keys, `0` extra keys)**.
- **Live UI Verification:** Confirmed switching between `English`, `हिंदी`, `ಕನ್ನಡ`, and `मराठी` via Navbar button updates visible labels cleanly without hydration or console errors.

---

## 4. End-to-End Playwright Acceptance Suite (`verify_final_acceptance.mjs`)

- **Target Live Servers:**
  - Backend: `http://127.0.0.1:8001` (`/health`, `/ready`, `/docs` -> HTTP `200`)
  - Frontend: `http://localhost:3000` (`/` -> HTTP `200`)
- **Observed Result:** **`exit code 0`**

### Executed Functional Flows & Test Cases
| Scenario | Route | Verification | Result |
| :--- | :--- | :--- | :--- |
| Health & Readiness | `:8001/health`, `/ready`, `/docs` | All return HTTP `200` | **PASSED** |
| Homepage District Switch | `/` | Switched dropdown to `Mysuru`; verified outgoing `?location=Mysuru` request | **PASSED** |
| Homepage Capacity Prediction | `/` | Input `1150 kg`, `450 sq ft` -> `1` API POST (`/api/v1/rearing-capacity`), `1` primary hero card (`52,272 INDIVIDUAL SILKWORMS`), `0` duplicate `[data-testid="recom-silkworms-value"]`, `RESOURCE BREAKDOWN` shown in `FarmerDashboard` | **PASSED** |
| Footer Navigation Links | `/` | Verified `footer a[href="#about"]` count === `0` | **PASSED** |
| Leaf Upload Workflow | `/leaf-analysis` | Uploaded `SMPL_03ebfe9e15.jpg` -> clicked Remove -> re-selected exact same file -> replaced with invalid `invalid.txt` (asserted validation error) -> re-uploaded `SMPL_03ebfe9e15.jpg` & ran inference -> received `Uncertain / Inconclusive` SVM diagnosis + `2` YOLOv8n ROI boxes | **PASSED** |
| Formula Verification Case A | `/yield-prediction` | `1100 kg`, `400 sq ft` -> `50,000`, `1` POST request | **PASSED** |
| Formula Verification Case B | `/yield-prediction` | `1200 kg`, `400 sq ft` -> `50,000`, `1` POST request | **PASSED** |
| Formula Verification Case C | `/yield-prediction` | `1100 kg`, `500 sq ft` -> `50,000`, `1` POST request | **PASSED** |
| Formula Verification Case D | `/yield-prediction` | `550 kg`, `400 sq ft` -> `25,000`, `1` POST request | **PASSED** |
| Formula Verification Case E | `/yield-prediction` | `1150 kg`, `450 sq ft` -> `52,272`, `1` POST request | **PASSED** |
| Formula Verification Case F | `/yield-prediction` | `1000 kg`, `400 sq ft`, `0°C` -> client validation alert before API call; corrected to `25°C` -> `50,000` | **PASSED** |
| Unified Recommendations Route | `/recommendations` | Verified single capacity output card (`1` primary silkworm hero display) | **PASSED** |
| Multilingual Live Switching | `/yield-prediction` | Switched `हिंदी` -> `ಕನ್ನಡ` -> `मराठी` -> `English` cleanly | **PASSED** |
| Responsive Overflow Audit | `/`, `/yield-prediction`, `/recommendations`, `/leaf-analysis`, `/climate-analysis` | Measured `document.documentElement.scrollWidth <= window.innerWidth` at `375`, `390`, `768`, `1024`, `1280`, `1440` px widths | **PASSED** (`0` overflows across all 30 viewport/route checks) |
| Hydration & Console Integrity | Clean extension-free Chromium | Verified `0` `fdprocessedid` attributes, `0` hydration warnings, `0` console/page errors, `0` unexpected `>= 400` API responses | **PASSED** |
