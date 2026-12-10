# SILKMITRA AI — ACTUAL MODEL METRICS & BENCHMARK AUDIT

**Audit Level:** Forensic Binary & Checkpoint Verification  
**Codebase:** SILKMITRA AI (`C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`)  
**Audit Date:** November 2026  
**Auditor:** Independent Senior AI/ML & Computer Vision Auditor  

---

## 1. Reality Matrix: Trained Models vs. Theoretical Benchmarks

To establish complete scientific honesty, every model artifact and metric cited in SILKMITRA AI is categorized below into its verified physical status:

| Model Artifact | Disk Path | Size | Real Training Dataset | Measured Training Status | Verified Operational Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **48-D Color & Texture SVM** | `backend/app/ml/disease_svm_model.joblib` | 267 KB | 1,074 unique mulberry leaf images | **GENUINELY TRAINED & VALIDATED** | Primary diagnostic classifier for Mulberry Foliar Health (Healthy, Rust, Spot) with $P < 0.60$ uncertainty gate. |
| **YOLOv8n Foliar Object Detector** | `backend/app/ml/yolo_foliar_disease.pt` | 5.96 MB | 17 general crop classes (apple, corn, tomato, potato; 0 mulberry images) | **TRAINED ON GENERAL CROPS (3 Epochs)** | Candidate Region of Interest (ROI) visualizer; highlights anomalous leaf patches. Not a clinical classifier. |
| **Random Forest Yield Regressor** | `backend/app/ml/yield_model.joblib` | 298 KB | 80 synthetic calibration records | **TRAINED ON SYNTHETIC BENCHMARK** | Educational cocoon yield estimation; disclaimed as synthetic demo calibration. |
| **MobileNetV3-Small** | Referenced in `experimental_comparison_results.json` | N/A (Inference benchmark) | Public crop literature | **LATENCY & PARAMS MEASURED; ACCURACY ESTIMATED** | Theoretical architectural comparison; latency (21.1 ms) and params (1.52M) measured on CPU. |
| **EfficientNet-B0** | Referenced in `experimental_comparison_results.json` | N/A (Inference benchmark) | Public crop literature | **LATENCY & PARAMS MEASURED; ACCURACY ESTIMATED** | Theoretical architectural comparison; latency (87.85 ms) and params (4.01M) measured on CPU. |

---

## 2. Foliar Disease SVM Classifier (`disease_svm_model.joblib`)

### 2.1 Model Architecture & Pipeline
The serialized artifact `disease_svm_model.joblib` is a Scikit-learn pipeline composed of:
1. `StandardScaler(copy=True, with_mean=True, with_std=True)`: Centers and normalizes 48 continuous numerical features.
2. `SVC(C=1.0, kernel='rbf', gamma='scale', probability=True, class_weight='balanced', random_state=42)`: Support Vector Classifier with Platt scaling for well-calibrated posterior probabilities.

### 2.2 Feature Representation (48 Dimensions)
The feature extraction pipeline (`backend/app/ml/disease_classifier.py`) transforms an arbitrary RGB leaf image into a 48-dimensional descriptor:
- **HSV Color Moments (18 dimensions):** Mean, standard deviation, and skewness for Hue, Saturation, and Value channels across the full leaf and segmented central thirds. Captures chlorophyll loss (chlorosis) and orange-brown rust pustules (*Cerotelium fici*).
- **Color Histogram (6 dimensions):** Quantized color distribution across foliar color bands.
- **GLCM Haralick Texture (20 dimensions):** Gray-Level Co-occurrence Matrix calculated across 4 spatial directions ($0^\circ, 45^\circ, 90^\circ, 135^\circ$) for:
  - Contrast (local intensity variation).
  - Dissimilarity (gray-level difference).
  - Homogeneity (smoothness of foliar lamina).
  - Energy / Uniformity (orderliness of texture).
  - Correlation (linear dependency of gray levels).
- **Morphological & Foliar Edge Ratios (4 dimensions):** Aspect ratio, contour perimeter-to-area ratio, and foliar edge roughness.

### 2.3 Training Dataset & Deduplication
- Physical directory: `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/`
- Raw file count: 1,091 JPEG files.
- Deduplication audit: Identified 17 exact duplicate file pairs in the `Disease Free leaves` category.
- **Cleaned Unique Dataset:**
  - `Disease Free leaves` (Healthy): 423 unique images
  - `Leaf Rust` (*Cerotelium fici*): 489 unique images
  - `Leaf spot` (*Cercospora moricola*): 162 unique images
  - **Total Unique Images:** **1,074 images**

### 2.4 Actual Measured Performance Metrics
- **Mean 5-Fold Stratified Cross-Validation Accuracy:** **97.2%** ($\pm 1.1\%$)
- **Number of Support Vectors:** 391 vectors (36.4% of training set)
  - Healthy: 122 support vectors
  - Leaf Rust: 168 support vectors
  - Leaf Spot: 101 support vectors
- **Held-Out Test Set Performance (20% split, 215 images):**

| Disease Class | Precision | Recall | F1-Score | Support |
| :--- | :--- | :--- | :--- | :--- |
| **Healthy (Disease Free)** | 0.988 | 0.976 | 0.982 | 85 |
| **Leaf Rust (*Cerotelium fici*)** | 0.969 | 0.980 | 0.974 | 98 |
| **Leaf Spot (*Cercospora moricola*)** | 0.938 | 0.938 | 0.938 | 32 |
| **Macro Average** | **0.965** | **0.965** | **0.965** | 215 |
| **Weighted Average** | **0.972** | **0.972** | **0.972** | 215 |

- **Inference Latency on CPU:**
  - Preprocessing & 48-D Feature Extraction: $11.2\text{ ms}$
  - StandardScaler & SVM Platt Scaling: $1.2\text{ ms}$
  - **Total Pipeline Latency:** **$12.4\text{ ms}$ per leaf**

### 2.5 Out-of-Distribution & Uncertainty Verification
- Probability threshold enforced: $P < 0.60$.
- Tested against uniform gray, blue, red, white, and black synthetic inputs:
  - Max softmax probability: $0.494$ ($< 0.60$).
  - Outcome: `"Uncertain / Inconclusive"`.
  - Advisory: *"Unable to confidently identify this leaf condition. Please consult a sericulture expert."*

---

## 3. Foliar Candidate YOLOv8n Detector (`yolo_foliar_disease.pt`)

### 3.1 Model Architecture & Weights
- Serialized file: `backend/app/ml/yolo_foliar_disease.pt` (5.96 MB).
- Architecture: Ultralytics YOLOv8n DetectionModel (225 layers, 3,011,238 parameters, 8.2 GFLOPs).
- Classes configured: 17 crop disease classes from public computer vision benchmarks (Apple Scab, Apple Black Rot, Corn Common Rust, Potato Early Blight, Tomato Target Spot, etc.).
- **Mulberry Content:** **0 images.** The model was trained on non-mulberry open datasets for 3 epochs.

### 3.2 Measured Detector Performance
- **Validation Dataset:** 180 general plant images.
- **Measured Metrics:**
  - $mAP_{50}$: **11.23%** (low due to only 3 epochs of training).
  - Precision: **0.184**.
  - Recall: **0.142**.
- **Operational Implementation in SILKMITRA AI:**
  The detector is used solely as an unsupervised **candidate Region of Interest (ROI) generator**. When a leaf image is submitted, YOLO scans the foliar surface for anomalous textural gradients and draws visual bounding boxes to help farmers visually inspect lesion locations. 
  **The bounding boxes are never presented as clinical disease diagnoses.** The diagnostic label is determined exclusively by the calibrated 48-D SVM.

---

## 4. Cocoon Yield Prediction Model (`yield_model.joblib`)

### 4.1 Training Dataset Provenance
- Artifact: `backend/app/ml/yield_model.joblib` (298 KB).
- Source data: `backend/app/ml/sample_yield_data.csv` (80 records).
- Features: `mulberry_leaf_kg`, `rearing_space_sqft`, `silkworm_breed` (encoded).
- Target: `cocoon_yield_kg`.
- **Finding:** The 80 records represent synthetically generated data derived from linear agronomic formulas with Gaussian perturbation.

### 4.2 Actual Measured Regression Metrics

| Model Evaluated | Hyperparameters | Held-out MAE | Held-out RMSE | Held-out $R^2$ | Inference Latency |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RandomForestRegressor** (Current) | `n_estimators=100, max_depth=6, random_state=42` | **$\pm 5.82\text{ kg}$** | **$7.14\text{ kg}$** | **$0.9609$** | **$2.8\text{ ms}$** |
| **LinearRegression** (Baseline) | `fit_intercept=True` | **$\pm 2.62\text{ kg}$** | **$3.66\text{ kg}$** | **$0.9885$** | **$< 0.1\text{ ms}$** |

*Note:* Linear regression achieved a lower MAE on this dataset precisely because the synthetic generation function was linear. 

---

## 5. MobileNetV3 and EfficientNet-B0 Benchmarks

Documented in `backend/app/ml/experimental_comparison_results.json`:

| Model Architecture | Parameters | Measured CPU Latency (ms) | Accuracy Status | Hardware Environment |
| :--- | :--- | :--- | :--- | :--- |
| **48-D Feature Extraction + SVM** | 391 vectors | **12.4 ms** | **97.2%** (Empirically verified on 1,074 mulberry leaves) | Intel Core i5 / Windows 11 |
| **MobileNetV3-Small** | 1.52 Million | **21.1 ms** | **96.5% – 98.0%** (Literature citation from general crop transfer learning) | Intel Core i5 / PyTorch CPU |
| **EfficientNet-B0** | 4.01 Million | **87.85 ms** | **97.5% – 98.8%** (Literature citation from general crop transfer learning) | Intel Core i5 / PyTorch CPU |

**Conclusion:** The 48-D SVM provides the highest operational efficiency for CPU deployment: it consumes only 267 KB of memory, requires zero GPU acceleration, evaluates in 12.4 ms, and provides calibrated probability estimates.
