# SILKMITRA AI — AI / ML VALIDATION REPORT

**Verification Date:** 2026-12-10  
**Policy:** Strict distinction between trained ML models, experimental computer vision localization, deterministic rule engines, and legacy archived models.

---

## 1. Active Trained ML — 48-D RBF SVM Mulberry Leaf Classifier
- **Artifacts:** `backend/app/ml/disease_svm_model.joblib`, `disease_svm_meta.json`, `feature_extractor.py`, `disease_model_loader.py`
- **Pipeline:** Scikit-Learn `Pipeline[StandardScaler, SVC]` (`kernel="rbf"`, `C=1.0`, `gamma="scale"`).
- **Dataset:** Kaggle `nahiduzzaman13/mulberry-leaf-dataset` (`1,074` unique images across 3 classes: `Healthy`, `Leaf Rust`, `Leaf Spot`; `17` duplicates excluded).
- **Observed Held-Out Test Metrics (`215` test samples):**
  - Accuracy: **`97.21%`** (`0.9721`)
  - Macro Precision: **`0.9597`**, Macro Recall: **`0.9721`**, Macro F1: **`0.9656`**, 5-Fold CV Macro F1: **`0.9402`**
- **Clinical Safeguard Verified:** Enforces `CONFIDENCE_THRESHOLD = 0.60`. Below 60%, returns `"Uncertain / Inconclusive"` (`is_uncertain: true`).
- **Live Inference Verified:** Tested against `SMPL_03ebfe9e15.jpg` via `POST /api/v1/leaf-analysis` (`Uncertain / Inconclusive` with calibrated probabilities & auxiliary OpenCV/LBP/contour features).
- **Known Boundary:** Powdery Mildew and Tukra viral/mealybug symptoms are outside the 3-class training distribution and explicitly disclosed in `KNOWN_LIMITATIONS`.

---

## 2. Experimental Stage 1 Computer Vision — YOLOv8n Foliar Localization
- **Artifacts:** `backend/app/ml/yolo_foliar_disease.pt`, `yolo_foliar_disease_meta.json`, `yolo_detector.py`
- **Training Dataset:** `plant-disease-clean-v1` (Hugging Face, `1,896` images across **17 general crop classes** — apple, tomato, potato, corn, grape, pepper, squash; **not mulberry-specific**).
- **Observed Benchmark (`3` CPU epochs, `320×320`, `batch_size=16`):**
  - Precision: **`0.2668`**, Recall: **`0.2386`**, mAP50: **`0.1123`**, mAP50-95: **`0.0696`**.
- **Operational Role:** Strictly used to propose spatial candidate lesion bounding boxes (`box_count: 2` on `SMPL_03ebfe9e15.jpg`), which are cropped and passed into the mulberry 48-D SVM (`extract_and_classify_candidate_regions`). UI badges explicitly label YOLO output as candidate ROI localization.

---

## 3. Legacy Archived ML — Random Forest Cocoon Yield Regressor
- **Artifacts:** `backend/app/ml/yield_model.joblib`, `yield_model_meta.json`, `model_loader.py`
- **Dataset:** `sample_yield_data.csv` (`64` train / `16` test rows, `"data_status": "Synthetic Benchmark Data"`).
- **Recorded Metrics (Synthetic Data Only):** RF MAE `5.82 kg`, RMSE `6.63 kg`, R² `0.9609` (Linear Baseline MAE `2.62 kg`, R² `0.9885`).
- **Active Status:** **Archived / Inactive in UI Predictions.** `/health` lists `"Available (Legacy Archive Model)"`; `/api/v1/yield-prediction` delegates strictly to the user-defined rearing capacity formula. No fabricated cocoon harvest forecasts are shown.

---

## 4. Deterministic Rule-Based Engines (Not Trained ML)
- **Silkworm Rearing Capacity (`rearing_capacity.py`, `recommendation.py`):**
  `floor(min((Leaf_Harvest_in_kg / 1100) * 50000, (Shed_Area_in_sqft / 400) * 50000))`
  Verified exact across Cases A–F (`50,000`, `25,000`, `52,272`). Always returns `is_scientifically_validated: false` and `is_ml_trained: false`.
- **Climate Suitability (`climate_service.py`):** Evaluates live Open-Meteo (or 13 CSB historical district normals) against CSB temperature (`23–28°C`) & RH (`70–85%`) bounds.
- **Decision Engine (`decision_engine.py`) & Knowledge Assistant (`assistant_service.py`):** Deterministic cross-module synthesis and CSB-cited Q&A across `en`, `hi`, `kn`, `mr`.
