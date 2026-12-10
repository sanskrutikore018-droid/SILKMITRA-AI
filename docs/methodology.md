# SILKMITRA AI — AI/ML & Agronomic Methodology

## 1. Mulberry Leaf Dataset Curation & Leak-Free Splitting

- **Primary Curated Image Dataset:** Kaggle Mulberry Leaf Dataset (`nahiduzzaman13`, CC0-1.0, originating from Bangladesh Sericulture Development Board, Rajshahi).
- **Raw Total:** `1,091` images across 3 classes (`Disease Free leaves`: 440, `Leaf Rust`: 489, `Leaf spot`: 162), `0` corrupt files.
- **Exact & Perceptual Deduplication (`backend/app/ml/build_scientific_manifest.py`):**
  - `17` exact SHA-256 duplicates removed -> **`1,074` unique images** (`423 Healthy`, `489 Leaf Rust`, `162 Leaf Spot`).
  - `64-bit dhash` perceptual clustering (Hamming distance $\le 6$) identified `6` burst pairs -> `1,068` independent clusters.
  - Stratified grouped splitting assigned clusters atomically into **`748 train / 163 val / 163 test` (`70/15/15`)** with **`0` cross-split exact or near-duplicate leakage** (`data/metadata/mulberry_scientific_splits.csv`).
- **Missing Classes Explicitly Excluded:** `Powdery Mildew` (`Phyllactinia corylea`) and `Tukra` (`Maconellicoccus hirsutus`) currently have `0` authentic labeled images locally; they are omitted from supervised classification rather than synthesized.

## 2. Two-Stage Computer Vision Pipeline

### Stage 1: Spatial Candidate ROI Localization (`YOLOv8n`)
- **Weights:** `backend/app/ml/yolo_foliar_disease.pt` (`6.17 MB`, `3,141,891` parameters, `320x320` input), trained for 3 CPU epochs on `1,896` PlantDoc-derived general crop images (17 non-mulberry classes).
- **Measured Performance (`backend/app/ml/experiments_yolo.py`):**
  - In-domain PlantDoc Test (`n=284`): Precision `0.2668`, Recall `0.2386`, `mAP50 = 0.1123`, `mAP50-95 = 0.0696` (`43.84 ms` inference).
  - Cross-domain Kaggle Mulberry Test (`n=163`, `conf >= 0.15`): Triggered boxes on `39.06%` (`25/64`) of `Healthy` mulberry leaves, `51.35%` (`38/74`) of `Leaf Rust`, and `84.00%` (`21/25`) of `Leaf Spot`.
- **Safety Gate:** Because general crop classes (`Apple Scab Leaf`, `Squash Powdery mildew leaf`, etc.) do not correspond to mulberry pathogens, `backend/app/ml/yolo_detector.py` sanitizes Stage-1 outputs to `"Candidate Foliar ROI"` / `"Candidate Foliar Region (General Plant ROI Model — Stage 1 Only)"` and defers all clinical classification strictly to Stage 2.

### Stage 2: 48-D Feature Extractor + Calibrated RBF SVM Classifier
- **Feature Vector (`backend/app/ml/feature_extractor.py`, `48` dimensions on `384x384` RGB):**
  - **Color Moments (`18`):** Mean, Std, Skew across HSV (`H, S, V`) and CIE Lab (`L*, a*, b*`).
  - **GLCM Texture (`16`):** Contrast, Dissimilarity, Homogeneity, and Energy (mean and directional range at distances `d=1, 2`).
  - **Shape Geometry (`7`):** Log-scaled Hu invariant moments (`1–7`).
  - **Vegetation Indices (`7`):** `veg_exg_mean`, `veg_exr_mean`, `veg_cive_mean`, `veg_ndvi_proxy`, chlorophyll green ratio, chlorotic yellow ratio, necrotic brown ratio.
- **Model Benchmarking (`backend/app/ml/experiments_svm.py`, 13 candidates):**
  - Selected Model: `Pipeline(StandardScaler, SVC(C=1.0, kernel='rbf', gamma='scale', class_weight='balanced', probability=True))`.
  - **5-Fold `StratifiedGroupKFold` (`N=1,074`):** Accuracy **`0.9553 ± 0.0075`**, Macro F1 **`0.9445 ± 0.0093`**, Multiclass Brier **`0.0727 ± 0.0098`**.
  - **Untouched Leak-Free Held-Out Test (`n=163`):** Accuracy **`0.9816` (`160/163`)**, Macro F1 **`0.9736`** (`Healthy: 1.0000`, `Leaf Rust: 0.9796`, `Leaf Spot: 0.9412`), OvR ROC-AUC **`0.9958`**, ECE (10-bin) **`0.0391`**, `0.983 ms` median CPU classification latency.
  - **Confidence Gate (`CONFIDENCE_THRESHOLD = 0.60`):** Routes ambiguous samples (`< 60%` max class probability) to `Uncertain / Inconclusive` (`97.55%` test coverage at `98.11%` selective accuracy).

## 3. Silkworm Rearing Capacity Engine (`rearing_capacity.py`)

Implements the centralized user-defined cycle capacity formula:
$$\text{Maximum Worms (1 Cycle)} = \left\lfloor \min\!\left(\frac{\text{Leaf Harvest (kg)}}{1100} \times 50000,\; \frac{\text{Shed Area (sq ft)}}{400} \times 50000\right) \right\rfloor$$
- Returns individual silkworm count, leaf-supported ceiling, space-supported ceiling, limiting factor, and plain-language explanation.
- Marked explicitly in API schemas and UI metadata with `is_scientifically_validated = false` and `is_ml_trained = false` while documenting CSB/CSRTI 100-DFL shoot vs plucked leaf norms in `calculation_metadata.csb_reference_note`.

## 4. Cocoon Yield Regression Benchmark (Archived / Inactive)

- `backend/app/data/sample_yield_data.csv` contains `80` synthetic benchmark rows (`0` verified real-farm harvests).
- Multi-model comparison (`backend/app/ml/experiments_yield.py`) showed `Ridge (alpha=1)` (`Test MAE: 2.0860 kg`, `R²: 0.9903`) and `SVR_RBF_C50` (`5-fold CV MAE: 2.1609 kg`, `R²: 0.9907`) outperform legacy `RandomForest_d6_n100` (`Test MAE: 5.8223 kg`, `5-fold CV MAE: 7.2551 kg`).
- Protected by `backend/app/ml/yield_data_validator.py`: real-world deployment remains disabled until `>= 30` multi-farm records are verified with `data_source` provenance.
