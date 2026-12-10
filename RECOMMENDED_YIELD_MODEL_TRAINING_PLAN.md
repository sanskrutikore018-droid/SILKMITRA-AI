# SILKMITRA AI — Recommended Yield Model Training Plan (Step 2+ Blueprint)

**Purpose:** Define the rigorous ML methodology, feature engineering, validation strategy, model selection criteria, and biological sanity checks to execute once real farmer cocoon harvest data is supplied.

---

## 1. Problem Formulation

- **Task Type:** Supervised Tabular Regression
- **Primary Target (`y`):** `actual_cocoon_harvest_kg` (Fresh green cocoon harvest weight in kg)
- **Primary Core Inputs (per User Requirement):**
  1. `mulberry_leaf_quantity_kg` (float, > 0)
  2. `good_silkworms_count` (int, > 0)
  3. `silkworm_breed` (categorical, e.g., `Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `CSR2 x CSR4`, etc.)
- **Optional Auxiliary Inputs (only if consistently populated in collected farmer data and supported in UI):**
  - `temperature_c`, `humidity_pct`, `rearing_season`, `leaf_freshness_index` / leaf quality score.
  - **Rule:** If climate or optional variables have high missingness in farmer logs or are not passed in minimal API calls, train a clean **3-input core pipeline** (or provide explicit missing-value handling / separate model tier) rather than guessing hidden defaults like `0.45 * leaf_kg`.

---

## 2. Domain-Informed Feature Engineering (Biological & Agronomic)

In sericulture, cocoon yield is governed by a **dual biological bottleneck**:
1. You cannot harvest more cocoons than the **number of healthy silkworms spinning** (`~1.4–2.2 g` per fresh cocoon depending on race/breed -> theoretical ceiling `good_silkworms_count * max_single_cocoon_weight_kg`).
2. Larvae cannot produce normal cocoon shell mass without sufficient **mulberry leaf intake** (`leaf_per_worm_g = (mulberry_leaf_quantity_kg * 1000) / good_silkworms_count`, typically requiring ~18–25 g+ fresh leaf per larva across late/full rearing depending on race/instar basis).

Therefore, besides raw inputs, Step 2 feature engineering should test:
- `leaf_per_silkworm_g = (mulberry_leaf_quantity_kg * 1000.0) / good_silkworms_count`
- `log1p(mulberry_leaf_quantity_kg)` and `log1p(good_silkworms_count)` (helpful for linear/regularized models covering both small 50-DFL and large 300-DFL farms)
- `breed` encoding via `OneHotEncoder(handle_unknown="ignore")` inside a scikit-learn `ColumnTransformer` (replacing fragile substring `"bivoltine" in breed.lower()` logic)
- Breed × `good_silkworms_count` and Breed × `mulberry_leaf_quantity_kg` interaction terms (critical for linear/Ridge models, because Bivoltine single-cocoon weight is typically higher than Multivoltine/Crossbreed).

---

## 3. Candidate Regression Models & Dataset-Size Guidelines

*(Model recommendations below reflect standard tabular ML engineering principles and should be benchmarked empirically on the actual collected dataset during Step 2.)*

| Candidate Model | Strengths for This Task | Weaknesses / Risks | Recommended Sample Size Threshold |
| :--- | :--- | :--- | :--- |
| **Linear Regression / Ridge Regression (`sklearn.linear_model.Ridge`)** (with interaction + ratio features) | Strong baseline; extrapolates smoothly to larger farm sizes; interpretable coefficients; low variance on small datasets. | Cannot capture complex nonlinear starvation/overcrowding curves unless engineered explicitly. | **`n >= 30–100` clean real batches** (Mandatory baseline) |
| **Random Forest Regressor** | Captures nonlinear leaf-vs-silkworm thresholds without manual binning; robust to outliers. | **Cannot extrapolate** beyond max seen training `good_silkworms_count` / `mulberry_leaf_quantity_kg`; overfits if `n < 150`. | **`n >= 150–200+` real batches** |
| **Extra Trees Regressor** | Lower variance than standard RF on moderately noisy agricultural records; handles interactions well. | Same tree-extrapolation limitation outside observed farm scale. | **`n >= 150–200+` real batches** |
| **Gradient Boosting Regressor (`HistGradientBoostingRegressor` / `GradientBoostingRegressor`)** | Often highest accuracy on mixed numerical + encoded categorical farm tables; handles missing optional features natively (`HistGBR`). | High overfitting risk on small datasets (`n < 150`); requires careful regularization (`max_depth=2..4`, `min_samples_leaf=10..20`); does not extrapolate linearly. | **`n >= 200–300+` real batches** |
| **XGBoost Regressor** | Strong regularization, monotonicity constraints possible (e.g., yield non-decreasing with healthy silkworms up to leaf limit), fast tuning. | Extra dependency; prone to memorization on tiny datasets (`n < 200`). | **`n >= 200–500+` real batches** |

**Model Selection Rule for Step 2:**
- Always train `Ridge` (with interaction features) as the benchmark baseline alongside tree/boosting candidates inside a unified `sklearn.pipeline.Pipeline` (`ColumnTransformer` + model).
- **Select the winning model purely by cross-validated error and biological extrapolation tests** — never hardcode Random Forest as `train_yield_model.py` currently does.
- If `n < 150` real records at first collection milestone, prefer regularized linear/Ridge (or piecewise/monotonic hybrid) to preserve safe scaling across farm sizes.

---

## 4. Leak-Free Validation & Evaluation Protocol

### 4.1 Splitting Strategy (Anti-Leakage)
- **Do NOT use random row-level `train_test_split` if farmers contribute multiple batches.**
- Use **`GroupShuffleSplit`** (80/20 holdout) and **`GroupKFold` (`k=5`)** grouped by **`farm_id`** (and distinct `rearing_batch_id`), ensuring all batches from a test farm remain unseen during training.
- If temporal seasons exist across years, also verify a **temporal split** (train earlier seasons -> test latest season).

### 4.2 Quantitative Evaluation Metrics
1. **MAE (kg)** — Primary farmer-facing metric (average absolute cocoon weight error in kg).
2. **RMSE (kg)** — Penalizes large misses on high-volume batches.
3. **MAPE (%) / MedAE (kg)** — Measures relative percentage accuracy across small vs. large DFL farms.
4. **R²** — Reported on grouped out-of-fold predictions alongside baseline dummy / mean predictor comparison.
5. **Stratified Error Breakdown:** Evaluate MAE separately per `silkworm_breed` and farm scale quartile.

### 4.3 Mandatory Biological Sanity & Stress Tests
Before any trained model is promoted to `yield_model.joblib`, it must pass automated physical sanity checks:
- **Zero/Near-Zero Floor Check:** Very low `good_silkworms_count` cannot yield commercial cocoon tonnage even with huge leaf supply (`yield / good_silkworms_count <= physical upper cocoon weight ceiling`, e.g. strictly bounded per breed).
- **Starvation/Leaf-Cap Check:** Very low `mulberry_leaf_quantity_kg` cannot produce excess yield even with high `good_silkworms_count`.
- **Monotonicity Sanity Check:** Increasing `good_silkworms_count` (holding leaf sufficient) or increasing `mulberry_leaf_quantity_kg` (holding worms sufficient) should not cause erratic downward jumps.
- **Scale Extrapolation Check:** Verify reasonable predictions for both small rearers (~25 DFLs / ~10,000 worms) and large commercial units (~300+ DFLs / ~120,000+ worms).

---

## 5. Proposed Step 2–4 Execution Roadmap (Upon Approval & Real Data Delivery)

1. **Step 2A — Data Ingestion & QA Script:** Validate collected CSV/Excel against schema rules (range checks, unit verification, duplicate `rearing_batch_id` detection, outlier review).
2. **Step 2B — Feature & Benchmark Experimentation:** Run `GroupKFold` benchmarks (`Ridge` vs `RandomForest` vs `ExtraTrees` vs `HistGradientBoosting` / `XGBoost`), compute residual plots, and calculate empirical conformal/quantile prediction intervals instead of hardcoded `1.5 * 5.82`.
3. **Step 2C — Artifact Serialization & Versioning:** Save full `Pipeline` (`preprocessor + estimator`) to `yield_model.joblib` and full schema/metrics/feature-contract to `yield_model_meta.json` (plus preserve backup of previous files).
4. **Step 3 — Backend & Schema Upgrade:** Update `YieldPredictionRequest`, `predict_silk_yield()` (removing `space_was_inferred` and phantom `rearing_season`/`dfl_count` reporting unless truly modeled), and rewrite `test_yield_prediction.py`.
5. **Step 4 — Frontend & Multilingual UI Upgrade:** Replace floor-space input with `Number of Good Silkworms` in `src/app/yield-prediction/page.js`, `src/app/page.js`, `src/components/YieldPrediction.js`, and all 4 language translation bundles (EN/HI/KN/MR), followed by end-to-end Playwright/API verification.
