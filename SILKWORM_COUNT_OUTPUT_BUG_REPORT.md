# SILKMITRA AI — Silkworm Count Output Bug Report

**Issue Reported:** With inputs (`Available Mulberry Leaf: 1150 kg`, `Rearing Bed Floor Space: 450 sq ft`, `Silkworm Breed: Crossbreed (PM x CSR2)`), the UI did not display a clean whole-number **`RECOMMENDED NUMBER OF SILKWORMS`** primary answer across the workflow and instead prominently rendered DFL-first / mismatched fields.

---

## 1. Root Causes Identified

1. **`RearingRecommendation.js` & `FarmerDashboard.js` Displayed DFLs as Primary Output:**
   - [RearingRecommendation.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/RearingRecommendation.js) rendered a two-box grid with **`RECOMMENDED BRUSHINGS: 100 DFLs`** as Card 1 and `~45,000` (`estimated_larvae_count`) second, while [FarmerDashboard.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js) Card 3 (`REARING CAPACITY`) also rendered **`100 DFLs`** prominently.
2. **Inconsistent Schema & API Field Names Between Endpoints:**
   - `POST /api/v1/recommendations` ([recommendation.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py)) lacked `recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, and `calculation_explanation`, and computed larvae counts by first flooring to whole DFLs (`int(leaf_kg / leaf_norm) * 450`), causing discrepancies against continuous resource ratios on non-integer DFL inputs (e.g., `1000 kg` leaf -> `38,700` vs `39,130`).
   - `POST /api/v1/rearing-capacity` ([rearing_capacity.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py)) used `recommended_silkworms` / `leaf_supported_silkworms` / `space_supported_silkworms` / `limiting_resource` instead of unified canonical field names (`recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, `breed_used`, `calculation_explanation`).
3. **Stale Predictions Not Cleared After Errors:**
   - [page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js), [yield-prediction/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js), and [recommendations/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js) did not reset `yieldResult` / `recommendationResult` / `capacityResult` to `null` when validation or API requests failed, allowing an older valid number to linger beneath an error alert.

---

## 2. Fixes Applied

- **Unified Backend Contract ([schemas.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/schemas.py), [rearing_capacity.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py), [recommendation.py](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py)):** Both `/api/v1/rearing-capacity` (and `/api/v1/yield-prediction`) and `/api/v1/recommendations` now return exact integer `recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, `breed_used`, and `calculation_explanation` (preserving backward-compatible aliases cleanly).
- **Primary Whole-Number Hero UI ([YieldPrediction.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YieldPrediction.js), [RearingRecommendation.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/RearingRecommendation.js), [FarmerDashboard.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js)):** Prominent centered block displaying `RECOMMENDED NUMBER OF SILKWORMS`, `[ WHOLE NUMBER ]`, `SILKWORMS`, with technical breakdowns (Leaf Capacity, Space Capacity, Limiting Factor, DFL context) relegated below.
- **Error Reset & 4-Language Keys ([page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js), [yield-prediction/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js), [recommendations/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js), [translations.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/translations.js)):** Clears stale predictions whenever validation fails or requests error out; updated labels across EN/HI/KN/MR.
