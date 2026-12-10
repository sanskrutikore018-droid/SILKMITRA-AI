# Phase 4: Yield Data Collection & Validation Report

**Validator Script:** `backend/app/ml/yield_data_validator.py`  
**CSV Collection Template:** `data/templates/real_farm_yield_collection_template.csv`  
**Existing Audit Input:** `backend/app/data/sample_yield_data.csv`

---

## 1. Current Dataset Validation Summary (`validate_yield_csv`)

Running `backend/app/ml/yield_data_validator.py` against `backend/app/data/sample_yield_data.csv` established:

| Check Metric | Observed Result | Status |
|---|---:|---|
| Total Rows | 80 | Verified |
| Required Numeric Columns Present | 7 / 7 | Pass (`mulberry_leaf_quantity_kg`, `rearing_space_sqft`, `leaf_freshness_index`, `temperature_c`, `humidity_pct`, `breed_bivoltine`, `cocoon_yield_kg`) |
| `data_source` Provenance Column Present | `false` | Warning |
| Verified Real-Farm Records (`verified_farmer_record` / `csb_csrti_trial_record`) | **0** | **Not Ready for Real Deployment** |
| Synthetic / Unverified Benchmark Rows | **80** (`44 Crossbreed`, `36 Bivoltine`) | Benchmark Only |
| Physical/Biological Range Errors | 0 | Pass |
| Exact Duplicate Rows | 0 | Pass |
| Leaf-to-Cocoon Conversion Ratio Warnings (`<0.01` or `>0.12`) | 0 | Pass |

---

## 2. Enforced Real-Farm Data Quality Rules (`yield_data_validator.py`)

Before any future yield regression dataset is accepted for production training (`valid_for_real_training == True`), the validator enforces:
1. **Explicit Provenance:** Must include `data_source` in `{"verified_farmer_record", "csb_csrti_trial_record", "synthetic_benchmark", "unverified"}`, and at least `>= 30` verified real-farm rows (ideally `>= 150–300` batches across farms & seasons for stable regression CV).
2. **Physical/Biological Bounds:**
   - `mulberry_leaf_quantity_kg`: `[10.0, 20000.0]`
   - `rearing_space_sqft`: `[10.0, 10000.0]`
   - `leaf_freshness_index`: `[0.0, 1.0]`
   - `temperature_c`: `[10.0, 45.0]`
   - `humidity_pct`: `[20.0, 100.0]`
   - `breed_bivoltine`: `{0, 1}`
   - `cocoon_yield_kg`: `[0.5, 2500.0]`
3. **Biological Plausibility Check:** Flags leaf-to-fresh-green-cocoon conversion ratios outside `[0.01, 0.12]` as outliers for manual SEO review.
4. **Grouped Harvest Integrity:** The CSV template (`data/templates/real_farm_yield_collection_template.csv`) adds `farm_id`, `batch_id`, `dfls_reared`, `rearing_duration_days`, `good_silkworms_count`, `defective_cocoon_kg`, `measurement_method`, and `recorded_by_seo` so multi-batch farms can be evaluated with `GroupKFold` (preventing same-farm leakage).

---

## 3. Collection Requirements Before Production Retraining

To replace the archived benchmark regression model with a scientifically valid cocoon yield predictor, Sericulture Extension Officers (SEOs) and partner farmers must log:
- **DFLs brushed & actual post-3rd-instar survivor count (`good_silkworms_count`)**
- **Weighed mulberry leaf fed (`mulberry_leaf_quantity_kg`)** separated clearly into *plucked leaf* vs *shoot+leaf* basis
- **Measured fresh green cocoon harvest (`cocoon_yield_kg`)** on calibrated digital scales, excluding double/stained cocoons (`defective_cocoon_kg`)
- **Batch rearing shed space, temperature, relative humidity, and breed (`Crossbreed` vs `Bivoltine`)**.
