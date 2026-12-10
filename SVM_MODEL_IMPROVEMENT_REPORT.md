# Phase 2: SVM Disease Classification Improvement Report

**Experiment Script:** `backend/app/ml/experiments_svm.py`  
**Results JSON:** `backend/app/ml/svm_experiment_results.json`  
**Dataset Split:** Leak-free grouped stratified `70/15/15` (`Train=748`, `Val=163`, `Test=163`; total `1,074` unique BSDB Kaggle Mulberry images across `1,068` near-duplicate clusters; `0` Powdery Mildew / `0` Tukra images available).

---

## 1. Feature Engineering & Data Quality Audit (Train Set Only)

- **Dimensionality:** `48` handcrafted domain descriptors (`FEATURE_NAMES`: 18 HSV/Lab moments, 16 GLCM d1/d2 texture descriptors, 7 log Hu shape moments, 7 vegetation/pigment indices).
- **Numerical Integrity:** `0` NaNs, `0` Infs, `0` zero-variance features.
- **Redundancy (`|r| > 0.95`):** 9 collinear pairs found (`glcm_d1` vs `glcm_d2` at `r = 0.9632–0.9970`, `veg_exg_mean` vs `veg_cive_mean` at `r = 0.9965`, `hsv_v_mean` vs `lab_l_mean` at `r = 0.9838`, `veg_exr_mean` vs `veg_ndvi_proxy` at `r = 0.9758`).
- **Highest Mutual Information Features:**
  1. `veg_ndvi_proxy` (`MI = 0.5952`, `F = 1010.30`)
  2. `veg_exr_mean` (`MI = 0.5849`, `F = 901.43`)
  3. `hsv_h_mean` (`MI = 0.5504`, `F = 876.85`)
  4. `ratio_chlorotic_yellow` (`MI = 0.4944`, `F = 482.69`)
  5. `lab_a_mean` (`MI = 0.3811`, `F = 450.66`)
- **Lowest Mutual Information Features (`MI = 0.0000`):** `hu_moment_1`, `hu_moment_4`, `hu_moment_5`, `hu_moment_7`, and `glcm_d2_homogeneity_mean` — confirming shape contours contribute negligible signal compared to foliar spectral reflectance.

---

## 2. Hyperparameter, Kernel & Architecture Selection Decision

Across `5-fold StratifiedGroupKFold` CV (`Train=748`) and leak-free Validation (`Val=163`):
- **`SVM_RBF_Baseline_C1`** (`StandardScaler + SVC(C=1.0, kernel='rbf', gamma='scale', class_weight='balanced', probability=True)`) achieved the **highest Validation Macro F1 (`0.9584`)**, `0.9632` Accuracy, `0.9964` Macro ROC-AUC, `0.0640` Brier Score, `0.0427` ECE, and minimal `0.0208` train-val gap.
- Increasing `C` (`C=2, 5, 10`) pushed training accuracy to `0.9960–1.0000`, increasing overfitting (`0.0368–0.0429` gap) without beating `C=1.0` on validation Macro F1.
- Polynomial kernel (`SVM_Poly_d2_C5`: Val F1 `0.8929`), `ExtraTrees_200` (Val F1 `0.9140`), `GradientBoosting_150` (Val F1 `0.9254`), `MLP_64_32` (Val F1 `0.9441`), and `RandomForest_200` (Val F1 `0.9458`) all underperformed `SVM_RBF_Baseline_C1`.

## 3. Probability Calibration & Abstention Threshold Findings

1. **Calibration Comparison (Train+Val `911` -> Held-Out Test `163`):**
   - `SVC(probability=True)` internal 5-fold Platt scaling achieved **`0.0478` multiclass Brier**, **`0.1011` log loss**, and **`0.0391` ECE (10-bin)** alongside `0.9816` test accuracy and `0.9736` Macro F1 (`0.983 ms` median CPU latency).
   - Wrapping `SVC(probability=False)` in external `CalibratedClassifierCV(cv=5)` (`sigmoid` ECE `0.1275`, `isotonic` ECE `0.0741` / Test Acc `0.9693`) degraded calibration and increased latency (`15.9–17.6 ms`) on this minority-imbalanced 3-class split (`Leaf Spot = 25` test).
2. **Uncertainty Threshold (`0.60` active in `disease_model_loader.py`):**
   - At `threshold = 0.60` on held-out `n=163`, coverage is **`97.55%`** (`159/163` accepted), selective accuracy is **`98.11%`**, `1` error was abstained and `3` borderline correct predictions were conservatively referred for expert confirmation. Raising threshold to `0.75` cuts coverage to `93.25%` (`11` abstentions) for `98.68%` selective accuracy.

## 4. Scope Retention Decision (3 Classes vs 5 Classes)

Because `0` authentic images exist locally for **Powdery Mildew** (`Phyllactinia corylea`) and **Tukra** (`Maconellicoccus hirsutus`), we strictly retain the validated **3-class classifier** (`Healthy`, `Leaf Rust`, `Leaf Spot`). Synthetic or fabricated training images for the 2 missing classes were not introduced.
