# SILKMITRA AI — Silkworm Rearing Capacity Implementation Report

**Feature Title:** AI-Based Silkworm Rearing Capacity Prediction  
**Primary Farmer Question:** *"How many silkworms should I rear based on my available mulberry leaves, rearing space and silkworm breed?"*  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`

---

## 1. Executive Summary

The existing Cocoon Harvest Yield Prediction workflow inside **SILKMITRA AI** has been transitioned to **AI-Based Silkworm Rearing Capacity Prediction** across the FastAPI backend, Next.js frontend UI, farmer history tracking, and all four supported languages (**English, Hindi, Kannada, Marathi**), while preserving the existing SILKMITRA AI design system, legacy `yield_model.joblib` archive, historical cocoon yield records, and all sibling modules (Leaf Analysis, Climate, Rearing Guidance, Knowledge Base, Assistant, Decision Engine).

---

## 2. Backend Changes Implemented

| File | Change Summary |
| :--- | :--- |
| [rearing_capacity.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py) | New deterministic two-constraint capacity engine computing `leaf_supported_silkworms` and `space_supported_silkworms` from verified CSB/CSRTI Mysuru shoot-rearing coefficients, enforcing `min(leaf, space)`, determining `limiting_resource` (`Mulberry Leaf Availability`, `Rearing Bed Floor Space`, or `Balanced`), generating step-by-step explanations, climate advisories (without uncited multipliers), and scientific limitations. |
| [schemas.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/schemas.py) | Added `RearingCapacityRequest` (requiring positive bounded `mulberry_leaf_quantity_kg <= 10000`, `rearing_space_sqft <= 5000`, and validating supported `silkworm_breed` values via `field_validator`) and `RearingCapacityResponse`; preserved legacy `YieldPredictionRequest` schema definition. |
| [yield_prediction.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/yield_prediction.py) | Converted to a backward-compatible service wrapper delegating `predict_silk_yield()` to `predict_rearing_capacity()` without modifying or deleting `yield_model.joblib` / `yield_model_meta.json`. |
| [main.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/main.py) | Added primary endpoint `POST /api/v1/rearing-capacity`, updated `POST /api/v1/yield-prediction` to return `RearingCapacityResponse`, and added `silkworm_rearing_capacity` status to `/health`. |
| [farmer_history_service.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/farmer_history_service.py) | Added `rearing_capacity_prediction_comparison` (`recommended_silkworms_count`, `limiting_resource`) while strictly keeping legacy `cocoon_yield_kg` isolated under `yield_comparison` (`legacy_archive_only: True`) so historical yield records are never reinterpreted as silkworm counts. |

---

## 3. Frontend & Multilingual Changes Implemented

| File | Change Summary |
| :--- | :--- |
| [api.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/api.js) | Added `fetchRearingCapacity(payload)` hitting `POST /api/v1/rearing-capacity` with structured validation error parsing; kept `fetchYieldPrediction(payload)` as backward-compatible alias. |
| [YieldPrediction.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YieldPrediction.js) | Replaced cocoon harvest yield rendering with **Silkworm Rearing Capacity** display: hero `recommended_silkworms` + `"Silkworms"`, equivalent DFLs, 3-input summary bar, dual constraint cards (Mulberry Leaf Capacity vs. Rearing Bed Space Capacity), highlighted `limiting_resource` badge, step-by-step explanation, optional climate advisory, ML readiness status, and scientific assumptions/limitations. |
| [yield-prediction/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js) | Preserved route `/yield-prediction` with updated title (`Silkworm Rearing Capacity`), heading (`How Many Silkworms Should I Rear?`), validated leaf/floor-space/breed inputs (supporting `Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, and `Bivoltine Double Hybrid (CSR2 x CSR4)`), optional microclimate advisory inputs, and validation alert banner. |
| [page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js) | Updated Section 4 (`#yield-prediction`) heading, supporting copy, validation rules, breed dropdown, submit button, and backend wiring via `fetchRearingCapacity()`. |
| [Navbar.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/Navbar.js), [Footer.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/Footer.js), [SericultureChronicle.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/SericultureChronicle.js), [how-it-works/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/how-it-works/page.js), [about/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/about/page.js) | Updated navigation labels, CTAs, and module summaries to reflect Silkworm Rearing Capacity. |
| [FarmerDashboard.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js), [FarmerHistoryCompare.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerHistoryCompare.js) | Updated Card 4 (`SILKWORM CAPACITY` displaying `recommended_silkworms worms` and `limiting_resource`), saved `recommended_silkworms_count` in session summaries, and rendered legacy archived `cocoon_yield_kg` separately with `(Legacy Yield Archive)`. |
| [translations.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/translations.js) & [localizeBackend.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/localizeBackend.js) | Updated all 64 `yieldSection` keys plus `nav`, `dashboard`, `historySection`, `howItWorks`, `aboutSection`, and `sericultureChronicle` keys across `en`, `hi`, `kn`, `mr`; added full Hindi, Kannada, and Marathi patterns for backend explanation sentences, breed names, limiting factors, climate advisories, and disclaimers. |
