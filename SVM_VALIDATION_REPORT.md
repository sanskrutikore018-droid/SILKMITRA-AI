# SILKMITRA AI — SVM DISEASE CLASSIFIER VALIDATION REPORT

**Model Artifact:** [`backend/app/ml/disease_svm_model.joblib`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/disease_svm_model.joblib)  
**Training Pipeline:** [`backend/app/ml/train_svm_disease_model.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/train_svm_disease_model.py)  
**Feature Extractor:** `48` agronomic features (18 HSV/CIE-Lab color moments, 16 GLCM texture descriptors, 7 Hu moments, 7 vegetation/pigment indices)

---

## 1. Cross-Validation & Held-Out Performance Metrics (Directly Verified)

Verified computationally against `extracted_features_cache.npz` (`1,074` unique samples; `859` train / `215` held-out test via stratified 80/20 split, `random_state=42`):

| Evaluation Protocol | Metric | Measured Result |
| :--- | :--- | :---: |
| **5-Fold Stratified Cross-Validation (`N=859` Train)** | CV Accuracy (Mean ± Std) | **`0.9511 ± 0.0154`** (`95.11%`) |
| **5-Fold Stratified Cross-Validation (`N=859` Train)** | CV Macro F1 (Mean ± Std) | **`0.9402 ± 0.0152`** (`94.02%`) |
| **Held-Out Test Split (`N=215`)** | Accuracy | **`0.9721`** (`97.21%`, `209/215` correct) |
| **Held-Out Test Split (`N=215`)** | Macro Precision / Recall / F1 | **`0.9597`** / **`0.9721`** / **`0.9656`** |
| **Held-Out Test Split (`N=215`)** | Weighted Precision / Recall / F1 | **`0.9727`** / **`0.9721`** / **`0.9722`** |
| **Held-Out Test Split (`N=215`)** | Multi-Class ROC-AUC (Macro OvR) | **`0.9954`** |
| **Held-Out Test Split (`N=215`)** | Probability Log-Loss | **`0.1265`** |
| **Leak-Free SHA Verification (`N=215`)** | Test Subset Without Exact SHA-256 Overlap | **`0.9721` Acc / `0.9656` Macro F1** (`0` SHA duplicates) |

---

## 2. Per-Class Performance & Confusion Matrix (`N=215`)

| True \ Predicted | Healthy | Leaf Rust | Leaf Spot | Support | Precision | Recall | F1-Score |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Healthy** | `84` | `1` | `0` | `85` | `98.82%` | `98.82%` | `98.82%` |
| **Leaf Rust** | `1` | `94` | `3` | `98` | `97.92%` | `95.92%` | `96.91%` |
| **Leaf Spot** | `0` | `1` | `31` | `32` | `91.18%` | `96.88%` | `93.94%` |

- **Uncertainty Gate (`CONFIDENCE_THRESHOLD = 0.60`):** `8 / 215` (`3.7%`) test samples fall below `0.60` predicted probability and trigger `"Uncertain / Inconclusive"` safely (`safe_for_silkworms = False`) in `disease_model_loader.py`.

---

## 3. Anti-Leakage & Generalization Assessment

- **Verified Safe Practices:** Exact duplicate exclusion (`17` files), deterministic stratified 80/20 split, `StandardScaler` encapsulated inside `Pipeline`, balanced class weights (`class_weight='balanced'`), best grid (`C=1.0, gamma='scale', kernel='rbf'`).
- **Remaining Limitations Blocking Full Scientific Validation:**
  1. **Zero Independent External Test Set:** All `1,074` images originate from one geographic campaign (BSDB Rajshahi, Bangladesh; DSLR shoots `>=1986 px`). Zero held-out smartphone photographs from Karnataka/Maharashtra farms have been evaluated.
  2. **Perceptual Burst Near-Duplicates:** `1 / 215` test samples shares `dhash` distance `3` with a training sample (`IMG_1793.JPG` / `IMG_1794.JPG`). Camera burst-series grouping is missing from dataset metadata.
  3. **Incomplete Disease Taxonomy:** Cannot recognize Powdery Mildew (`Phyllactinia corylea`), Tukra (`Maconellicoccus hirsutus`), or nutritional chlorosis, often misclassifying or pushing out-of-distribution inputs toward `"Leaf Spot"` / `"Uncertain"`.
  4. **Sklearn Future Notice:** Python 3.14 / scikit-learn flags `SVC(probability=True)` deprecation in scikit-learn `1.9+` (favoring `CalibratedClassifierCV`).
