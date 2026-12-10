# SILKMITRA AI — Cocoon Yield Prepared Dataset Report (Step 2)

**Project:** SILKMITRA AI — Intelligent Sericulture Companion  
**Status Banner:** `DATASET STATUS: NOT READY – ADDITIONAL FARMER DATA REQUIRED`

---

## 1. Readiness Assessment After Step 1 & Cleaning Inspection

Consistent with the Step 1 audit (`NOT READY`), **no suitable dataset exists in the project** to prepare a training-ready dataset for the new target formulation:

- **Input 1:** `available_leaf_kg` (Available Mulberry Leaf Quantity in kg)
- **Input 2:** `good_silkworm_count` (Number of Good Silkworms)
- **Input 3:** `silkworm_breed` (Silkworm Breed / Race)
- **Target:** `actual_cocoon_yield_kg` (Actual Fresh Green Cocoon Harvest Yield in kg)

Therefore, **no fabricated or synthetic "prepared training dataset" CSV was created.** Instead, a standardized empty collection schema was created at [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv) so real farmer records can be ingested cleanly in the next stage.

---

## 2. Prepared vs. Missing Assessment ("Partially Ready" Breakdown)

| Component | Status | Exact State |
| :--- | :---: | :--- |
| **Schema & Column Contract** | Prepared (Specification Only) | Core columns standardized: `available_leaf_kg`, `good_silkworm_count`, `silkworm_breed`, `actual_cocoon_yield_kg` + `farm_id`, `rearing_batch_id`. |
| **Blank Collection Template CSV** | Created | Saved header-only template at [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv). |
| **Genuine Training Rows (`available_leaf_kg`, `good_silkworm_count`, `silkworm_breed`)** | **Missing (0%)** | `0` genuine records exist across all project files and databases. |
| **Genuine Target Labels (`actual_cocoon_yield_kg`)** | **Missing (0%)** | `0` actual weighed fresh green cocoon harvest records exist (`sample_yield_data.csv` has 80 synthetic rows; `sessions.json` has 99 predicted rows). |
| **Independent Farm & Batch Traceability** | **Missing (0%)** | `0` farm IDs and `0` rearing batch IDs exist. |

---

## 3. Data Quality Verification Results

- **Total genuine records before cleaning:** `0`
- **Total genuine records after cleaning:** `0`
- **Legacy synthetic records found (excluded from training):** `80` (`backend/app/data/sample_yield_data.csv`)
- **All 3 required input features available together?** **No** (`good_silkworm_count` is completely absent everywhere; `silkworm_breed` is collapsed to binary `breed_bivoltine` only in synthetic data).
- **Actual cocoon harvest yield available?** **No** (`0` genuine weighed harvest records).
- **Independent farms / rearing batches available?** **0 farms / 0 batches.**
- **Data source reliability verdict:** Existing yield CSV is explicitly synthetic calibration data (`"Synthetic Benchmark Data"` in `yield_model_meta.json`) and cannot evaluate or train a real farmer cocoon harvest predictor.

---

## 4. Artifact Summary

- **Original datasets overwritten?** **No** (`sample_yield_data.csv` and `silkmitra.db` untouched).
- **Cleaned training dataset created?** **None** (no genuine dataset exists to clean).
- **Blank CSV Data Collection Template saved:** [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv).
