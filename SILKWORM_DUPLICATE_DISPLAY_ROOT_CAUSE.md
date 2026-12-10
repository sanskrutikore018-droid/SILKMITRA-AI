# SILKWORM DUPLICATE DISPLAY — ROOT CAUSE & RESOLUTION

## 1. Original Problem
When predicting silkworm rearing capacity on the SILKMITRA AI homepage (`/`), the user saw the exact same recommended silkworm count (e.g., `52,272`) displayed twice in large primary hero banners stacked on top of each other, followed by three stacked explanation panels, plus two duplicate KPI cards in the top dashboard summary grid.

---

## 2. Confirmed Root Causes

1. **Duplicate Component Stack on Homepage (`src/app/page.js` lines 956–965 pre-fix):**
   - `handlePredictYieldOnly` concurrently executed two `POST` requests (`fetchRearingCapacity` and `fetchRecommendations`), writing identical calculated capacities into two separate React states: `yieldResult` and `recommendationResult`.
   - Section `#yield-prediction` mounted three result components directly underneath one another:
     1. `<YieldPrediction yieldResult={yieldResult} t={t} />` — rendered primary banner `MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)` + `[52,272]` + Leaf/Space capacities + `calculation_explanation`.
     2. `<RearingRecommendation recommendationResult={recommendationResult} t={t} />` — rendered a second primary banner `MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)` + `[52,272]` + Leaf/Space capacities + `why_this_recommendation` (identical 4 steps).
     3. `<ExplanationPanel recommendationResult={recommendationResult} t={t} />` — rendered the same `why_this_recommendation` steps and limitations a third time.

2. **Duplicate Side-by-Side KPI Cards in `FarmerDashboard` (`src/components/FarmerDashboard.js` lines 272–296 pre-fix):**
   - Quick Metrics Grid Card 3 (`REARING CAPACITY`, reading `recommendationResult.recommended_silkworm_count`) and Card 4 (`SILKWORM CAPACITY`, reading `yieldResult.recommended_silkworm_count`) both displayed `52,272 silkworms` and the exact same `limiting_factor` side-by-side.

3. **Duplicate Explanation on `/recommendations` (`src/app/recommendations/page.js` lines 272–277 pre-fix):**
   - Rendered both `<RearingRecommendation>` (which included `why_this_recommendation` and `limitations`) and `<ExplanationPanel>` (which repeated the same `why_this_recommendation` and `limitations`).

---

## 3. Architectural Resolution

1. **Single Primary Display Owner (`<YieldPrediction />`):**
   - Designated [`YieldPrediction.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YieldPrediction.js) as the single canonical component responsible for rendering:
     - `MAXIMUM RECOMMENDED SILKWORMS (1 CYCLE)`
     - `[52,272]` (`data-testid="recommended-silkworms-value"`)
     - `INDIVIDUAL SILKWORMS` (`data-testid="recommended-silkworms-unit"`)
     - Supporting information only underneath (`Leaf-Supported Capacity`, `Space-Supported Capacity`, `Limiting Factor`, `Explanation of the Recommendation`, `Microclimate Advisory`, `User-Defined Calculation Notice`, and `Assumptions & Limitations`).
2. **Homepage (`src/app/page.js`) Single-Request & Single-Card Flow:**
   - Removed `<RearingRecommendation />` and `<ExplanationPanel />` from `#yield-prediction`, leaving only `<YieldPrediction yieldResult={yieldResult} t={t} />`.
   - Removed the redundant `fetchRecommendations` call from `handlePredictYieldOnly`, sending **1** `POST /api/v1/rearing-capacity` request per prediction submission.
3. **Recommendations Page (`src/app/recommendations/page.js`) Unified Rendering:**
   - Refactored [`RearingRecommendation.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/RearingRecommendation.js) to delegate valid results cleanly to `<YieldPrediction yieldResult={recommendationResult} t={t} />` (only handling missing-input error states separately), and removed `<ExplanationPanel />` from [`recommendations/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js).
4. **Dashboard Grid Deduplication (`src/components/FarmerDashboard.js`):**
   - Kept Card 3 (`REARING CAPACITY`) as the single dashboard recommendation KPI (`52,272 worms` + limiting factor).
   - Repurposed Card 4 into `RESOURCE BREAKDOWN` showing only supporting individual limits (`Leaf: 52,272 • Space: 56,250`) and selected breed context, preventing a second headline count.

---

## 4. Verification Summary
- Playwright verified on `/` that clicking `"Predict Silkworm Rearing Capacity"` emits **1** `/api/v1/rearing-capacity` call (and **0** `/api/v1/recommendations` calls) and renders **exactly 1** `[data-testid="recommended-silkworms-value"]` (`52,272`) and **0** `[data-testid="recom-silkworms-value"]` elements.
- Verified on `/yield-prediction` (Cases **A–F**) and `/recommendations` that **exactly 1** primary silkworm count is rendered per prediction.
