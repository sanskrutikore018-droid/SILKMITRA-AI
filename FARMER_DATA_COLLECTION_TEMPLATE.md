# SILKMITRA AI — Farmer Data Collection Template & Field SOP

**Purpose:** Standardized data-collection template for gathering real, verified cocoon harvest records required to train the upgraded SILKMITRA AI yield regression model.  
**Important Rule:** Record only **actual weighed or field-measured values**. Never backfill `good_silkworms_count` or `actual_cocoon_harvest_kg` from estimates or prior model outputs.

---

## 1. Ready-to-Use CSV Header

```csv
farm_id,rearing_batch_id,harvest_date,district,rearing_season,silkworm_breed,dfl_count,mulberry_leaf_quantity_kg,good_silkworms_count,silkworm_count_stage,actual_cocoon_harvest_kg,temperature_avg_c,humidity_avg_pct,mulberry_variety,leaf_quality_grade,disease_or_mortality_notes,data_verified
```

### Example Placeholder Format Guide (Schema Illustration Only — Do Not Train on Examples)
```csv
FARM_KA_001,BATCH_2026_01,2026-10-18,Ramanagara,Post-Monsoon,Crossbreed (PM x CSR2),100,980,41500,Late_5th_Instar_Pre_Spinning,68.5,26.2,74.0,V1,Good,No major grasserie observed,true
```

---

## 2. Field Definitions & Measurement Rules

### A. Mandatory Fields (Required for Training & Leak-Free Splitting)

| Column Name | Type | Allowed Values / Range | Field Measurement Standard (SOP) |
| :--- | :--- | :--- | :--- |
| `farm_id` | String | Unique anonymized ID (e.g., `FARM_KA_001`) | Consistent ID per farmer/rearing house so multiple crops from the same farm stay grouped in CV splits. |
| `rearing_batch_id` | String | Unique crop ID (e.g., `BATCH_2026_01`) | Unique identifier per rearing cycle. Reject duplicate batch IDs. |
| `silkworm_breed` | String | Standardized breed label (e.g., `Crossbreed (PM x CSR2)`, `Bivoltine (FC1 x FC2)`, `CSR2 x CSR4`, `Pure Mysore`, `Other`) | Record exact hybrid/race supplied by grainage (Chawki / CRSC). Avoid vague labels like `"Hybrid"`. |
| `mulberry_leaf_quantity_kg` | Float | `> 0` (e.g., `50` – `15000`) | Total fresh mulberry leaf fed for this batch (specify whether whole rearing or late-age 3rd–5th instar if standardized across all rows; **full rearing leaf weight in kg preferred**). |
| `good_silkworms_count` | Integer | `> 0` (typically `1,000` – `300,000`) | Count/sampled estimate of **healthy, active surviving silkworms** (see Sampling Protocol in Section 3). Must exclude dead, diseased, or unspun larvae. |
| `silkworm_count_stage` | String | Recommended: `Late_5th_Instar_Pre_Spinning` (or `Chawki_3rd_Instar`, `Mountage_Transfer`) | **Critical:** Keep stage consistent across dataset and match what the UI asks the farmer to enter. Late 5th instar / spinning transfer best captures rearing survival. |
| `actual_cocoon_harvest_kg` | Float | `> 0` | **Actual weighed total fresh green cocoons** harvested from chandrike/mountages (in kg, before drying/stifling, excluding dead/melted cocoons). |

### B. Strongly Recommended Contextual Fields (Optional)

| Column Name | Type | Allowed Values / Range | Why Collect It |
| :--- | :--- | :--- | :--- |
| `harvest_date` | Date (`YYYY-MM-DD`) | Valid ISO date | Enables temporal validation (older seasons -> newer seasons). |
| `district` | String | e.g., `Ramanagara`, `Kolar`, `Mandya`, `Chikkaballapur` | Enables regional error auditing across agro-climatic zones. |
| `rearing_season` | String | `Summer`, `Monsoon`, `Post-Monsoon`, `Winter` | Captures seasonal leaf nutrition and ambient weather shifts. |
| `dfl_count` | Integer | `> 0` | Enables sanity cross-checking (`good_silkworms_count` vs expected `~400–450` hatched larvae/DFL). |
| `temperature_avg_c` | Float | `10.0` – `45.0` | Average rearing house temperature (°C) during late instar/spinning. |
| `humidity_avg_pct` | Float | `20.0` – `100.0` | Average relative humidity (%) during late instar/spinning. |
| `mulberry_variety` | String | e.g., `V1`, `G4`, `S36`, `Kanva-2` | Accounts for leaf moisture & protein differences across varieties. |
| `leaf_quality_grade` | String | `Good`, `Moderate`, `Poor` | Low-effort proxy replacing synthetic `leaf_freshness_index`. |
| `disease_or_mortality_notes` | String | Free text / `None` | Explains outliers (e.g., Flacherie, Grasserie, Muscardine, Uzi fly loss). |
| `data_verified` | Boolean | `true` / `false` | Marks supervisor/extension-officer reviewed records. |

---

## 3. Practical Field SOP for Estimating `good_silkworms_count`

Counting every silkworm individually in commercial rearing (often 20,000 to 100,000+ larvae) is impractical. Farmers/field staff should use one consistent sampling protocol:

1. **Method A — Mountage (Chandrike) / Shoot-Rack Sample Count (Recommended at 5th Instar / Spinning):**
   - Count healthy larvae in 3 representative 1 sq. ft. bed quadrats (or 3 sample mountage frames), compute average healthy worms per sq. ft. (or per mountage), and multiply by total active bed area (or total mountages loaded).
2. **Method B — DFL Survival Deduction (Only if Field-Observed):**
   - If using tray counts per DFL at 5th instar, measure healthy worms on 2–3 representative trays and scale by active trays (do **not** apply a blind constant like `DFL * 450`, as that hides real batch mortality!).

---

## 4. Minimum Data Collection Milestones

- **Milestone 1 (Prototype Validation):** `50–100` verified batches across at least `10–15` distinct farms covering both `Crossbreed` and `Bivoltine` races. Sufficient to train and cross-validate a baseline regularized linear model (`Ridge`) and verify API integration.
- **Milestone 2 (Production-Grade Nonlinear Model):** `200–500+` verified batches spanning multiple seasons (`Summer`, `Monsoon`, `Winter`) and varied farm scales (`25` to `300+` DFLs). Required before tuning `RandomForest`, `HistGradientBoosting`, or `XGBoost` safely.
- **Quality Gate Before Step 2 Ingestion:** Zero missing mandatory fields, verified fresh green cocoon weight (not dry weight), `yield / good_silkworms_count` within biologically plausible bounds (`~0.8–2.6 g/cocoon` flag check for typo screening), and zero duplicate batch IDs.
