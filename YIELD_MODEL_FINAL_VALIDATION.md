# Phase 4: Yield Model Final Validation & Deployment Decision

**Status:** **ARCHIVED / EXPERIMENTAL BENCHMARK ONLY (Non-Production)**  
**Validator:** `backend/app/ml/yield_data_validator.py`  
**Benchmarks:** `backend/app/ml/experiments_yield.py` -> `backend/app/ml/yield_experiment_results.json`

---

## 1. Scientific Validation Gate

| Criterion | Result | Pass? |
|---|---|---|
| Verified real-farm harvest records >= 30 | `0` real-farm records (`80` synthetic rows) | **FAIL** |
| Multi-farm `GroupKFold` generalization verified | Cannot verify (`farm_id` / location absent) | **FAIL** |
| Regression model trained cleanly in code | Yes (`Ridge`: Test R² `0.9903`, `CV5 MAE 2.802 kg`; `RF`: Test R² `0.9609`, `CV5 MAE 7.2551 kg`) | Benchmark Only |
| Active rearing capacity calculation preserved | Yes (`rearing_capacity.py` computes user-defined capacity rule independently of archived yield RF) | **PASS** |

## 2. Integration Decision

- The legacy `yield_model.joblib` (Random Forest) remains **archived and inactive** for farmer rearing recommendations (`predict_rearing_capacity` strictly implements the user-defined formula `min((leaf/1100)*50000, (space/400)*50000)` with `is_ml_trained = False`).
- Any future transition from `Ridge`/`SVR` experimental benchmarks to an active yield predictor MUST first pass `yield_data_validator.validate_yield_csv()` with `valid_for_real_training == True` (`real_farm_rows >= 30`, zero range/unit errors, grouped cross-validation across independent farms).
