# SILKMITRA AI — Cocoon Yield Feature Engineering Report (Step 2)

**Project:** SILKMITRA AI — Intelligent Sericulture Companion  
**Status Banner:** `DATASET STATUS: NOT READY – ADDITIONAL FARMER DATA REQUIRED`

---

## 1. Feature Preparation Scope & Constraint Compliance

Because **0 genuine farmer records** currently exist in the repository, **no feature matrix has been fitted or materialized on data**. Instead, this report establishes the verified feature engineering contract so Step 3 (Model Training) can execute cleanly once real farmer harvest CSV data is collected via [data/farmer_cocoon_harvest_collection_template.csv](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv).

**Strict Rules Enforced:**
- `rearing_space_sqft` is **completely retired** and must **never** be used as a feature or proxy substitute for `good_silkworm_count`.
- Core feature order and naming are locked as:
  1. `available_leaf_kg` (`float`, `> 0`)
  2. `good_silkworm_count` (`int`, `> 0`)
  3. `silkworm_breed` (`str`, standardized categorical)
- Target variable is locked as:
  - `actual_cocoon_yield_kg` (`float`, `> 0`)

---

## 2. Core & Justified Derived Features Specification

### 2.1 Core Raw Input Features (Mandatory)
| Feature Name | Type | Description | Validation Rule |
| :--- | :--- | :--- | :--- |
| `available_leaf_kg` | Numeric (`float64`) | Total fresh mulberry leaf quantity fed to the batch (consistent rearing scope). | Finite, `> 0` |
| `good_silkworm_count` | Numeric (`int64`) | Field-sampled count of healthy surviving silkworms (standardized stage, e.g., Late 5th Instar / Pre-Spinning). | Finite integer, `> 0` |
| `silkworm_breed` | Categorical (`string`) | Exact grainage race/hybrid name (e.g., `Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `CSR2 x CSR4`, `Pure Mysore`). | Non-empty standardized label |

### 2.2 Justified Agronomic Derived Features (Computed Inside Training Pipeline Only)
To capture biological bottlenecks without leaking target information:
1. **`leaf_per_silkworm_g`** = `(available_leaf_kg * 1000.0) / good_silkworm_count`
   - *Agronomic rationale:* Directly measures nutritional sufficiency per surviving silkworm (detects underfeeding vs. surplus leaf scenarios where leaf quantity alone fails).
2. **`log1p_available_leaf_kg`** = `log1p(available_leaf_kg)` and **`log1p_good_silkworm_count`** = `log1p(good_silkworm_count)`
   - *Modeling rationale:* Stabilizes variance across small family units (~25 DFLs) and large commercial rearings (~300+ DFLs) for linear/Ridge baselines.
3. **Categorical Encoding of `silkworm_breed`:**
   - Replace the legacy substring rule (`"bivoltine" in breed.lower()`) with `sklearn.preprocessing.OneHotEncoder(handle_unknown="ignore", sparse_output=False)` fitted strictly on training folds inside a `ColumnTransformer`.
   - For linear/Ridge models, test breed × `good_silkworm_count` and breed × `available_leaf_kg` interaction terms (because average single-cocoon weight varies systematically by race/hybrid).

### 2.3 Conditional Inclusion of Auxiliary Context Features
Fields present in the collection template (`rearing_season`, `temperature_avg_c`, `humidity_avg_pct`, `mulberry_variety`, `leaf_quality_grade`) will be included in an optional extended feature track **only if** collected records show low missingness (`< 15–20%`, engineering threshold to verify on real data) and cross-validated MAE improves over the 3-input core pipeline. Never inject hardcoded hidden defaults (such as legacy `0.45 * leaf_kg` or undocumented season/DFL echo fields).

---

## 3. Target Variable (`actual_cocoon_yield_kg`) Verification Rules

Before training, every real batch record must pass:
- Confirmed unit: **fresh green cocoon weight (kg)** weighed at harvest (excluding melted/dead cocoons and never dry/stifled shell weight).
- Diagnostic ratio screening (flag for manual review, do not blindly delete): `cocoon_weight_per_good_worm_g = (actual_cocoon_yield_kg * 1000.0) / good_silkworm_count` outside typical biological range (`~0.8–2.6 g/cocoon` depending on race) or `cocoon_per_100kg_leaf` anomalies indicating unit typos (e.g., grams vs. kg).
