# SILKMITRA AI — Cocoon Yield Training Readiness Report (Step 2 Final Gate)

**Project:** SILKMITRA AI — Intelligent Sericulture Companion  
**Status Banner:** `DATASET STATUS: NOT READY – ADDITIONAL FARMER DATA REQUIRED`

---

## 1. Final Step 2 Readiness Verdict

- **Was a suitable dataset found?** **No** (only `80` synthetic CSB calibration rows exist in `backend/app/data/sample_yield_data.csv`, plus `99` inference logs in `sessions.json` and leaf-disease vision datasets).
- **Genuine farmer cocoon harvest records available:** **`0`**
- **Records remaining after cleaning:** **`0`**
- **All three required input features available (`available_leaf_kg`, `good_silkworm_count`, `silkworm_breed`)?** **No** (`good_silkworm_count` is missing everywhere; `silkworm_breed` is not preserved cleanly).
- **Actual fresh green cocoon harvest yield (`actual_cocoon_yield_kg`) available?** **No** (`0` genuine weighed harvest records).
- **Ready for ML model training (Step 3)?** **No — `DATASET STATUS: NOT READY – ADDITIONAL FARMER DATA REQUIRED`.**

---

## 2. Step 6 Gap Analysis & Required Farmer Data Collection Plan

### 2.1 Missing Features & Missing Ground Truth
1. **`good_silkworm_count` (100% missing):** Zero records anywhere in the repository capture surviving healthy silkworm count.
2. **`actual_cocoon_yield_kg` (100% missing):** Zero records capture actual farmer-weighed fresh green cocoon harvest weight.
3. **`silkworm_breed` (categorical detail missing):** Legacy synthetic data only stores binary `breed_bivoltine` (`0`/`1`), omitting specific hybrids/races (`Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `CSR2 x CSR4`, `Pure Mysore`, etc.).
4. **`farm_id` & `rearing_batch_id` (100% missing):** Required to group multiple crops per farmer and avoid train/test leakage.

### 2.2 Additional Real Observations Needed
- **Initial Benchmark Prototype:** Collect **`50–100` verified rearing batches across at least `10–15` independent farms** (including both Crossbreed and Bivoltine batches) to support a leak-free `GroupKFold` linear/Ridge baseline.
- **Robust Nonlinear Production ML:** Collect **`200–500+` verified batches** across multiple seasons (`Summer`, `Monsoon`, `Post-Monsoon`, `Winter`), districts, and farm sizes (`25–300+` DFLs) before tuning `RandomForest`, `HistGradientBoosting`, or `XGBoost`.

### 2.3 What Farmers / Field Officers Should Record
Every row in [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv) represents **one completed rearing batch** with:
- **Identifiers & Race:** `farm_id`, `rearing_batch_id`, `harvest_date`, `district`, `rearing_season`, `silkworm_breed`, `dfl_count`.
- **Leaf Fed:** `available_leaf_kg` paired with `leaf_feeding_scope` (e.g., `Full_Rearing_1st_to_5th_Instar` vs `Late_Age_3rd_to_5th_Instar` — keep consistent across the entire dataset).
- **Silkworm Survival Count:** `good_silkworm_count` paired with `silkworm_count_stage` (recommended: `Late_5th_Instar_Pre_Spinning`, excluding diseased/dead/non-spinning worms).
- **Harvest Weight:** `actual_cocoon_yield_kg` (weighed fresh green cocoons).
- **Optional Context (when reliably measured):** `temperature_avg_c`, `humidity_avg_pct`, `mulberry_variety`, `leaf_quality_grade`, `disease_or_mortality_notes`, `data_verified`.

### 2.4 How Actual Cocoon Harvest Should Be Measured
- Weigh **fresh green cocoons** immediately after harvesting from chandrike / mountages (before stifling, sun-drying, or reeling).
- **Exclude** dead, melted, or stained/double defective waste if weighing marketable green cocoons, or document sorting status consistently across all rows.
- Record **total batch harvest weight in kg** (do **not** record scaled "yield per 100 DFLs" estimates or predicted app outputs).

### 2.5 How to Collect Consistent Records Across Breeds and Batches
1. **Standardize the Silkworm Counting Stage & Method:** Because counting tens of thousands of individual larvae manually is impractical, estimate `good_silkworm_count` at **Late 5th Instar / Mountage Transfer** by counting healthy larvae across 3 representative 1 sq. ft. bed quadrats (or 3 sample mountage frames) and multiplying by active bed area (or mountages loaded). Do **not** compute `DFL * 450`, as that erases true rearing survival/mortality variance.
2. **Standardize Breed Vocabulary:** Use exact controlled breed dropdown strings (`Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `CSR2 x CSR4`, `Pure Mysore`, etc.) instead of free-text abbreviations.
3. **Standardize Leaf Weight Scope:** Record total kg of fresh mulberry leaf actually fed for that batch (same instar span across all batches).
4. **Screen Unit Typos at Entry:** Flag batches where `actual_cocoon_yield_kg * 1000 / good_silkworm_count` falls outside ~`0.8–2.6 g/cocoon` for supervisor verification (`data_verified = true/false`) before adding to training files.

---

## 3. Ready-to-Use CSV Collection Template

- **Saved File:** [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv)
- **Header Columns:**
  `farm_id,rearing_batch_id,harvest_date,district,rearing_season,silkworm_breed,dfl_count,available_leaf_kg,leaf_feeding_scope,good_silkworm_count,silkworm_count_stage,actual_cocoon_yield_kg,temperature_avg_c,humidity_avg_pct,mulberry_variety,leaf_quality_grade,disease_or_mortality_notes,data_verified`

---

## 4. Blocking Gate Before Step 3 (ML Model Training & Evaluation)

Per project rules, **Step 3 (Model Training & Evaluation) cannot begin safely** until genuine farmer cocoon harvest data populating [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv) (or an external `.csv`/`.xlsx` dataset containing genuine `available_leaf_kg`, `good_silkworm_count`, `silkworm_breed`, and `actual_cocoon_yield_kg`) is supplied and validated.
