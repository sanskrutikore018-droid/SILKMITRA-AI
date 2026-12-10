# SILKMITRA AI — COMPLETE BACKEND CODE AUDIT

**Runtime:** Python 3.14.6, FastAPI, Uvicorn ASGI (`127.0.0.1:8001`)  
**Persistence:** SQLite WAL mode (`backend/app/data/silkmitra.db`) + JSON mirror (`sessions.json`, `manifest.json`)

---

## 1. Backend Modules Audited
- Core & Config: `backend/app/main.py`, `backend/app/config.py`, `backend/app/schemas.py`, `backend/app/db.py`
- Services: `rearing_capacity.py`, `recommendation.py`, `decision_engine.py`, `yield_prediction.py`, `leaf_analysis.py`, `image_service.py`, `climate_service.py`, `data_collection_service.py`, `farmer_history_service.py`, `assistant_service.py`, `knowledge_service.py`
- ML Modules: `disease_model_loader.py`, `yolo_detector.py`, `model_loader.py`, `feature_extractor.py`, `auxiliary_features.py`

---

## 2. Backend Issues Discovered & Resolved

| ID | File(s) | Issue | Severity | Resolution |
| :---: | :--- | :--- | :---: | :--- |
| **B1** | `recommendation.py` | Executed ~200 lines of discarded CSB DFL math (`11.5 kg/DFL`, `0.85` thermal multiplier) alongside `compute_user_defined_capacity`, returning contradictory DFL norms (`leaf_norm_per_dfl_kg: 11.5`). | **High** | Removed obsolete CSB DFL calculations from `recommendation.py`, reused shared `build_climate_advisory(...)`, and set legacy DFL norm fields to `None`. |
| **B2** | `schemas.py`, `rearing_capacity.py`, `recommendation.py` | `is_scientifically_validated` and `is_ml_trained` existed inside nested `calculation_metadata` but were missing at top-level response models across endpoints. | **Medium** | Added `is_scientifically_validated: bool = False` and `is_ml_trained: bool = False` directly to `RearingCapacityResponse` and `RecommendationResponse`. |
| **B3** | `main.py`, `yield_prediction.py` | `/health` advertised `"Validated CSB/CSRTI Rule-Based Engine"`, contradicting `is_scientifically_validated: False`; `main.py` contained unused `YieldPredictionRequest` & `YieldPredictionResponse` imports. | **Medium** | Updated `/health` strings to `"Operational (User-Defined Calculation Rule; Pending Field Validation)"`; wired `/api/v1/yield-prediction` directly to `predict_rearing_capacity`; cleaned unused imports and aligned docstring. |
| **B4** | `data_collection_service.py` | `strip_exif_and_save` called `img.getdata()`/`putdata()`, triggering Pillow 14 deprecation warnings during sample ingestion tests. | **Low** | Replaced with clean RGB `Image.new("RGB", rgb_img.size); clean_img.paste(rgb_img)` copy that strips all EXIF tags cleanly. |

---

## 3. Investigation of Previous Exit Code `1073807364`
- `1073807364` (`0x40010004`, Windows `DBG_TERMINATE_PROCESS`) is **not** an unhandled Python traceback or Uvicorn startup crash.
- It is returned by Windows when a running background process (`uvicorn` or `next dev`) is terminated externally during an OS/editor host restart, session reset, or task cancellation.
- Verified that `uvicorn --app-dir backend app.main:app --host 127.0.0.1 --port 8001` boots cleanly, warms up YOLOv8n + 48-D SVM models on startup, passes `/health` (`200`) and `/ready` (`200`), and passes all 49 `pytest` tests without errors.

---

## 4. Security, Configuration & Exception Handling
- **Secrets Hygiene:** `.env` and `backend/.env` are excluded from Git via `.gitignore`; `config.py` reads environment variables without hardcoding live secrets in application reports; `/expert/verify-sample` enforces `X-Expert-Token` header verification in `production` mode.
- **Global Handlers & Middleware:** Custom `HTTPException` and generic `Exception` handlers return structured `{detail, error: true}` JSON without leaking Python stack traces. Scoped in-memory sliding-window rate limiter isolates endpoint buckets (`rearing_capacity`, `recommendations`, `assistant`, `leaf_analysis`, `climate`, `dashboard_sync`, `default`) and exposes `Retry-After` and `X-RateLimit-*` headers.
- **CORS:** Environment-aware allowlist in `main.py` (`localhost:3000`, `127.0.0.1:3000` in dev; explicit `CORS_ORIGINS` in prod).
