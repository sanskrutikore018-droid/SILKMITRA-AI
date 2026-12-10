# SILKMITRA AI — Cocoon Yield Cleaning Report (Step 2)

**Project:** SILKMITRA AI — Intelligent Sericulture Companion  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Status Banner:** `DATASET STATUS: NOT READY – ADDITIONAL FARMER DATA REQUIRED`

---

## 1. Step 1 Audit Review & Re-Scan Verification

Before performing any cleaning steps, all six Step 1 audit reports were reviewed (`YIELD_PREDICTION_CURRENT_SYSTEM_AUDIT.md`, `YIELD_DATASET_AUDIT.md`, `EXISTING_YIELD_MODEL_AUDIT.md`, `COCOON_YIELD_ML_READINESS_REPORT.md`, `RECOMMENDED_YIELD_MODEL_TRAINING_PLAN.md`, `FARMER_DATA_COLLECTION_TEMPLATE.md`) and a fresh workspace file scan was executed for `.csv`, `.xlsx`, `.xls`, `.parquet`, and `.tsv` assets.

Confirmed file inventory in the repository:
1. `backend/app/data/sample_yield_data.csv` — `80` rows × `7` columns (the **only** tabular yield file in the project).
2. `data/metadata/mulberry_master_manifest.csv` — `1,091` rows × `14` columns (mulberry leaf image metadata only).
3. `SILKMITRA_DATA/reports/yolo_training/run_yolov8n/results.csv` — `3` rows × `15` columns (YOLO training log only).
4. `backend/app/data/farmer_history/sessions.json` (`99` records) & `silkmitra.db` (`farmer_sessions`: `99` rows; `collected_samples`: `35` rows) — system inference/staging logs and leaf photos, containing **zero** harvested cocoon weights or silkworm counts.
5. **Excel workbooks (`.xlsx` / `.xls`):** `0` files found.

---

## 2. Cleaning Inspection of Existing Dataset (`backend/app/data/sample_yield_data.csv`)

Although `sample_yield_data.csv` is structurally clean under its legacy synthetic schema, it fails core eligibility for the upgraded problem:

| Check Performed | Verified Result (`sample_yield_data.csv`) | Cleaning / Eligibility Decision |
| :--- | :--- | :--- |
| **Total rows before cleaning** | `80` synthetic calibration rows (`0` genuine farmer records) | Reject entire dataset for real-world upgraded training (`0` usable records). |
| **Missing values (`NaN` / empty)** | `0` across all 7 existing columns | Existing columns have no nulls, **but** mandatory columns `good_silkworm_count`, `farm_id`, and `rearing_batch_id` are 100% absent. |
| **Duplicate rows** | `0` exact duplicate rows | No duplicate cleanup required in legacy file. |
| **Units & agronomic range checks** | `mulberry_leaf_quantity_kg`: `450–2000` (mean `1182.875`); `rearing_space_sqft`: `180–880` (mean `514.812`); `cocoon_yield_kg`: `25.1–159.0` (mean `83.308`); `yield_per_100kg_leaf`: `5.200–8.085`; `leaf_per_sqft`: `1.895–2.800` | Synthetic near-linear calibration values confirmed by `yield_model_meta.json` (`"data_status": "Synthetic Benchmark Data"`) and 5-fold CV `LinearRegression` `MAE = 2.87 ± 0.521 kg`. |
| **Breed labels** | Binary column `breed_bivoltine`: `44` Crossbreed (`0`), `36` Bivoltine (`1`) | Does not preserve specific breed/hybrid names (`PM x CSR2`, `FC1 x FC2`, `CSR2 x CSR4`, etc.). |
| **Actual cocoon harvest target** | Synthetic calibrated `cocoon_yield_kg` | **Not genuine weighed farmer harvest data.** Must not be treated as `actual_cocoon_yield_kg`. |
| **Farm / batch grouping IDs** | Absent (`0` identifiers) | Impossible to verify independent farms or group batches against train/test leakage. |

---

## 3. Documented Cleaning & Exclusion Decisions

1. **Rejected Synthetic Data Promotion:** `backend/app/data/sample_yield_data.csv` was **not** promoted or saved as a cleaned training dataset because:
   - It lacks `good_silkworm_count` completely.
   - Its target (`cocoon_yield_kg`) is synthetic calibration data rather than real farmer harvest weights.
   - Converting or approximating `good_silkworm_count` from `rearing_space_sqft` or `mulberry_leaf_quantity_kg` is explicitly prohibited and scientifically invalid.
2. **Rejected Prediction History Logs:** All `99` records in `farmer_history/sessions.json` / `farmer_sessions` store model *predictions* from staging/UI runs and were excluded to prevent prediction-feedback circularity.
3. **Preservation of Original Assets:** `backend/app/data/sample_yield_data.csv`, `backend/app/ml/yield_model.joblib`, and `backend/app/ml/yield_model_meta.json` were left completely untouched and unmodified.

---

## 4. Cleaning Summary Counts

- **Total genuine farmer harvest records before cleaning:** `0`
- **Total genuine farmer harvest records after cleaning:** `0`
- **Cleaned training dataset file saved:** **None** (refused to fabricate or mislabel synthetic rows; instead, created a blank header-only CSV collection template at [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv)).
