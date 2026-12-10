# SILKMITRA AI — YIELD MODEL VALIDATION REPORT

**Model Artifact (Archived):** [`backend/app/ml/yield_model.joblib`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yield_model.joblib)  
**Training Script & Meta:** [`train_yield_model.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/train_yield_model.py), [`yield_model_meta.json`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yield_model_meta.json)  
**Active Production Status:** **Archived / Inactive in Live Predictions** (`/api/v1/yield-prediction` delegates strictly to [`rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py); `/health` reports `"Available (Legacy Archive Model)"`).

---

## 1. Dataset Authenticity & Scope Verdict

- **Source File:** [`backend/app/data/sample_yield_data.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/data/sample_yield_data.csv) (`80` rows; `"data_status": "Synthetic Benchmark Data"`).
- **Authenticity Determination:** **100% Synthetic Calibration Data** (`64` train / `16` held-out test, `random_state=42`). Zero real multi-farm harvest trials, independent rearing batch IDs, or farm locations exist in this file.
- **Model Configuration:** `RandomForestRegressor(n_estimators=100, max_depth=6, random_state=42)` vs. `LinearRegression` baseline.

---

## 2. Held-Out Synthetic Split Metrics (`N=16` Synthetic Rows)

| Evaluation Metric | Random Forest (`max_depth=6`) | Linear Regression Baseline | Interpretation |
| :--- | :---: | :---: | :--- |
| **MAE** | **`5.8223 kg`** (`5.82 kg`) | **`2.6246 kg`** (`2.62 kg`) | Linear baseline achieves lower error because the synthetic calibration data obeys near-linear equations. |
| **RMSE** | **`6.6305 kg`** (`6.63 kg`) | **`3.5968 kg`** (`3.60 kg`) | Stepwise tree binning introduces higher quantization variance on smooth synthetic curves. |
| **$R^2$** | **`0.9609`** | **`0.9885`** | High $R^2$ reflects synthetic curve regularity only — **NOT real-world predictive validity**. |

### Feature Importances & Linear Coefficients (`yield_model_meta.json`)
- `mulberry_leaf_quantity_kg`: RF `82.65%` | LR `+0.0693`
- `rearing_space_sqft`: RF `11.84%` | LR `+0.0064`
- `leaf_freshness_index`: RF `2.85%` | LR `+29.0467`
- `temperature_c`: RF `1.36%` | LR `-3.4062`
- `humidity_pct`: RF `0.88%` | LR `-0.4849`
- `breed_bivoltine`: RF `0.42%` | LR `+11.6036`

---

## 3. Actual vs. Predicted Comparison (`N=16` Synthetic Held-Out Rows)

Verified directly by evaluating `yield_model.joblib` on `Xy_te` (`test_size=0.20, random_state=42`):

| CSV Row | Leaf (`kg`) | Area (`sq ft`) | Bivoltine | Actual Yield (`kg`) | RF Predicted (`kg`) | Residual (`kg`) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `32` | `500` | `210` | `1` | `33.5` | `35.03` | `+1.53` |
| `2` | `500` | `220` | `0` | `34.2` | `39.31` | `+5.11` |
| `24` | `450` | `180` | `0` | `26.5` | `33.77` | `+7.27` |
| `33` | `750` | `310` | `1` | `52.4` | `48.73` | `-3.67` |
| `20` | `1450` | `630` | `1` | `113.6` | `105.15` | `-8.45` |
| `30` | `1400` | `500` | `0` | `78.9` | `88.93` | `+10.03` |
| `12` | `1800` | `780` | `0` | `121.8` | `127.12` | `+5.32` |
| `72` | `1620` | `700` | `0` | `112.5` | `115.86` | `+3.36` |
| `6` | `1000` | `450` | `0` | `69.5` | `80.72` | `+11.22` |
| `14` | `550` | `240` | `1` | `41.5` | `44.23` | `+2.73` |
| `51` | `1250` | `540` | `1` | `99.8` | `90.72` | `-9.08` |
| `35` | `1200` | `490` | `1` | `86.5` | `76.89` | `-9.61` |
| `69` | `1120` | `480` | `0` | `76.5` | `76.68` | `+0.18` |
| `37` | `1600` | `640` | `1` | `112.0` | `105.14` | `-6.86` |
| `70` | `1280` | `550` | `0` | `88.4` | `94.14` | `+5.74` |
| `47` | `1950` | `850` | `0` | `135.2` | `138.21` | `+3.01` |

---

## 4. Independent Validation Verdict

- **Scientific Yield Validation:** **0% Real-World Validated.** Zero independent real farmer cocoon harvest datasets exist to benchmark this model. Preserving it strictly as an inactive archive artifact while returning `is_ml_trained: false` in active capacity APIs is scientifically appropriate.
