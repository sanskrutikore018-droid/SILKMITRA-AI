# Phase 4: Yield Regression Model Comparison & Experiment Report

**Experiment Script:** `backend/app/ml/experiments_yield.py`  
**Results JSON:** `backend/app/ml/yield_experiment_results.json`  
**Dataset:** `backend/app/data/sample_yield_data.csv` (`N = 80`: `64 train / 16 test`, `44 Crossbreed / 36 Bivoltine`)  
**Dataset Provenance:** **Synthetic Benchmark Only (`0` real farm records)**

---

## 1. Controlled Multi-Model Comparison (Identical 80/20 Split & 5-Fold CV)

| Model | Train MAE (kg) | Test MAE (kg) | Test RMSE (kg) | Test R² | 5-Fold CV MAE (kg) | 5-Fold CV RMSE (kg) | 5-Fold CV R² |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Ridge (`alpha=1.0`)** | 2.6758 | **2.0860** | 3.2947 | 0.9903 | 2.8020 | 3.9186 | 0.9834 |
| **ExtraTrees (`n=200`)** | 0.0000 | 2.1320 | **2.6434** | **0.9938** | 3.8211 | 5.5238 | 0.9642 |
| **SVR (`kernel=linear, C=10`)** | 2.4465 | 2.1557 | 3.2071 | 0.9909 | 2.5687 | 3.6367 | 0.9867 |
| **Lasso (`alpha=0.1`)** | 2.5607 | 2.5557 | 3.4232 | 0.9896 | 2.7985 | 3.8161 | 0.9854 |
| **LinearRegression (OLS)** | 2.5956 | 2.6246 | 3.5968 | 0.9885 | 2.8695 | 3.8755 | 0.9850 |
| **SVR (`kernel=rbf, C=50`)** | 0.6282 | 2.7705 | 4.0117 | 0.9857 | **2.1609** | **3.1909** | **0.9907** |
| **RandomForest (`d=6, n=100`, Archived)** | 2.6762 | 5.8223 | 6.6305 | 0.9609 | 7.2551 | 9.0183 | 0.9134 |
| **RandomForest (`d=10, n=200`)** | 2.5775 | 5.8894 | 6.7662 | 0.9593 | 7.2223 | 8.9513 | 0.9146 |
| **GradientBoosting (`n=100, d=3`)** | 0.7656 | 6.2016 | 6.9861 | 0.9566 | 5.9528 | 7.7714 | 0.9372 |

---

## 2. Structural & Residual Analysis

1. **Why Linear & Smooth Models Outperform Tree Ensembles Here:**  
   Unscaled OLS inspection reveals an additive structure around `mulberry_leaf_quantity_kg` (`+0.06926 kg cocoon / kg leaf`), `leaf_freshness_index` (`+29.047`), `temperature_c` (`-3.406`), `humidity_pct` (`-0.485`), `rearing_space_sqft` (`+0.00638`), and `breed_bivoltine` (`+11.604`), with intercept `93.9951`. Stepwise axis-aligned splits in `RandomForest_d6_n100` (`5-fold CV MAE: 7.2551 kg`, `CV R²: 0.9134`) suffer high variance across sparse cells compared to smooth regressors (`SVR_RBF_C50` 5-fold CV `MAE: 2.1609 kg`, `R²: 0.9907`; `Ridge_alpha1` Test `MAE: 2.0860 kg`, `R²: 0.9903`).
2. **Error Breakdown by Breed (Test Set: `Crossbreed n=9`, `Bivoltine n=7`):**
   - `Ridge_alpha1`: Crossbreed `MAE = 1.7152 kg` (`RMSE = 2.9575`), Bivoltine `MAE = 2.5626 kg` (`RMSE = 3.6831`).
   - `SVR_Linear_C10`: Crossbreed `MAE = 1.6143 kg` (`RMSE = 2.5216`), Bivoltine `MAE = 2.8518 kg` (`RMSE = 3.9159`).
   - `RandomForest_d6_n100`: Crossbreed `MAE = 5.6933 kg` (`RMSE = 6.5585`), Bivoltine `MAE = 5.9883 kg` (`RMSE = 6.7220`).
3. **Residual Spread (Test Set, `n=16`):**
   - `Ridge_alpha1`: mean `-0.3702 kg`, std `3.2738 kg`, min `-8.6901 kg`, max `+8.2776 kg`.
   - `LinearRegression_OLS`: mean `-1.1841 kg`, std `3.3964 kg`, min `-8.9768 kg`, max `+7.8750 kg`.
   - `RandomForest_d6_n100`: mean `-1.1154 kg`, std `6.5360 kg`, min `-11.2203 kg`, max `+9.6055 kg`.

---

## 3. Conclusion

Metrics on `sample_yield_data.csv` measure fit on synthetic relationships only (`0` real farm harvests). While smooth linear/SVR models are clearly superior to Random Forest on this small sample size (`N = 80`), **none of these regressors can be claimed to predict real farm harvests** until field harvest collection is completed.
