# SILKMITRA AI — Silkworm Rearing Capacity ML Readiness Report

**Status:** `RULE-BASED ENGINE ACTIVE • SUPERVISED ML PENDING REAL FARM CAPACITY DATA` (`is_ml_trained = false`)

---

## 1. Existing Data Inspection Findings

- **Genuine labelled silkworm rearing-capacity training rows available:** **`0`**
- **Existing tabular yield file (`backend/app/data/sample_yield_data.csv`):** Contains `80` synthetic calibration rows targeting `cocoon_yield_kg`, with **zero** silkworm-count ground-truth labels (`actual_healthy_silkworms_reared` or `target_safe_rearing_capacity_silkworms`).
- **Existing archive model (`backend/app/ml/yield_model.joblib`):** Untouched and preserved on disk as a legacy archive artifact; **not** used to generate rearing capacity predictions and **not** overwritten.

Per project policy:
- Zero synthetic farmer records or fabricated silkworm counts were created.
- The backend explicitly exposes `"is_ml_trained": false` and `"calculation_mode": "Scientifically Validated CSB/CSRTI Rule-Based Capacity Engine"` in `calculation_metadata`.

---

## 2. Farmer Data Collection Template Created

To make future supervised ML regression possible on real regional rearing houses without losing legacy harvest data, a dedicated header-only CSV collection template was created at:

- [farmer_rearing_capacity_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_rearing_capacity_collection_template.csv)

**Columns:**
`farm_id, rearing_batch_id, record_date, district, rearing_season, silkworm_breed, rearing_method, available_leaf_kg, rearing_space_sqft, temperature_avg_c, humidity_avg_pct, recommended_dfls, actual_healthy_silkworms_reared, target_safe_rearing_capacity_silkworms, actual_cocoon_harvest_kg, survival_rate_pct, disease_notes, extension_officer_verified`

---

## 3. Future Supervised ML Roadmap (When Real Farm Data Is Collected)

1. **Minimum Dataset Milestones (Engineering Guidelines):**
   - `50–100` extension-verified batches across `>= 10–15` independent farms (`Crossbreed` and `Bivoltine`) for grouped `GroupKFold` linear/Ridge benchmarking against the CSB rule-based baseline.
   - `200–500+` multi-season batches spanning `Summer`, `Monsoon`, `Post-Monsoon`, and `Winter` before evaluating regularized `RandomForest`, `HistGradientBoosting`, or `XGBoost` regressors.
2. **Evaluation Metrics & Guardrails:**
   - Compare every trained ML model directly against the CSB rule-based baseline using grouped `MAE` (silkworms), `RMSE`, `R²`, and biological plausibility bounds (`recommended_silkworms` never exceeding leaf starvation limits or safe peak crowding densities).
3. **Missing Data / Remaining Work for ML Phase:**
   - Collect field-verified batch records across districts (`Ramanagara`, `Kolar`, `Mandya`, `Chikkaballapur`, etc.) documenting survival rate, rearing method (`Shoot Rearing` vs `Tray Rearing`), actual reared population, and extension officer verification.
