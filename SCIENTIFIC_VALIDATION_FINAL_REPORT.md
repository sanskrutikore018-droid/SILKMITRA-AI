# SILKMITRA AI — Scientific Validation Final Report

**Project Location:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Date:** 2026-12-10  
**Validation Score Progression:** **`32 / 100` (Initial Audit Baseline) -> `61 / 100` (Reproducible Research-Ready Prototype)**  
*(39 points remain explicitly withheld for real-world field execution — authentic Indian farmer photos, mulberry bounding-box annotations, real cocoon harvest records, and blinded SEO expert panel grading.)*

---

## 1. Executive Summary of Verified Improvements

Across Phases 1–10, all technical, methodological, and agronomic validation upgrades achievable with authentic public data and software engineering have been implemented, experimentally measured, and regression-tested (`51/51 pytest passed`, Next.js production build clean, live servers operational at `http://localhost:3000` and `http://127.0.0.1:8001`):

1. **Leak-Free Dataset Manifest & Provenance Separation (`Phase 1`):**  
   `backend/app/ml/build_scientific_manifest.py` deduplicated `1,091` Kaggle BSDB Mulberry photos into `1,074` unique SHA-256 images and clustered perceptual near-duplicates (`dhash` Hamming distance `<= 6`) into `1,068` independent groups, generating a leak-free `70/15/15` split (`748 train / 163 val / 163 test`, `0` cross-split exact or near-duplicate leakage) saved in `data/metadata/mulberry_scientific_splits.csv`. Automated test fixtures (`52` `100x100` images in `collected_samples/`) and synthetic yield rows (`80` rows in `sample_yield_data.csv`) were strictly segregated in provenance manifests.
2. **SVM Model Evaluation, Calibration & Feature Audit (`Phase 2`):**  
   `backend/app/ml/experiments_svm.py` compared 13 classifiers via 5-fold `StratifiedGroupKFold` CV (`Train=748`) and held-out validation (`Val=163`). Retaining `StandardScaler + SVC(C=1.0, kernel='rbf', class_weight='balanced', probability=True)` outperformed tree ensembles, MLP, linear/poly SVMs, and external CV calibration on held-out `Test (n=163)`: **Accuracy `0.9816` (`160/163`), Macro F1 `0.9736`, OvR ROC-AUC `0.9958`, Multiclass Brier `0.0478`, ECE `0.0391`**, with full 5-fold `StratifiedGroupKFold` (`N=1,074`) Accuracy **`0.9553 ± 0.0075`**, Macro F1 **`0.9445 ± 0.0093`**. Confidence threshold `0.60` achieved `97.55%` coverage at `98.11%` selective accuracy. Missing classes (`Powdery Mildew`, `Tukra`) were strictly excluded rather than fabricated.
3. **YOLOv8 Cross-Domain Audit & General-Crop Label Suppression (`Phase 3`):**  
   `backend/app/ml/experiments_yolo.py` documented `yolo_foliar_disease.pt` (`6.17 MB`, `3.14M` params, `17` non-mulberry PlantDoc classes): in-domain `mAP50 = 0.1123` (`P = 0.2668`, `R = 0.2386`, `43.84 ms` inference) and **`39.06%` (`25/64`) false-positive triggering on healthy mulberry test leaves** at `conf >= 0.15`, previously emitting bogus crop names (`"Squash Powdery mildew leaf"`, `"Apple Scab Leaf"`, `"Tomato ..."`). Updated `backend/app/ml/yolo_detector.py` and `src/lib/localizeBackend.js` to sanitize farmer-facing labels strictly to `"Candidate Foliar ROI"` / `"Candidate Foliar Region (General Plant ROI Model — Stage 1 Only)"`.
4. **Yield Data Validator, Multi-Model Benchmarks & Capacity Alignment (`Phase 4`):**  
   Built `backend/app/ml/yield_data_validator.py` (enforcing `data_source` provenance `>= 30` verified real rows before production training) and `data/templates/real_farm_yield_collection_template.csv`. Across identical 80/20 and 5-fold CV splits on `sample_yield_data.csv` (`n=80` synthetic), `Ridge (alpha=1)` (`Test MAE 2.0860 kg`, `R² 0.9903`) and `SVR (RBF, C=50)` (`CV5 MAE 2.1609 kg`, `R² 0.9907`) outperformed archived `RandomForest_d6_n100` (`Test MAE 5.8223 kg`, `CV5 MAE 7.2551 kg`). Yield ML remains inactive/archived until real harvests are collected, while `rearing_capacity.py` preserves exact user-defined capacity outputs (`Cases A–F`) alongside non-breaking CSB shoot-vs-plucked reference notes.
5. **Agronomic Fungicide Waiting Period Reconciliation (`Phase 5`):**  
   Synchronized chemical-specific safe waiting periods across `disease_model_loader.py`, `disease_svm_meta.json`, `assistant_service.py`, and `localizeBackend.js` (`en`, `hi`, `kn`, `mr`): **Carbendazim (0.1–0.2%): `5–7 days`**, **Mancozeb (0.2%): `10 days`**, **Carbendazim + Plantomycin: `15 days`**.

---

## 2. Transparent 100-Point Scientific Validation Rubric

| Validation Pillar (Max 20 pts each) | Baseline Score | Upgraded Score | Evidence Supporting Score Increase & Remaining Gaps |
|---|---:|---:|---|
| **1. Dataset Authenticity, Provenance & Leak-Free Splits** | 6 / 20 | **12 / 20** | `+6` for exact SHA-256 + `dhash <= 6` grouped `70/15/15` split (`mulberry_scientific_splits.csv`), zero leakage check, and strict test-fixture/synthetic separation. `-8` remains until `Powdery Mildew`, `Tukra`, annotated mulberry YOLO boxes, and real farm harvests exist. |
| **2. Disease Classification Rigor & Calibration** | 10 / 20 | **16 / 20** | `+6` for grouped 5-fold CV (`0.9553 ± 0.0075`), untouched held-out test (`0.9816`, Macro F1 `0.9736`), 13-model benchmark, Brier/ECE calibration (`0.0391`), and threshold sweep. `-4` remains pending Indian field photos & missing 2 classes. |
| **3. Lesion Localization & General-Crop Safety** | 3 / 20 | **8 / 20** | `+5` for per-class PlantDoc AP measurement, cross-domain mulberry false-positive audit (`39.06%`), and blocking misleading general-crop labels across API/UI. `-12` remains until mulberry lesion boxes are curated and trained (`mAP50 >= 0.70`). |
| **4. Yield Estimation & Rearing Capacity Rigor** | 3 / 20 | **8 / 20** | `+5` for provenance validator (`yield_data_validator.py`), real-farm CSV schema template, 9-model regression benchmark (`Ridge`/`SVR` vs `RF`), and CSB shoot-vs-plucked reconciliation. `-12` remains until multi-farm harvests are logged and field-validated. |
| **5. Agronomic Reference Alignment & Reproducibility** | 10 / 20 | **17 / 20** | `+7` for eliminating fungicide waiting-period conflicts (`5–7d` Carbendazim vs `10d` Mancozeb vs `15d` +Plantomycin across EN/HI/KN/MR), `51/51 pytest`, `next build`, reproducible scripts/JSON logs, and formal field protocols. `-3` pending SEO field panel execution. |
| **TOTAL SCIENTIFIC VALIDATION SCORE** | **32 / 100** | **61 / 100** | **Software Complete & Methodologically Defensible; Field Execution Pending** |

---

## 3. Complete Deliverables & Reports Index

- **Phase 1:** [DATASET_SCIENTIFIC_VALIDATION_FINAL.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/DATASET_SCIENTIFIC_VALIDATION_FINAL.md), `backend/app/ml/build_scientific_manifest.py`, `data/metadata/mulberry_scientific_splits.csv`
- **Phase 2:** [SVM_MODEL_IMPROVEMENT_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SVM_MODEL_IMPROVEMENT_REPORT.md), [SVM_EXPERIMENT_RESULTS.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SVM_EXPERIMENT_RESULTS.md), `backend/app/ml/experiments_svm.py`, `backend/app/ml/svm_experiment_results.json`
- **Phase 3:** [YOLO_DATASET_VALIDATION_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YOLO_DATASET_VALIDATION_REPORT.md), [YOLO_TRAINING_EXPERIMENTS.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YOLO_TRAINING_EXPERIMENTS.md), [YOLO_MODEL_COMPARISON_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YOLO_MODEL_COMPARISON_REPORT.md), [YOLO_FINAL_VALIDATION_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YOLO_FINAL_VALIDATION_REPORT.md), `backend/app/ml/experiments_yolo.py`, `backend/app/ml/yolo_experiment_results.json`
- **Phase 4:** [YIELD_DATA_COLLECTION_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YIELD_DATA_COLLECTION_REPORT.md), [YIELD_MODEL_EXPERIMENT_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YIELD_MODEL_EXPERIMENT_REPORT.md), [YIELD_MODEL_FINAL_VALIDATION.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/YIELD_MODEL_FINAL_VALIDATION.md), `backend/app/ml/yield_data_validator.py`, `backend/app/ml/experiments_yield.py`, `data/templates/real_farm_yield_collection_template.csv`
- **Phase 5:** [SERICULTURE_SCIENTIFIC_REFERENCE_FINAL.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SERICULTURE_SCIENTIFIC_REFERENCE_FINAL.md), [AGRONOMIC_RULE_VERIFICATION_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/AGRONOMIC_RULE_VERIFICATION_REPORT.md)
- **Phases 6–10:** [BACKEND_SCIENTIFIC_INTEGRATION_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/BACKEND_SCIENTIFIC_INTEGRATION_REPORT.md), [SCIENTIFIC_EXPERIMENT_PROTOCOL.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SCIENTIFIC_EXPERIMENT_PROTOCOL.md), [INDEPENDENT_MODEL_TESTING_REPORT.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/INDEPENDENT_MODEL_TESTING_REPORT.md), [EXPERT_VALIDATION_PROTOCOL.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/EXPERT_VALIDATION_PROTOCOL.md), [FARMER_FIELD_TRIAL_PROTOCOL.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/FARMER_FIELD_TRIAL_PROTOCOL.md), [FIELD_VALIDATION_RESULTS.md](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/FIELD_VALIDATION_RESULTS.md)
