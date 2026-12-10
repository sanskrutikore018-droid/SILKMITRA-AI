# SILKMITRA AI — AI / ML IMPLEMENTATION AUDIT REPORT

This report accurately separates **implemented & deployed ML**, **partially implemented / experimental ML**, **deterministic rule-based logic**, and **archived / planned capabilities** based on direct inspection of model binaries, metadata JSONs, and inference pipelines.

---

## 1. Implemented & Deployed AI / ML Models

### A. 48-D Multi-Class RBF SVM Mulberry Leaf Disease Classifier
- **Files:** `backend/app/ml/disease_svm_model.joblib`, `disease_svm_meta.json`, `disease_model_loader.py`, `feature_extractor.py`
- **Pipeline:** Scikit-Learn `Pipeline[StandardScaler, SVC]` (`kernel='rbf'`, `C=1.0`, `gamma='scale'`)
- **Training Dataset:** Kaggle `nahiduzzaman13/mulberry-leaf-dataset` (`1,074` unique samples; `17` deduplicated excluded)
- **Classes (3):** `Healthy`, `Leaf Rust`, `Leaf Spot`
- **Observed Metrics (`test_sample_count: 215`):**
  - Accuracy: `97.21%` (`0.9721`)
  - Macro F1: `0.9656` (`5-fold CV Macro F1: 0.9402`)
- **Safety Gate:** Enforces `CONFIDENCE_THRESHOLD = 0.60`; predictions below 60% return `"Uncertain / Inconclusive"`.
- **Feature Engineering (`48` numerical features):** 18 HSV + CIE-Lab color moments, 16 GLCM texture properties (`d=1, 2`), 7 Hu contour moments, and 7 vegetation/pigment indices (`ExG`, `ExR`, `CIVE`, `NDVI proxy`, chlorophyll/chlorotic/necrotic ratios).

---

## 2. Partially Implemented / Experimental Computer Vision

### B. YOLOv8n Foliar Lesion Spatial Localization (Stage 1 ROI Proposal)
- **Files:** `backend/app/ml/yolo_foliar_disease.pt`, `yolo_foliar_disease_meta.json`, `yolo_detector.py`
- **Training Dataset:** `plant-disease-clean-v1` (Hugging Face, `1,896` images across **17 general crop disease classes** — apple, tomato, potato, corn, grape, pepper, squash; **not mulberry-specific**)
- **Training Extent:** `3` CPU epochs at `320×320` (`precision: 0.2668`, `recall: 0.2386`, `mAP50: 0.1123`)
- **Deployed Role:** Used strictly as Stage 1 candidate bounding-box localization (`detect_foliar_regions`). Cropped candidate ROIs are passed into the mulberry-trained 48-D SVM (`extract_and_classify_candidate_regions`), and the UI transparently labels it *"Experimental Computer Vision Localization"*.

---

## 3. Deterministic Rule-Based Engines (Not ML)

### C. Silkworm Rearing Capacity Formula (`rearing_capacity.py`, `recommendation.py`)
- Implements the centralized **user-defined rule**:
  `floor(min((Leaf_Harvest_in_kg / 1100) * 50000, (Shed_Area_in_sqft / 400) * 50000))`
- **Status Flags:** `is_ml_trained = False`, `is_scientifically_validated = False` (no synthetic ML regression used).

### D. Climate Suitability & Integrated Decision Engine (`climate_service.py`, `decision_engine.py`)
- Evaluates live Open-Meteo (or 13 CSB historical district normals) against CSB rearing thresholds (`23–28°C`, `70–85% RH`), couples leaf pathology alerts + climate alerts + capacity into daily action checklists.

### E. Curated Sericulture Knowledge Assistant (`assistant_service.py`, `knowledge_service.py`)
- Deterministic topic-matching Q&A across `en`, `hi`, `kn`, `mr` grounded in cited CSB/CSRTI references (no ungrounded generative LLM).

---

## 4. Archived / Planned ML Capabilities

- **Legacy Yield Model (`yield_model.joblib`, `yield_model_meta.json`):** Random Forest Regressor trained on `64` train / `16` test **synthetic CSB calibration rows** (`sample_yield_data.csv`). Kept strictly archived on disk (`/health` reports `"Available (Legacy Archive Model)"`) and **not** invoked for rearing capacity predictions.
- **Planned Farmer Dataset Pipeline:** `data_collection_service.py` ingests EXIF-stripped farmer field photos and expert pathologist labels (`pending -> verified`) in `silkmitra.db` for future real-world model retraining (including Powdery Mildew and Tukra differentiation).
