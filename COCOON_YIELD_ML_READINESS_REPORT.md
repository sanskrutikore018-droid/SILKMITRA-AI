# SILKMITRA AI — Cocoon Yield ML Readiness Report

**Report Purpose:** Go / No-Go Readiness Assessment for Training the New Yield Prediction Model  
**Target Formulation:** `(Available Mulberry Leaf kg, Number of Good Silkworms, Silkworm Breed / Race) -> Estimated Fresh Green Cocoon Harvest Yield (kg)`

---

## 1. Overall Readiness Verdict

> **ML TRAINING READINESS STATUS: `NOT READY`**

While the existing application has a working FastAPI serving shell, Pydantic validation, React UI, and model-loading structure, **the project cannot begin training the requested ML regression model yet** because **zero genuine farmer cocoon harvest records** and **zero records containing `Number of Good Silkworms`** exist anywhere in the codebase or data directories.

---

## 2. Readiness Breakdown: Data vs. Architecture

| Dimension | Readiness Score | Current State | Blocking Gaps |
| :--- | :---: | :--- | :--- |
| **Real-World Farmer Harvest Data** | **0%** | 0 genuine harvest records (`sample_yield_data.csv` has 80 synthetic CSB benchmark rows; `sessions.json` has 99 predicted test logs). | Need real batch records with `actual_cocoon_harvest_kg`. |
| **Required Input Coverage (`Number of Good Silkworms`)** | **0%** | Completely absent across all CSV, JSON, and SQLite tables. | Need field-counted `good_silkworms_count` (at 4th/5th instar or mounting stage). |
| **Existing Trained Model Compatibility** | **0%** | `yield_model.joblib` requires 6 features including `rearing_space_sqft`; cannot accept `good_silkworms_count`. | Requires full retraining on the new schema once data is collected. |
| **Serving & UI Infrastructure** | **~35–40%** (est.) | FastAPI `POST /api/v1/yield-prediction`, `YieldPrediction.js`, `/yield-prediction`, and integrated dashboard already function cleanly. | Must update schemas, UI forms, i18n strings (4 languages), service logic, and tests after model training. |

*(Note: The `~35–40%` serving infrastructure readiness figure is an engineering readiness estimate based on inspected files; the `0%` real-world dataset and feature-coverage figures are strictly verified counts.)*

---

## 3. Mandatory Missing Fields Required Before Training

To proceed to **Step 2 (Dataset Preparation & Model Training)** safely, the dataset must contain:
1. **`mulberry_leaf_quantity_kg`** — actual total leaf weight fed during rearing (or validated batch feed weight in kg).
2. **`good_silkworms_count`** — actual count/estimate of healthy surviving silkworms (ideally standardized at 5th instar / spinning mountage entry so mortality prior to spinning is already captured).
3. **`silkworm_breed`** — explicit, standardized race/hybrid category (e.g., `Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `CSR2 x CSR4`, etc.).
4. **`actual_cocoon_harvest_kg`** — ground-truth weighed fresh green cocoon harvest at harvest (NOT AI-predicted values, NOT dry shell weight unless explicitly labeled separately).
5. **`farm_id` & `rearing_batch_id`** — unique identifiers required for leak-free `GroupKFold` / grouped train-test splitting.

Optional but high-value contextual fields (recommended in collection template): `rearing_season`, `temperature_c`, `humidity_pct`, `leaf_freshness_index` (or leaf quality grade), `dfl_count`, `larval_mortality_pct`, `mulberry_variety`.

---

## 4. Key Risks & Hard Guardrails

1. **Risk of Synthetic / Derived Data Pollution:**
   - **Never** generate `good_silkworms_count` by multiplying `DFLs * 450` or scaling `mulberry_leaf_quantity_kg` and treating it as real training data. Doing so forces the ML model to learn an artificial formula rather than real biological yield dynamics (such as leaf-per-worm starvation vs. excess leaf waste).
2. **Risk of Prediction Feedback Loop:**
   - `backend/app/data/farmer_history/sessions.json` and `silkmitra.db` (`farmer_sessions`) contain 99 AI predictions. They must **never** be mixed into training targets.
3. **Target Unit Consistency Risk:**
   - Farmers sometimes report *reelable cocoon weight* or *floss-cleaned cocoon weight* or *per-100-DFLs yield* rather than total *fresh green cocoon harvest (kg)*. Standardization at data entry is essential.
4. **Silkworm Counting Consistency Risk:**
   - Counting individual silkworms at 5th instar across 50–300 DFLs (20,000–130,000+ larvae) is impractical manually; farmers normally estimate using **tray sampling / bed-area sampling or mountage (chandrike) frame counts**. The collection SOP must define a standardized estimation protocol and record `good_silkworms_count` consistently.
5. **Extrapolation & Edge-Case Risk:**
   - Real data must include varied leaf-to-worm ratios (underfed, optimal, and abundant leaf) so the model learns physical upper bounds (`~1.5–2.2 g` single cocoon weight limit per good silkworm depending on breed, plus leaf-conversion limits).

---

## 5. Exact Blockers to Clear Before Step 2

| Blocker | Action Required to Clear |
| :--- | :--- |
| **Blocker 1: No genuine dataset** | Collect and validate real farmer batch harvest records using `FARMER_DATA_COLLECTION_TEMPLATE.md` (target minimum `>= 50` clean multi-farm batches for initial prototype; `>= 200–500+` multi-season records for robust non-linear production training). |
| **Blocker 2: Standardized definition of `good_silkworms_count`** | Confirm with project owner/domain experts at which instar/stage `Number of Good Silkworms` is measured in the UI (recommended: late 5th instar / spinning start) and ensure training records match that exact stage. |
| **Blocker 3: User sign-off on Step 1** | Do not modify schema, frontend, or `.joblib` models until real dataset availability and Step 2 approval are confirmed. |
