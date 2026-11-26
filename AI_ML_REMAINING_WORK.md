# SILKMITRA AI — AI/ML Architecture & Remaining Work Specification

**Document Version:** 1.0.0  
**Audit Date:** November 24, 2026  
**Auditor:** Senior AI/ML Research Engineer & Computer Vision Specialist  
**Tech Stack:** Scikit-Learn 1.5.2, NumPy 2.1.3, Pillow 11.0.0, PyTorch / Ultralytics YOLOv8 (Planned)  
**Current Module Completion:**
* **Yield Prediction Model (Random Forest):** **80% Complete**
* **Mulberry Physical Leaf Reflectance (ExG & KMeans):** **50% Complete**
* **Pathogen Object Detection & Classification (YOLO + SVM):** **0% Complete (Pending)**

---

## 1. Executive Summary & Model Reality Check

A strict, transparent technical audit of the SILKMITRA AI repository reveals the exact state of machine learning implementations:

### Active & Verified ML Models:
1. **Cocoon Yield Prediction Model:**
   * **Algorithm:** Scikit-Learn `RandomForestRegressor`.
   * **Serialized Weights:** `backend/app/ml/yield_model.joblib` (Present, 1.4 MB).
   * **Metadata:** `backend/app/ml/yield_model_meta.json` (Present).
   * **Performance:** $R^2 = 0.9609$, Mean Absolute Error (MAE) = 2.19 kg cocoon yield.
   * **Inputs:** DFL count, mulberry variety, silkworm breed, season, soil type, irrigation, farm size.
   * **Status:** **Fully operational and serving live predictions.**

2. **Mulberry Leaf Reflectance & Color Segmentation:**
   * **Algorithm:** Excess Green Index ($ExG = 2G - R - B$), Green Leaf Coverage Ratio, MiniBatchKMeans (K=5 color centroids).
   * **Implementation:** `backend/app/services/image_service.py`.
   * **Status:** **Fully operational.** Computes leaf chlorophyll health and discoloration indices.

### Planned but Unimplemented ML Models:
1. **YOLO Lesion Detection Model:**
   * **Current State:** **0% implemented.** There are no YOLO weights (`.pt`, `.onnx`), no PyTorch or Ultralytics dependencies installed, and no dataset annotation files.
2. **SVM Pathogen Classifier:**
   * **Current State:** **0% implemented.** No SVM model weights or feature extraction pipelines exist.

The remaining **AI/ML work constitutes the most critical technical milestone** to elevate SILKMITRA AI from a physical color diagnostic tool to a true clinical sericulture pathology platform.

---

## 2. Target Pathogen Diseases in Indian Sericulture

In accordance with Central Silk Board and CSRTI agronomic manuals, the AI/ML model must detect and classify the 4 primary foliar pathogens affecting mulberry (*Morus alba*):

| Disease Name | Causal Organism | Visual Pathology & Symptoms | Criticality to Silkworms |
| :--- | :--- | :--- | :--- |
| **Cercospora Leaf Spot** | *Cercospora moricola* | Dark brown, circular/irregular necrotic spots with grayish centers; yellow halo around spots. | High. Causes early leaf drop; leaves lose moisture and nutrition. |
| **Powdery Mildew** | *Phyllactinia corylea* | White flour-like powdery patches on the lower surface of leaves; turns grayish brown. | Critical. Silkworms feeding on mildew-infected leaves suffer severe digestive disorders and flacherie. |
| **Leaf Rust** | *Cerotelium fici* | Reddish-brown pinhead pustules on the abaxial leaf surface; leaves turn yellow and dry prematurely. | Moderate-High. Occurs in winter/rainy seasons; drastic drop in leaf moisture. |
| **Tukra (Mealybug)** | *Maconellicoccus hirsutus* | Curling and crinkling of apical leaves; dark green thickened foliage; flattened stem tips. | Severe. Leaves become toxic to silkworm larvae; causes stunted larval growth. |

---

## 3. Two-Stage Hybrid Inference Architecture (YOLOv8 + SVM)

To achieve high accuracy on resource-constrained agricultural servers and edge devices, SILKMITRA AI utilizes a **Two-Stage Hybrid Diagnostic Pipeline**:

```
[Raw Mulberry Leaf Image]
           |
           v
+-----------------------------------------------------------+
| STAGE 1: LESION LOCALIZATION (YOLOv8n / YOLOv8s)          |
| - Preprocess to 640x640 RGB                               |
| - Fast spatial inference to identify candidate lesions    |
| - Outputs: Bounding boxes [ymin, xmin, ymax, xmax], conf  |
+-----------------------------------------------------------+
           |
           | Crop Region of Interest (ROI) for each lesion
           v
+-----------------------------------------------------------+
| STAGE 2A: HANDCRAFTED TEXTURE & COLOR FEATURE EXTRACTION  |
| - GLCM (Gray-Level Co-occurrence Matrix): Contrast,      |
|   Dissimilarity, Homogeneity, Energy, Correlation         |
| - Color Histograms: HSV & Lab color space distributions   |
| - Hu Moments: Invariant shape and contour features        |
+-----------------------------------------------------------+
           |
           | 48-Dimensional Feature Vector per Lesion
           v
+-----------------------------------------------------------+
| STAGE 2B: PATHOGEN CLASSIFIER (Support Vector Machine)    |
| - Scikit-Learn SVC with Radial Basis Function (RBF) kernel|
| - Multi-class probability calibration (Platt scaling)     |
| - Classifies: Leaf Spot, Powdery Mildew, Rust, Tukra      |
+-----------------------------------------------------------+
           |
           v
[Final Diagnostic Result: Disease Class, Severity %, Actionable CSB Treatment Plan]
```

---

## 4. Step-by-Step AI/ML Development Plan

### Step 1: Dataset Acquisition & Annotation
1. **Data Sources:**
   * Field images from CSRTI Mysore, Central Sericultural Research Station Berhampore, and sericulture belts of Ramanagara, Kolar, and Chikkaballapur.
   * Public agricultural datasets (PlantVillage Mulberry subset, Mendeley Plant Pathology).
   * Minimum target: 2,500 high-resolution annotated leaf images across all 4 disease classes and healthy controls.
2. **Annotation Protocol:**
   * Annotate bounding boxes using CVAT or Roboflow in YOLO format:
     `class_id x_center y_center width height` (normalized 0.0 to 1.0).
   * Classes: `0: healthy`, `1: cercospora_spot`, `2: powdery_mildew`, `3: leaf_rust`, `4: tukra`.

### Step 2: YOLOv8 Training Pipeline
* **Script Path:** `backend/app/ml/train_yolo.py`
* **Configuration:**
  * Base Model: `yolov8n.pt` (Nano) or `yolov8s.pt` (Small) for rapid inference.
  * Image Size: `imgsz=640`
  * Epochs: 150 with Early Stopping (patience=20).
  * Augmentations: Random HSV shift, horizontal flips, perspective transforms, mosaic augmentation.
  * Export: Export best weights to `backend/app/ml/yolov8_mulberry_best.onnx` for high-throughput CPU/GPU inference.

### Step 3: Feature Extraction & SVM Training Pipeline
* **Script Path:** `backend/app/ml/train_svm.py`
* **Feature Engineering:**
  * Extract 16 GLCM features (4 distances $\times$ 4 angles).
  * Extract 24 Color histogram bins (8 Hue, 8 Saturation, 8 Value).
  * Extract 8 Hu contour shape moments.
  * Standardize features using `StandardScaler`.
* **Model Training:**
  * `SVC(C=10.0, kernel='rbf', gamma='scale', probability=True)`
  * 5-fold cross-validation targeting $>92\%$ macro F1-score.
  * Serialization: `backend/app/ml/svm_pathogen_classifier.joblib`.

### Step 4: Hybrid Inference Engine Integration
* **Service Path:** `backend/app/services/pathogen_service.py`
* **Inference Workflow:**
  1. Receive image bytes from `POST /api/v1/leaf-analysis`.
  2. Run YOLOv8 ONNX model to extract lesion boxes.
  3. If no lesions found and ExG $> 0.2 \rightarrow$ Classify as **Healthy Leaf**.
  4. If lesions found: Crop each lesion, compute feature vector, pass to SVM.
  5. Compute **Disease Severity Index (DSI)**:
     $$DSI = \frac{\sum (\text{Lesion Area})}{\text{Total Leaf Area}} \times 100\%$$
  6. Map DSI to CSB Severity Scale:
     * $0\%$: Healthy
     * $< 5\%$: Grade 1 (Low Severity — Mechanical removal)
     * $5\% - 20\%$: Grade 2 (Moderate Severity — Organic spray)
     * $> 20\%$: Grade 3 (Severe — Recommended chemical fungicide & discard feed)

---

## 5. Yield Prediction Model Enhancements

While the existing Random Forest model performs with an impressive $R^2 = 0.9609$, the following enhancements are scheduled:
1. **Micro-Climate Feature Fusion:** Incorporate 14-day rolling temperature and humidity averages directly from Open-Meteo into the yield inference input.
2. **Silkworm Race Expansion:** Expand training dataset to include emerging bivoltine double hybrids (e.g. FC1 $\times$ FC2) and indigenous multi-voltine strains.
3. **Model Retraining Pipeline:** Automated retraining trigger when farmers submit actual harvest yields in the dashboard.

---

## 6. Priority, File Paths & Effort Estimates

| Task ID | ML Task Description | Target Files | Priority | Est. Hours |
| :---: | :--- | :--- | :---: | :---: |
| **ML-01** | Dataset Collection, Cleaning & Multi-Class Annotation | `backend/data/` | **P0** | 30 hrs |
| **ML-02** | YOLOv8 Lesion Detection Training & ONNX Export | `backend/app/ml/train_yolo.py`<br>`backend/app/ml/yolov8_mulberry_best.onnx` | **P0** | 16 hrs |
| **ML-03** | GLCM/Color Feature Extractor & SVM Training | `backend/app/ml/train_svm.py`<br>`backend/app/ml/svm_classifier.joblib` | **P0** | 14 hrs |
| **ML-04** | Hybrid Two-Stage Inference Engine Integration | `backend/app/services/pathogen_service.py` | **P0** | 12 hrs |
| **ML-05** | Disease Severity Scoring & Treatment Mapping | `backend/app/services/treatment_advisory.py` | **P1** | 8 hrs |
| **ML-06** | Yield Model Climate Interaction Feature Upgrade | `backend/app/ml/train_yield_model.py` | **P2** | 8 hrs |
| **TOTAL** | | | | **88 hrs** |

