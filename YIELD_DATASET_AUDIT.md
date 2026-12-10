# SILKMITRA AI — Yield Dataset Audit

**Audit Scope:** Exhaustive Discovery & Inspection of All Datasets (`.csv`, `.xlsx`, `.xls`, `.json`, `.db`)  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`

---

## 1. Inventory of All Datasets Across the Repository

A full repository scan across `data/`, `SILKMITRA_DATA/`, `backend/`, and root directories located the following data assets:

| Asset Path | Format | Size / Rows | Purpose | Contains `good_silkworms_count`? | Contains Actual Cocoon Harvest (`kg`)? | Usable for New Yield Training? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `backend/app/data/sample_yield_data.csv` | CSV | 80 rows × 7 cols | Existing synthetic yield training data | **No** | **No** (synthetic benchmark values) | **No** (missing required feature + synthetic target) |
| `data/metadata/mulberry_master_manifest.csv` & `.json` | CSV / JSON | 1,091 rows × 14 cols | Mulberry leaf image metadata & hashes | **No** | **No** | **No** (leaf pathology vision data only) |
| `SILKMITRA_DATA/02_extracted_datasets/...` (`yolo_plant_disease`, `kaggle_mulberry`, `roboflow_mulberry`) | Images / Labels | 1,091 Kaggle / 1,896 YOLO images | Mulberry foliar disease classification & YOLO object detection | **No** | **No** | **No** (vision datasets only) |
| `SILKMITRA_DATA/04_duplicate_analysis/master_dataset_audit.json` & `exact_duplicates.json` | JSON | Image audit logs | Duplicate image & quality audit | **No** | **No** | **No** |
| `SILKMITRA_DATA/05_license_and_provenance/provenance_record.json` | JSON | Provenance log | Vision dataset licensing & source trace | **No** | **No** | **No** |
| `SILKMITRA_DATA/reports/yolo_training/run_yolov8n/results.csv` | CSV | 3 rows × 15 cols | YOLOv8n training epoch metrics | **No** | **No** | **No** |
| `backend/app/data/collected_samples/manifest.json` & `silkmitra.db` (`collected_samples`) | JSON / SQLite | 36 JSON / 35 DB rows (15 cols) | Field leaf photos & expert disease verification | **No** | **No** | **No** |
| `backend/app/data/farmer_history/sessions.json` & `silkmitra.db` (`farmer_sessions`) | JSON / SQLite | 99 rows | Inference & staging test session logs | **No** | **No** (stores AI-predicted yields only) | **No** (predictions, not harvest ground truth) |
| `backend/app/data/knowledge_base/sericulture_knowledge_sources.json` | JSON | 8 records | Central Silk Board technical bulletins | **No** | **No** | **No** (reference text only) |
| Excel Workbooks (`.xlsx`, `.xls`) | Excel | **0 files found** | N/A | N/A | N/A | N/A |

**Key Inventory Finding:** Zero Excel (`.xlsx` / `.xls`) files exist anywhere in the project, and only **one** tabular yield CSV exists: `backend/app/data/sample_yield_data.csv`.

---

## 2. Deep Inspection of `backend/app/data/sample_yield_data.csv`

### 2.1 Structure & Data Integrity
- **Shape:** `80` rows × `7` columns (81 lines including header)
- **Columns:**
  1. `mulberry_leaf_quantity_kg` (numeric, integer values)
  2. `rearing_space_sqft` (numeric, integer values)
  3. `leaf_freshness_index` (float)
  4. `temperature_c` (float)
  5. `humidity_pct` (float)
  6. `breed_bivoltine` (binary: `0` or `1`)
  7. `cocoon_yield_kg` (float — target)
- **Missing Values:** `0` across all 7 columns.
- **Duplicate Rows:** `0`.
- **Breed Distribution:**
  - `0` (Crossbreed): `44` rows (`55.0%`)
  - `1` (Bivoltine): `36` rows (`45.0%`)

### 2.2 Observed Statistical Distributions
- **`mulberry_leaf_quantity_kg`:** min `450`, median `1175.0`, mean `1182.875`, max `2000`
- **`rearing_space_sqft`:** min `180`, median `500.0`, mean `514.812`, max `880`
- **`leaf_freshness_index`:** min `0.65`, mean `0.844`, max `0.96`
- **`temperature_c`:** min `23.4`, mean `26.314`, max `32.0`
- **`humidity_pct`:** min `50.0`, mean `73.731`, max `87.5`
- **`cocoon_yield_kg`:** min `25.1`, mean `83.308`, max `159.0`

### 2.3 Derived Agronomic & Synthetic Behavior Checks
- **`yield_per_100kg_leaf`:** mean `6.979`, std `0.791`, min `5.200`, max `8.085` kg cocoons per 100 kg leaf.
- **`leaf_per_sqft`:** mean `2.307`, std `0.192`, min `1.895`, max `2.800` (closely clustered around ~2.22 kg/sq ft, i.e., `1000 / 450`).
- **Linearity Check:** 5-fold cross-validation using `LinearRegression` achieves `MAE = 2.87 ± 0.521 kg`, dramatically lower than `RandomForestRegressor` (`MAE = 7.255 ± 1.34 kg`), confirming that `sample_yield_data.csv` follows a smooth, near-linear synthetic calibration formula rather than noisy real-world sericulture harvests.
- **Confirmed Provenance:** `backend/app/ml/yield_model_meta.json` explicitly tags the dataset as:
  - `"data_status": "Synthetic Benchmark Data"`
  - `"dataset_source": "Central Silk Board sericulture benchmarks synthetic calibration dataset"`

---

## 3. Critical Dataset Gaps vs. New Requirement

To train a regression model using `(Available Mulberry Leaf kg, Number of Good Silkworms, Silkworm Breed / Race) -> Fresh Green Cocoon Yield (kg)`, the existing project datasets lack all of the following:

1. **`good_silkworms_count` (ABSENT):** Neither `sample_yield_data.csv`, `sessions.json`, `collected_samples`, nor `silkmitra.db` contains a single recorded count of surviving/good silkworms. (Note: `recommendation.py` estimates larvae count deterministically as `DFLs * 450`, which is an engineering heuristic rather than observed field survival.)
2. **Genuine Farmer Harvest Outcomes (`actual_cocoon_harvest_kg`) (ABSENT):** All 80 rows in `sample_yield_data.csv` are synthetic calibration rows, and all 99 rows in `sessions.json` / `farmer_sessions` store system *predictions*, not weighed farm harvests.
3. **Traceability & Grouping Keys (`farm_id`, `rearing_batch_id`) (ABSENT):** No farm, village, or batch identifiers exist to prevent train/test data leakage across repeat harvests from the same farmer.
4. **Context & Health Metadata (`season`, `mortality` / survival notes) (ABSENT):** Missing from `sample_yield_data.csv`, preventing diagnostics on disease outbreaks, seasonal temperature shocks, or mounting losses.
5. **Sample Volume Insufficient (`80` synthetic rows vs. `0` real rows):** Even if columns matched, 80 synthetic rows cannot support learning real biological variance across farms, seasons, and breeds.

---

## 4. Dataset Audit Conclusion

- **Genuine Farmer Yield Records Found:** `0`
- **Synthetic Benchmark Records Found:** `80` (`backend/app/data/sample_yield_data.csv`)
- **Dataset Readiness for New Requirement:** **0% Real-World Data Readiness — `NOT READY`**
- **Strict Policy Note:** `good_silkworms_count` must **NOT** be backfilled or synthesized from `rearing_space_sqft` or `mulberry_leaf_quantity_kg` if the goal is training on real farmer cocoon harvest outcomes. Real batch-level farmer records must be collected first.
