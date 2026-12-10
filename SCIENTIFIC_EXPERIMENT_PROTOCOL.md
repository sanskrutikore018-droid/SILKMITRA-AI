# Phase 7: Reproducible Scientific Experiment Protocol

**Project:** SILKMITRA AI (`C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`)

---

## 1. Purpose
Define deterministic, seed-fixed, leak-free experimental procedures covering dataset curation, feature extraction, supervised classification, object detection, regression, and domain calibration verification.

## 2. Dataset Provenance & Leakage Prevention Protocol
1. **Hash & Near-Duplicate Clustering (`backend/app/ml/build_scientific_manifest.py`):**
   - Compute `SHA-256` exact digests to drop exact file clones (`17` excluded out of `1,091`).
   - Compute 64-bit `dhash` perceptual fingerprints and cluster all pairs with Hamming distance `<= 6` using deterministic Union-Find (`1,068` independent clusters across `1,074` unique images).
   - Assign entire near-duplicate clusters atomically to `train` (`748`), `val` (`163`), or `test` (`163`) via stratified group balancing (`seed=42`), guaranteeing `0` exact and `0` near-duplicate leakage across splits.
   - Output manifest: `data/metadata/mulberry_scientific_splits.csv` & `data/metadata/dataset_validation_summary.json`.

## 3. Disease Classification Protocol (`backend/app/ml/experiments_svm.py`)
- **Feature Vector:** Fixed `48`-D deterministic descriptor (`backend/app/ml/feature_extractor.py`, `384x384` `INTER_AREA`, cached deterministically in `data/metadata/mulberry_48d_features_aligned.npz`).
- **Model Selection:** `5-fold StratifiedGroupKFold` across `train (748)` + held-out `val (163)` with `random_state=42`.
- **Calibration Evaluation:** Compare internal Platt `SVC(probability=True)` vs `CalibratedClassifierCV(cv=5)` (`sigmoid` & `isotonic`) using Brier score, Log Loss, and 10-bin ECE.
- **Final Unbiased Test:** Evaluate once on untouched `test (163)` using Macro F1, Per-class F1, Confusion Matrix, OvR ROC-AUC, and threshold abstention sweep (`τ = 0.50..0.75`).

## 4. Object Detection Evaluation Protocol (`backend/app/ml/experiments_yolo.py`)
- **In-Domain Check:** Run Ultralytics `model.val(split='test', imgsz=320, batch=16, device='cpu')` on `yolo_plant_disease/dataset` (`n=284`, 17 non-mulberry classes).
- **Cross-Domain Check:** Run inference (`imgsz=320, conf=0.15/0.25`) on held-out `mulberry_scientific_splits.csv` (`test=163`), logging healthy false-positive trigger rates and non-mulberry class emissions.

## 5. Cocoon Yield Benchmark Protocol (`backend/app/ml/experiments_yield.py` & `yield_data_validator.py`)
- **Schema Gate:** Enforce `data_source` provenance check (`valid_for_real_training == True` requires `>= 30` verified real-farm rows).
- **Model Comparison:** Identical `80/20` (`random_state=42`) & 5-fold `KFold` splits across OLS, Ridge, Lasso, RandomForest, ExtraTrees, GradientBoosting, and SVR, logging residual summaries and breed-specific MAE/RMSE.
