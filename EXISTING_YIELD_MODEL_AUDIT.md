# SILKMITRA AI — Existing Yield Model Audit

**Audit Scope:** Evaluation of `backend/app/ml/yield_model.joblib`, `backend/app/ml/yield_model_meta.json`, and `backend/app/ml/train_yield_model.py`  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`

---

## 1. Existing Model Artifact Specifications

- **Model File:** `backend/app/ml/yield_model.joblib`
- **Metadata File:** `backend/app/ml/yield_model_meta.json`
- **Training Script:** `backend/app/ml/train_yield_model.py`
- **Estimator Type:** `sklearn.ensemble.RandomForestRegressor(n_estimators=100, max_depth=6, random_state=42)`
- **Input Dimensionality:** `n_features_in_ = 6`
- **Exact Input Feature Signature (`feature_names_in_`):**
  1. `mulberry_leaf_quantity_kg`
  2. `rearing_space_sqft`
  3. `leaf_freshness_index`
  4. `temperature_c`
  5. `humidity_pct`
  6. `breed_bivoltine`
- **Training Data:** `backend/app/data/sample_yield_data.csv` (`80` synthetic rows; 80/20 `train_test_split(..., random_state=42)` yielding `64` training rows and `16` held-out test rows).

---

## 2. Verified Model Performance & Comparison

Metrics verified directly via read-only audit execution against `yield_model.joblib` and `sample_yield_data.csv` (matching `yield_model_meta.json`):

### 2.1 Held-Out Test Split (16 Samples)

| Model | Test MAE (kg) | Test RMSE (kg) | Test R² | Selected in Artifact? |
| :--- | :---: | :---: | :---: | :---: |
| **`RandomForestRegressor` (`n_estimators=100, max_depth=6`)** | `5.8223` (`5.82`) | `6.6305` (`6.63`) | `0.9609` | **Yes (Hardcoded)** |
| **`LinearRegression` (Baseline in `train_yield_model.py`)** | `2.62` | `3.60` | `0.9885` | No |

### 2.2 5-Fold Cross-Validation Check (80 Samples)

| Model | 5-Fold CV MAE (kg) |
| :--- | :---: |
| **`RandomForestRegressor`** | `7.255 ± 1.34` |
| **`LinearRegression`** | `2.87 ± 0.521` |

### 2.3 Feature Importances & Linear Coefficients (from `yield_model_meta.json`)
- **Random Forest Feature Importances:**
  - `mulberry_leaf_quantity_kg`: `0.8265`
  - `rearing_space_sqft`: `0.1184`
  - `leaf_freshness_index`: `0.0285`
  - `temperature_c`: `0.0136`
  - `humidity_pct`: `0.0088`
  - `breed_bivoltine`: `0.0042`
- **Linear Regression Coefficients:**
  - `mulberry_leaf_quantity_kg`: `+0.0693`
  - `rearing_space_sqft`: `+0.0064`
  - `leaf_freshness_index`: `+29.0467`
  - `temperature_c`: `-3.4062`
  - `humidity_pct`: `-0.4849`
  - `breed_bivoltine`: `+11.6036`

---

## 3. Critical Flaws & Limitations of the Existing Model

1. **Suboptimal Model Selection in `train_yield_model.py`:**
   - The script trains both `LinearRegression` and `RandomForestRegressor`, yet unconditionally saves `RandomForestRegressor` even though `LinearRegression` has less than half the error on both the held-out test split (`MAE 2.62 kg` vs `5.82 kg`) and 5-fold CV (`MAE 2.87 kg` vs `7.255 kg`).
2. **Inability to Extrapolate (`RandomForestRegressor`):**
   - Tree ensembles predict averages of leaf-node training targets and **cannot extrapolate beyond training bounds**. In `sample_yield_data.csv`, `mulberry_leaf_quantity_kg` spans `450–2000 kg` while `YieldPredictionRequest` accepts up to `10000 kg`. Any farmer entering `3000–10000 kg` of leaf will receive clipped predictions bounded near `~159 kg` (the max training target).
3. **Trained on Synthetic Calibration Rules, Not Farm Biology:**
   - Real sericulture exhibits nonlinear bottlenecks: if a farmer has `2000 kg` of mulberry leaf but only `5,000` healthy silkworms, cocoon yield is strictly capped by silkworm headcount (~8–12 kg), NOT `~140 kg`. Conversely, `100,000` silkworms with `400 kg` of leaf will starve or produce thin shells. The existing model has no biological carrying-capacity mechanism tied to silkworm headcount.
4. **Over-Simplified Breed Encoding:**
   - Binary `breed_bivoltine` collapses all silkworm races into two buckets (`Bivoltine` vs non-Bivoltine) via case-insensitive substring check (`"bivoltine" in breed.lower()`), failing to distinguish specific hybrids (e.g., `PM x CSR2`, `FC1 x FC2`, `CSR2 x CSR4`, `Pure Mysore`, Nistari).
5. **Reported High R² (`0.9609` / `0.9885`) is Misleading for Production Use:**
   - High R² on 16 synthetic test samples reflects consistency with a synthetic benchmark equation, **not** generalization accuracy on real village rearing houses.

---

## 4. Compatibility Verdict with New Input (`Number of Good Silkworms`)

- **Verdict: 100% Incompatible — Full Replacement & Retraining Required.**
- `yield_model.joblib` enforces `n_features_in_ == 6` with exact feature names requiring `rearing_space_sqft` and excluding `good_silkworms_count`.
- There is no mathematically valid adapter, proxy conversion, or feature substitution that converts `Number of Good Silkworms` into `Rearing Bed Floor Space (sq ft)` without introducing severe agronomic error (since stocking density varies by instar, larval mortality, tray/shoot system, and season).
- A brand-new regression model must be trained from scratch once real farmer harvest records containing `(mulberry_leaf_quantity_kg, good_silkworms_count, silkworm_breed, actual_cocoon_harvest_kg)` are collected.
