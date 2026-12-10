# SILKMITRA AI — Cocoon Yield Train/Test Split Report (Step 2)

**Project:** SILKMITRA AI — Intelligent Sericulture Companion  
**Status Banner:** `DATASET STATUS: NOT READY – ADDITIONAL FARMER DATA REQUIRED`

---

## 1. Execution Status: No Split Files Generated

Because **0 genuine farmer cocoon harvest records** exist in the project (`0` records before cleaning, `0` records after cleaning), **no training, validation, or testing datasets were split or saved**.

- **Training set rows:** `0`
- **Validation set rows:** `0`
- **Held-out test set rows:** `0`
- **Independent farms / batches available:** `0 farms / 0 rearing batches`

*(Legacy `backend/app/data/sample_yield_data.csv` has 80 synthetic rows with random 80/20 splitting in `train_yield_model.py` and no `farm_id` or `good_silkworm_count`; it is excluded from the upgraded pipeline.)*

---

## 2. Locked Leak-Free Splitting Protocol (For Real Farmer Data Ingestion)

Once genuine multi-farm records are collected using [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv), splitting must prevent farm-level and batch-level data leakage:

1. **Duplicate & Batch Integrity Check:**
   - Assert unique `rearing_batch_id` (deduplicate only after verifying exact data-entry duplicates vs. legitimately distinct crops on the same farm).
2. **Primary Split — Grouped by `farm_id` (Mandatory):**
   - Use `sklearn.model_selection.GroupShuffleSplit` (`test_size=0.20`, grouped by `farm_id`) to carve out a completely unseen farm holdout test set (`~20%` of farms).
   - Use 5-fold `sklearn.model_selection.GroupKFold(n_splits=5)` grouped by `farm_id` on the remaining `80%` development data for hyperparameter tuning and model comparison.
   - **Why random row-level `train_test_split` is prohibited:** Multiple crops from the same farmer share rearing shed microclimate, mulberry garden soil/variety, and farmer skill; random row splitting puts the same farm in both train and test sets, artificially inflating R² and hiding generalization errors on new farmers.
3. **Secondary Temporal Validation (When `harvest_date` spans multiple seasons/years):**
   - Run an additional chronological check (train earlier seasons -> test newest season) to catch seasonal drift.
4. **Preprocessing Isolation Rule:**
   - All encoders (`OneHotEncoder`), scalers, and optional imputers must be wrapped inside an `sklearn.pipeline.Pipeline` fitted strictly on training folds only.

---

## 3. Minimum Observations Needed for Meaningful Evaluation

| Evaluation Milestone | Recommended Minimum Real Dataset Size (Estimate) | What Can Be Evaluated Meaningfully |
| :--- | :--- | :--- |
| **Minimum Prototype Evaluation** | `50–100` verified rearing batches across **`>= 10–15` independent farms** (covering both `Crossbreed` and `Bivoltine`) | Leak-free `GroupKFold` baseline (`Ridge` / linear with interaction features) with honest out-of-farm MAE and breed sanity checks. |
| **Production-Grade Evaluation** | `200–500+` verified rearing batches across multiple seasons (`Summer`, `Monsoon`, `Post-Monsoon`, `Winter`) and varied farm scales (`25–300+` DFLs) | Safe training and grouped test evaluation of nonlinear models (`RandomForest`, `ExtraTrees`, `HistGradientBoosting`, `XGBoost`), plus breed-stratified MAE and empirical prediction intervals. |

*(Note: The numeric sample thresholds above are standard tabular ML engineering guidelines, not dataset measurements from this repository, since the repository currently holds `0` real farmer harvest rows.)*
