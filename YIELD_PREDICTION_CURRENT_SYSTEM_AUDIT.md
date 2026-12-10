# SILKMITRA AI — Yield Prediction Current System Audit

**Audit Scope:** Step 1 Read-Only System & Architecture Audit  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Target Requirement:** Upgrade the yield prediction system from `(mulberry_leaf_quantity_kg, rearing_space_sqft, silkworm_breed)` to `(mulberry_leaf_quantity_kg, good_silkworms_count, silkworm_breed) -> Estimated Fresh Green Cocoon Harvest Yield (kg)`.

---

## 1. End-to-End Architecture Overview

The existing yield prediction pipeline spans the Next.js frontend UI, a JSON REST API client, a FastAPI endpoint with Pydantic validation, a backend prediction service, a cached scikit-learn model loader, and a training script.

```
[Frontend Pages]
  ├── src/app/page.js (Integrated Dashboard Form)
  └── src/app/yield-prediction/page.js (Dedicated Yield Route)
        │
        ▼  POST /api/v1/yield-prediction (via src/lib/api.js -> fetchYieldPrediction)
[Backend API & Validation]
  ├── backend/app/main.py -> predict_yield(request: YieldPredictionRequest)
  └── backend/app/schemas.py -> YieldPredictionRequest / YieldPredictionResponse
        │
        ▼
[Prediction Service & ML Artifacts]
  ├── backend/app/services/yield_prediction.py -> predict_silk_yield(request)
  ├── backend/app/ml/model_loader.py -> cached yield_model.joblib + yield_model_meta.json
  └── backend/app/config.py -> artifact & dataset path configuration
        │
        ▼
[UI Rendering]
  └── src/components/YieldPrediction.js
```

---

## 2. Frontend Component & Route Audit

| File | Role | Current Inputs Collected / Sent | Findings & Upgrade Impact |
| :--- | :--- | :--- | :--- |
| `src/app/yield-prediction/page.js` | Standalone yield prediction route | `leafQuantityKg` (default `1150`), `rearingSpaceSqft` (default `450`), `silkwormBreed` (`"Crossbreed (PM x CSR2)"` / `"Bivoltine (FC1 x FC2)"`), `temperatureC` (`25.5`), `humidityPct` (`75.0`), `leaf_freshness_index` (`0.88`) | Has explicit `rearingSpaceSqft` form input; no input field for `Number of Good Silkworms`. Will require UI replacement, multilingual i18n keys (EN/HI/KN/MR), and input validation updates in Step 3+. |
| `src/app/page.js` | Integrated main workflow dashboard | Sends `yieldPayload` with `mulberry_leaf_quantity_kg`, `rearing_space_sqft`, `silkworm_breed`, climate `temperature_c` and `humidity_pct` (from `climateResult`), and `leaf_freshness_index` (derived from leaf coverage or `0.88`) | Also sends `rearing_space_sqft` and lacks `good_silkworms_count`. Must remain synchronized with `/yield-prediction` when schema changes. |
| `src/lib/api.js` | API client helper | `fetchYieldPrediction(payload)` POSTs JSON payload to `/api/v1/yield-prediction` | Transport layer itself is thin; payload keys depend directly on callers (`page.js`, `yield-prediction/page.js`) and backend schema. |
| `src/components/YieldPrediction.js` | Result card display | Renders hero yield (`estimated_cocoon_yield_kg`), statistical range (`yield_range_min_kg` – `yield_range_max_kg`), input basis (`leaf_quantity_kg`, `breed`), held-out MAE/RMSE/R², linear regression baseline comparison, experimental notice, and limitations | Currently displays `leaf_quantity_kg` and `breed` in input basis summary; should later be updated to also display `good_silkworms_count` (and remove stale rearing-space references if any). |

---

## 3. Backend Schema, API, Service, and Configuration Audit

### 3.1 API Route (`backend/app/main.py`)
- Exposes `POST /api/v1/yield-prediction` handled by `predict_yield(request: YieldPredictionRequest)`.
- Delegates directly to `predict_silk_yield(request)` in `backend/app/services/yield_prediction.py`.

### 3.2 Request & Response Schemas (`backend/app/schemas.py`)
- **`YieldPredictionRequest`:**
  - `mulberry_leaf_quantity_kg`: float (`gt=0`, `le=10000`)
  - `rearing_space_sqft`: float (`gt=0`, `le=5000`) — **to be replaced in future upgrade**
  - `leaf_freshness_index`: float (`0.0–1.0`, default `0.85`)
  - `temperature_c`: float (`10–45`, default `25.0`)
  - `humidity_pct`: float (`20–100`, default `75.0`)
  - `silkworm_breed`: str (default `"Crossbreed (PM x CSR2)"`)
  - `rearing_season`: str (default `"General"`)
  - `dfl_count`: `Optional[int]`
- **`YieldPredictionResponse`:**
  - `estimated_cocoon_yield_kg`, `yield_range_min_kg`, `yield_range_max_kg`, `units` (`"kg fresh green cocoons"`), `model_name`, `model_status`, `evaluation_metrics`, `linear_regression_comparison`, `features_used`, `disclaimer`, `limitations`.

### 3.3 Prediction Service (`backend/app/services/yield_prediction.py`)
Key behaviors and architectural discrepancies identified:
1. **Hardcoded Feature Inference (`space_sqft`):** If `rearing_space_sqft` is omitted, the service infers `space_sqft = round(mulberry_leaf_quantity_kg * 0.45, 1)`.
2. **Binary Breed Encoding:** Encodes breed via substring match:
   `breed_bivoltine = 1 if "bivoltine" in (request.silkworm_breed or "").lower() else 0`.
   Any breed string lacking `"bivoltine"` (including Crossbreed, Multivoltine, or custom varieties) collapses silently into `0`.
3. **Misleading `features_used` Metadata (Discrepancy):** `predict_silk_yield()` injects `rearing_season` and `dfl_count` into the returned `features_used` payload even though the trained ML model **does not accept or use either field** (`n_features_in_ == 6`).
4. **Hardcoded Uncertainty Interval:** Computes `yield_range_min_kg` and `yield_range_max_kg` using `± 1.5 * mae`, where `mae` defaults to `5.82` from metadata (a static scalar rather than input-conditional or conformal intervals).

### 3.4 Model Loader & Config (`backend/app/ml/model_loader.py`, `backend/app/config.py`)
- `config.py` centralizes paths to `sample_yield_data.csv`, `yield_model.joblib`, `yield_model_meta.json`, and `silkmitra.db`.
- `model_loader.py` loads and caches `yield_model.joblib` and `yield_model_meta.json` in memory.

### 3.5 Database & Session Persistence (`backend/app/db.py`, `backend/app/data/farmer_history/sessions.json`)
- `silkmitra.db` (SQLite WAL mode) contains `farmer_sessions` (`99 rows`) and `collected_samples` (`35 rows`).
- `farmer_sessions` / `sessions.json` record UI/test inference summaries (`integrated_dashboard`, `staging_validation_session`, `leaf_diagnosis`, `rearing_recommendation`), storing **predicted** `cocoon_yield_kg` / `recommended_dfls`, not ground-truth harvest records.

### 3.6 Automated Tests (`backend/tests/test_yield_prediction.py`)
- Contains 3 unit tests:
  1. `test_valid_yield_prediction`
  2. `test_yield_prediction_inferred_space`
  3. `test_invalid_negative_leaf_quantity`
- Notice that `test_yield_prediction_inferred_space` explicitly validates the `rearing_space_sqft` inference fallback, which will become obsolete once `rearing_space_sqft` is replaced by `good_silkworms_count`.

---

## 4. Summary of Architectural Findings for Step 2+ Planning

1. **Tight Schema Coupling to `rearing_space_sqft`:** Both frontend pages (`page.js`, `yield-prediction/page.js`), Pydantic `YieldPredictionRequest`, `yield_prediction.py`, `yield_model.joblib`, and `test_yield_prediction.py` assume `rearing_space_sqft`.
2. **Phantom Input Reporting:** `rearing_season` and `dfl_count` are accepted by `YieldPredictionRequest` and echoed in `features_used`, creating a misleading impression that the model conditions on them when it actually ignores them.
3. **Zero Support for `Number of Good Silkworms`:** Neither the frontend forms, backend request schemas, prediction service, dataset, nor `.joblib` model currently accept or process `good_silkworms_count`.
4. **Architecture Readiness vs. Data Readiness:** The serving scaffolding (FastAPI endpoint, Pydantic validation, model loader, React result UI) is modular and reusable, so upgrading the serving pipeline is straightforward **once** real farmer harvest records exist to train a valid replacement model.
