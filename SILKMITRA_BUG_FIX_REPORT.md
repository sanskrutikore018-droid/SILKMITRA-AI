# SILKMITRA AI — BUG FIX REPORT

Every confirmed bug identified during the audit is documented below with root cause, modified file(s), exact correction, test performed, and observed outcome.

---

### Bug 1: Duplicate Primary Silkworm Count & Triple Explanation Stack on `/`
- **Original Problem:** Homepage rendered two large hero banners showing the identical recommended silkworm count plus three stacked explanation panels after one click.
- **Root Cause:** `src/app/page.js` concurrently fetched both `/api/v1/rearing-capacity` and `/api/v1/recommendations` and mounted `<YieldPrediction>`, `<RearingRecommendation>`, and `<ExplanationPanel>` sequentially inside `#yield-prediction`.
- **Files Modified:** [`page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js), [`YieldPrediction.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YieldPrediction.js), [`RearingRecommendation.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/RearingRecommendation.js), [`recommendations/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js).
- **Exact Correction:** Removed `<RearingRecommendation>` & `<ExplanationPanel>` from `page.js` and `recommendations/page.js`; consolidated valid result rendering into `<YieldPrediction>`; switched `handlePredictYieldOnly` to fire 1 `fetchRearingCapacity` call.
- **Test Performed:** Playwright check asserting `trackedRequests.length === 1`, `[data-testid="recommended-silkworms-value"]` count `=== 1`, `[data-testid="recom-silkworms-value"]` count `=== 0` on `/`, `/yield-prediction`, and `/recommendations`.
- **Result:** **PASSED** (`exit code 0`).

### Bug 2: Duplicate KPI Cards Inside `FarmerDashboard`
- **Original Problem:** Card 3 (`REARING CAPACITY`) and Card 4 (`SILKWORM CAPACITY`) displayed identical worm counts side-by-side.
- **Root Cause:** Both `recommendationResult` and `yieldResult` were mapped to separate primary KPI cards in [`FarmerDashboard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js).
- **File Modified:** [`FarmerDashboard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js).
- **Exact Correction:** Consolidated Card 3 to read `yieldResult || recommendationResult` as the single primary summary; repurposed Card 4 into `RESOURCE BREAKDOWN` (`Leaf: ... • Space: ...`).
- **Test Performed:** Playwright verified `RESOURCE BREAKDOWN` renders on `/` with zero duplicate KPI counts.
- **Result:** **PASSED**.

### Bug 3: Stale Closure on Homepage District Selector
- **Original Problem:** Selecting a different district in the homepage climate dropdown (`e.g. Ramanagara -> Mysuru`) queried Open-Meteo for the previously selected district instead of the newly selected one.
- **Root Cause:** `src/app/page.js` `<select onChange>` called `handleFetchClimate()` synchronously after `setLocationName(e.target.value)` and `setGpsCoords(null)`, so `handleFetchClimate` read stale React closure values.
- **File Modified:** [`page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js).
- **Exact Correction:** Refactored `handleFetchClimate({ coords = null, locationOverride = null, clearGps = false } = {})` and passed `{ locationOverride: newLoc, clearGps: true }` from `onChange` and `{ coords: { lat, lon } }` from `handleDetectGPS`.
- **Test Performed:** Playwright selected `Mysuru` on `/` and verified the outgoing network request matched `location=Mysuru`.
- **Result:** **PASSED**.

### Bug 4: Stale Predictions Visible After Editing Inputs or Failed Validation
- **Original Problem:** Changing mulberry leaf, shed area, breed, or temperature left previous prediction cards displayed until re-submitted, and invalid/empty states could retain old results.
- **Root Cause:** Form input `onChange` handlers updated input state without clearing previous prediction results or error banners, and submit handlers did not reset old state prior to async/validation steps.
- **Files Modified:** [`page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js), [`yield-prediction/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js), [`recommendations/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js).
- **Exact Correction:** Cleared prediction result and error state on every input `onChange` and at the beginning of each submit handler.
- **Test Performed:** Playwright edited inputs on `/` and `/yield-prediction` (Cases B–F) and confirmed `[data-testid="recommended-silkworms-value"]` count dropped to `0` immediately upon edit and on invalid submissions.
- **Result:** **PASSED**.

### Bug 5: Space-Limiting Badge Misdetection When `limiting_resource_code` Absent
- **Original Problem:** In `YieldPrediction.js`, `isSpaceLimited` checked only `limitingText.toLowerCase().includes('space')`, missing `"Rearing Shed Area"` returned by `/api/v1/recommendations`.
- **Root Cause:** Legacy keyword `'space'` did not match new factor string `"Rearing Shed Area"`.
- **File Modified:** [`YieldPrediction.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YieldPrediction.js).
- **Exact Correction:** Extended `isSpaceLimited` check to `(lowerLimiting.includes('space') || lowerLimiting.includes('area') || lowerLimiting.includes('shed'))` while ignoring `'aligned'`.
- **Test Performed:** Verified with Test B / Test F space-limited cases (`400 sq ft`) across `test_recommendations.py` and Playwright UI tests.
- **Result:** **PASSED**.

### Bug 6: Falsy Zero Temperature Bug (`parseFloat("0") || 25.0`)
- **Original Problem:** Entering `0°C` on `/yield-prediction` or `/recommendations` silently defaulted to `25.0°C` instead of triggering temperature range validation (`10°C–45°C`).
- **Root Cause:** `parseFloat(temperatureC) || 25.0` treated `0` as falsy in JS.
- **Files Modified:** [`yield-prediction/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js), [`recommendations/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js).
- **Exact Correction:** Parsed with explicit `!== '' && !== null` + `Number.isFinite(...)` validation enforcing `10–45°C` and `20–100%` RH, adding `invalidTemperature` and `invalidHumidity` keys in 4 languages.
- **Test Performed:** Playwright entered `0` into temperature on `/yield-prediction` and verified localized `[role="alert"]` appeared and stale results cleared.
- **Result:** **PASSED**.

### Bug 7: Obsolete CSB/DFL Computations & Inconsistent Validation Metadata in Backend
- **Original Problem:** `recommendation.py` still computed discarded CSB `11.5 kg/DFL` / `4.5 sq ft/DFL` norms and returned contradictory fields alongside the user-defined formula; `/health` and `schemas.py` lacked consistent top-level `is_scientifically_validated` / `is_ml_trained` fields.
- **Root Cause:** Incremental edits left the old DFL math block active in `recommendation.py` and omitted top-level boolean flags from response schemas.
- **Files Modified:** [`schemas.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/schemas.py), [`rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py), [`recommendation.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py), [`main.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/main.py).
- **Exact Correction:** Removed obsolete CSB DFL math in `recommendation.py`, extracted shared `build_climate_advisory(...)` helper into `rearing_capacity.py`, added top-level `is_scientifically_validated: bool = False` and `is_ml_trained: bool = False` on both `RearingCapacityResponse` and `RecommendationResponse`, set `leaf_norm_per_dfl_kg=None` / `space_norm_per_dfl_sqft=None`, and updated `/health` descriptions.
- **Test Performed:** Full `pytest backend/tests -v` (`test_rearing_capacity.py`, `test_recommendations.py`, `test_yield_prediction.py`, `test_health.py`).
- **Result:** **49 passed, 0 failed**.

### Bug 8: Stale `stateKey`, Hardcoded `100` DFL Fallback & Missing Unmount Guards
- **Original Problem:** `FarmerDashboard.js` tracked deprecated `recommended_capacity_dfls` in `stateKey` and saved hardcoded `100` DFLs into session history/assistant context; `leaf-analysis/page.js` and `climate-analysis/page.js` lacked unmount guards on `checkBackendHealth`.
- **Root Cause:** Legacy DFL properties remained in `FarmerDashboard.js`; `useEffect` health checks lacked cleanup flags.
- **Files Modified:** [`FarmerDashboard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js), [`leaf-analysis/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/leaf-analysis/page.js), [`climate-analysis/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/climate-analysis/page.js).
- **Exact Correction:** Updated `stateKey` to `recommended_silkworm_count` + `limiting_factor`, set `recommended_dfls: null`, passed `recommended_silkworm_count` to `SericultureAssistant`, and added `let active = true; return () => { active = false; };` guards.
- **Test Performed:** Playwright homepage dashboard workflow + error-free navigation across routes.
- **Result:** **PASSED**.

### Bug 9: Stale Unit Label & Machine Learning / CSB Copy Mismatches
- **Original Problem:** Capacity banner displayed `SILKWORMS` instead of explicit `INDIVIDUAL SILKWORMS`, FeatureCards showed `"Scikit-Learn ML"`, and FarmerHistoryCompare referenced `"CSB Rearing Capacity Engine"`.
- **Root Cause:** Residual copy from earlier ML demonstration and CSB DFL revisions.
- **Files Modified:** [`translations.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/translations.js), [`localizeBackend.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/localizeBackend.js), [`FeatureCards.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FeatureCards.js), [`FarmerHistoryCompare.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerHistoryCompare.js).
- **Exact Correction:** Updated `silkwormsUnit` to `INDIVIDUAL SILKWORMS` (and HI/KN/MR equivalents), aligned labels across all 599 keys per language, and added `build_climate_advisory` localizations.
- **Test Performed:** Node translation parity audit (`599` keys across EN/HI/KN/MR, `0` missing/extra) + Playwright 4-language live verification.
- **Result:** **PASSED**.

### Bug 10: Leaf Image Upload Re-Select Block & `ImagePreview` Validation Bypass
- **Original Problem:** After removing a leaf image, re-selecting the exact same file did nothing; clicking Change inside `ImagePreview` allowed non-image files (e.g., `.txt`) without running frontend type/size checks; object URLs persisted until page unload.
- **Root Cause:** Missing `e.target.value = ''` reset in file `onChange` handlers; `ImagePreview` lacked `validateLeafImageFile`; parent pages lacked unmount URL revocation cleanup.
- **Files Modified:** [`ImageUpload.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/ImageUpload.js), [`ImagePreview.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/ImagePreview.js), [`page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js), [`leaf-analysis/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/leaf-analysis/page.js).
- **Exact Correction:** Exported shared `validateLeafImageFile(file, t)` from `ImageUpload.js`, enforced it in `ImagePreview.js` with `onReplace(file, validationError)`, reset `e.target.value = ''` in both inputs, and added `URL.revokeObjectURL` unmount cleanup.
- **Test Performed:** Playwright `/leaf-analysis` test: uploaded `SMPL_03ebfe9e15.jpg`, removed image, re-selected exact same file, replaced with invalid `invalid.txt` (asserted validation error), then ran genuine SVM + YOLOv8 inference.
- **Result:** **PASSED**.

### Bug 11: Unchecked `.toFixed()` Formatting in `ClimateCard`
- **Original Problem:** Null or non-numeric climate metrics could throw runtime `TypeError: ...toFixed is not a function`.
- **Root Cause:** `ClimateCard.js` called `.toFixed()` directly without verifying numeric types.
- **File Modified:** [`ClimateCard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/ClimateCard.js).
- **Exact Correction:** Added `typeof ... === 'number'` guards on `temperature_c`, `relative_humidity_pct`, and `wind_speed_kmh` with `'--'` fallback.
- **Test Performed:** `next build --webpack` + Playwright climate fetch checks on `/` and `/climate-analysis`.
- **Result:** **PASSED**.

### Bug 12: Broken `#about` / `#contact` & Subpage Anchors in `Footer`
- **Original Problem:** Footer links referenced non-existent `#about` and `#contact` IDs and failed to resolve `/` section anchors when clicked from subpages like `/leaf-analysis`.
- **Root Cause:** Static `#...` strings lacked route-aware `/` prefixing (`usePathname()`) and used outdated section IDs.
- **File Modified:** [`Footer.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/Footer.js).
- **Exact Correction:** Used `usePathname()` to map hash anchors (`isHome ? '#section' : '/#section'`), replaced `#about` -> `#our-story` and `#contact` -> `#footer-contact`, and aligned ML badge copy to `"Scikit-Learn SVM & YOLOv8"`.
- **Test Performed:** Playwright asserted `footer a[href="#about"]` count `=== 0` across checked pages.
- **Result:** **PASSED**.

### Bug 13: Mobile Grid Overflow Risk on Narrow (`375px`) Viewports & Missing Unmount Guards
- **Original Problem:** Hardcoded `minmax(Xpx, 1fr)` CSS grid rules risked horizontal scroll on narrow mobile viewports; `about/page.js`, `how-it-works/page.js`, `leaf-analysis/page.js`, and `climate-analysis/page.js` lacked unmount guards for async health checks.
- **Root Cause:** Fixed pixel grid lower bounds and unguarded `checkBackendHealth().then(...)` calls.
- **Files Modified:** [`ClimateCard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/ClimateCard.js), [`YoloVisualization.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/YoloVisualization.js), [`FeatureCards.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FeatureCards.js), [`HowItWorks.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/HowItWorks.js), [`FarmerDashboard.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js), [`Footer.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/Footer.js), [`about/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/about/page.js), [`how-it-works/page.js`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/how-it-works/page.js).
- **Exact Correction:** Updated grid `minmax` expressions to `minmax(min(100%, Xpx), 1fr)` and added `active` cleanup flags inside `useEffect` health checks.
- **Test Performed:** Playwright responsive viewport check (`375px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`) across `/`, `/yield-prediction`, `/recommendations`, `/leaf-analysis`, and `/climate-analysis` — `0` horizontal overflow everywhere.
- **Result:** **PASSED**.

### Bug 14: Pillow `getdata()` Deprecation Warning During Sample EXIF Stripping
- **Original Problem:** `pytest` flagged a Pillow deprecation warning on `img.getdata()` / `putdata()` inside `strip_exif_and_save`.
- **Root Cause:** Deprecated Pillow pixel-list methods used to clear EXIF metadata from uploaded farmer leaf photos.
- **File Modified:** [`data_collection_service.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/data_collection_service.py).
- **Exact Correction:** Replaced `getdata()`/`putdata()` with `rgb_img = img.convert("RGB"); clean_img = Image.new("RGB", rgb_img.size); clean_img.paste(rgb_img)`.
- **Test Performed:** `pytest backend/tests -v` (`49 passed`, zero `getdata` deprecation warnings).
- **Result:** **PASSED**.

### Bug 15: Dead Code & Leftover Backup Clutter (`AnalysisResults.js`, `ExplanationPanel.js`, 32 `.bak`/`.bak2` files)
- **Original Problem:** Unreferenced `AnalysisResults.js` and `ExplanationPanel.js` plus 32 `.bak`/`.bak2` backup copies littered `src/` and `backend/`.
- **Root Cause:** Prior iterative edits saved `.bak` snapshots and left superseded UI components behind.
- **Cleanup Applied:** Deleted `src/components/AnalysisResults.js`, `src/components/ExplanationPanel.js`, and all 32 `.bak`/`.bak2` files after confirming zero active imports/references.
- **Test Performed:** Full `pytest backend/tests -v`, `npm run build` (`next build --webpack`), and Playwright `verify_final_acceptance.mjs` after cleanup.
- **Result:** **PASSED**.
