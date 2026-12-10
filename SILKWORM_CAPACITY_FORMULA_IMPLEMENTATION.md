# SILKWORM CAPACITY FORMULA IMPLEMENTATION REPORT

## 1. Active Calculation Rule

SILKMITRA AI now computes maximum silkworm rearing capacity for 1 rearing cycle using the centralized **user-defined calculation rule**:

$$\text{Maximum Worms (1 Cycle)} = \left\lfloor \min\left(\frac{\text{Leaf\_Harvest\_in\_kg}}{1100} \times 50000,\; \frac{\text{Shed\_Area\_in\_sqft}}{400} \times 50000\right) \right\rfloor$$

Specifically:
- `leaf_limited_capacity` = `(leaf_harvest_kg / 1100) * 50000` (floored to integer)
- `space_limited_capacity` = `(shed_area_sqft / 400) * 50000` (floored to integer)
- `recommended_silkworm_count` = `math.floor(min(leaf_limited_ratio, space_limited_ratio))` (returned as a whole integer count of individual silkworms, not DFLs or cocoon yield kg)
- `limiting_factor`: `"Mulberry Leaf Harvest"`, `"Rearing Shed Area"`, or `"Balanced (Leaf & Shed Area Aligned)"`

> **Validation Status Notice:** This formula is a **user-defined calculation rule**. It is **not independently validated with multi-farm field harvest data**, and no synthetic ML regression model was trained (`is_scientifically_validated: false`, `is_ml_trained: false`).

---

## 2. Backend Implementation Changes

1. **Centralized Formula Engine ([`rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py))**
   - Implemented `compute_user_defined_capacity(leaf_harvest_kg, shed_area_sqft=None, breed_label=None)` and wired `predict_rearing_capacity(...)` directly to it.
   - Outputs `recommended_silkworm_count`, `leaf_limited_capacity`, `space_limited_capacity`, `limiting_factor`, `breed_used`, `calculation_explanation`, plus transparent non-validated user-defined rule disclaimers.
   - Preserves `breed_used` in metadata/responses for record context while explicitly noting that breed selection does not alter the active capacity formula.
   - Sets `equivalent_dfls` to `None`.

2. **Rearing Recommendations Integration ([`recommendation.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py))**
   - `generate_rearing_recommendation()` invokes `compute_user_defined_capacity(...)` identically so `/api/v1/recommendations` matches `/api/v1/rearing-capacity` and `/api/v1/yield-prediction` worm-for-worm.
   - Sets `recommended_capacity_dfls` to `None` and synchronizes `estimated_larvae_count` with `recommended_silkworm_count`.

3. **Request/Response Schemas & Validation Bounds ([`schemas.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/schemas.py))**
   - Updated upper bounds on `RearingCapacityRequest` and `RecommendationRequest` (`gt=0, le=100000`) so high-volume inputs (including **Test F: 20,000 kg**) succeed while zero, negative, missing, and out-of-range inputs (`> 100,000`) are rejected with HTTP `422`.
   - Made `equivalent_dfls: Optional[float] = None` in `RearingCapacityResponse`.

4. **Integrated Decision Engine ([`decision_engine.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/decision_engine.py))**
   - Updated dashboard capacity summary extraction to read `recommended_silkworm_count` (`final_worms`) rather than old DFL-based counts.

---

## 3. Frontend & Localization Changes

1. **Result Cards ([`YieldPrediction.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YieldPrediction.js), [`RearingRecommendation.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/RearingRecommendation.js), [`FarmerDashboard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js), [`ExplanationPanel.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/ExplanationPanel.js))**
   - Primary display header set to **`MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)`** showing integer `recommended_silkworm_count` with unit **`SILKWORMS`**.
   - Breakdown cards show `Leaf-Supported Capacity` (`(Leaf kg / 1,100) × 50,000`) and `Space-Supported Capacity` (`(Shed Area sq ft / 400) × 50,000`), limiting resource, calculation explanation, and user-defined formula notice.
   - Removed old `TECHNICAL DFL REFERENCE`, `kg / DFL`, `sq ft / DFL`, and CSB-validated formula claims from the capacity prediction views.
   - Displays breed context along with the note explaining that breed selection does not alter the active calculation.

2. **Input Pages ([`page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js), [`yield-prediction/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js), [`recommendations/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js))**
   - Default inputs set to **`1100` kg** mulberry leaf harvest and **`400` sq ft** rearing shed floor area.
   - Raised validation and HTML `<input max="100000">` bounds to `100,000` (allowing Test F `20,000 kg`), rejecting `<= 0` or `> 100,000`, clearing stale predictions upon validation errors, and preventing duplicate in-flight submissions via ref guards.
   - Replaced legacy DFL examples (`~450 sq ft per 100 DFLs`, `1150 / 450`) with formula baseline descriptions (`1,100 kg` and `400 sq ft`).

3. **Multilingual Translations ([`translations.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/translations.js), [`localizeBackend.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/localizeBackend.js))**
   - Updated `yieldSection`, `recommendationsSection`, and `results` across **English (`en`), Hindi (`hi`), Kannada (`kn`), and Marathi (`mr`)** — 595 keys per language with 0 missing/extra keys.
   - Added exact mappings and regex patterns in `localizeBackend.js` for all calculation explanation lines, breed notes, limiting factors, and disclaimers.
