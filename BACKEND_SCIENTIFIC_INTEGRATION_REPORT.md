# Phase 6: Backend Scientific Integration Report

**Test Execution:** `pytest backend/tests -v` — **`51 passed, 0 failed`** (`17.60s`)  
**Frontend Production Build:** `npm run build` (`next build --webpack`) — **`Succeeded` (9 App Router routes compiled)**  
**Live Server Verification:** FastAPI `http://127.0.0.1:8001/health` (`200 OK`) & Next.js `http://localhost:3000` (`200 OK`)

---

## 1. Scientific Safeguards Integrated into Production Paths

| Integration Point | File(s) Modified | Verified Behaviour | Regression Test |
|---|---|---|---|
| **YOLO General-Crop Label Suppression** | `backend/app/ml/yolo_detector.py`, `src/lib/localizeBackend.js` | Replaces raw PlantDoc crop labels (`Apple Scab Leaf`, `Squash Powdery mildew leaf`, `Tomato ...`) in `detected_boxes[].class_name` and `dominant_lesion` with `"Candidate Foliar ROI"` / `"Candidate Foliar Region (General Plant ROI Model — Stage 1 Only)"`, storing raw class in `raw_proposal_class` for internal audit only. Added EN/HI/KN/MR localization entries. | `test_yolo_detection_in_leaf_analysis`, `test_yolo_no_general_crop_label_leakage` |
| **Chemical-Specific Waiting Periods** | `backend/app/ml/disease_model_loader.py`, `backend/app/ml/disease_svm_meta.json`, `backend/app/services/assistant_service.py`, `src/lib/localizeBackend.js` | Reconciled conflicting waiting periods so `0.1–0.2% Carbendazim` specifies `5–7 days`, `0.2% Mancozeb` specifies `10 days`, and `Carbendazim + 0.01% Plantomycin` specifies `15 days` consistently across `en`, `hi`, `kn`, and `mr`. | `test_disease_advisories_separate_fungicide_waiting_periods`, `test_assistant_multilingual_responses` |
| **CSB Reference Context for Rearing Capacity** | `backend/app/services/rearing_capacity.py` | Preserved user-defined formula `floor(min((leaf_kg/1100)*50000, (space_sqft/400)*50000))` identically (`Test A–F` pass) while appending non-breaking `csb_reference_note` in `calculation_metadata` explaining 100-DFL shoot vs plucked leaf CSB norms and retaining `is_scientifically_validated=False`, `is_ml_trained=False`. | `test_user_defined_formula_cases_a_through_f` (`A–F`), `test_http_endpoints_parity_for_test_a_e_f`, `test_breed_context_does_not_modify_formula` |
| **Confidence Abstention Gate (`< 0.60`)** | `backend/app/ml/disease_model_loader.py` | Verified active `CONFIDENCE_THRESHOLD = 0.60` yields `97.55%` coverage and `98.11%` selective accuracy on held-out Kaggle test split (`n=163`), routing ambiguous samples to `Uncertain / Inconclusive`. | `test_disease_detection_endpoint` |
| **Inactive Archived Yield Regressor** | `backend/app/ml/yield_data_validator.py`, `backend/app/ml/experiments_yield.py` | Legacy synthetic `yield_model.joblib` remains inactive in user capacity workflows until verified real-farm harvests (`>= 30` batches with `data_source` provenance) pass `validate_yield_csv()`. | `test_valid_rearing_capacity_via_legacy_route`, `test_missing_space_rejected_no_silent_inference` |

---

## 2. Preserved API Compatibility Summary
- All existing FastAPI routes (`/health`, `/docs`, `/api/v1/leaf-analysis`, `/api/v1/disease-detection`, `/api/v1/rearing-capacity`, `/api/v1/recommendations`, `/api/v1/yield-prediction`, `/api/v1/climate`, `/api/v1/assistant/chat`, `/api/v1/data-collection/submit`, `/api/v1/farmer/history`) remain backward-compatible with `SilkmitraAi` Next.js components.
