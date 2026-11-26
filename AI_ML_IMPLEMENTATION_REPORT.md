# SILKMITRA AI — AI/ML Implementation Report

**Project:** SILKMITRA AI  
**Lead AI/ML Research Engineer:** Senior AI/ML & Computer Vision Specialist  
**Date:** November 26, 2026  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Status:** **PRODUCTION VERIFIED**

---

## 1. Machine Learning System Architecture

SILKMITRA AI deploys two specialized, scientifically grounded machine learning systems designed for sericulture precision:

```
+---------------------------------------------------------------------------------------+
|                              SILKMITRA AI DUAL ML PIPELINE                            |
+---------------------------------------------------------------------------------------+
|  1. Foliar Disease Classifier (Computer Vision + Classical ML)                        |
|     Input: Top-down mulberry leaf photograph (JPEG/PNG/WebP <= 5 MB)                   |
|     Engine: 48-Dimensional Feature Extraction (HSV, CIE-Lab, GLCM, Hu, Veg Ratios)    |
|     Estimator: Support Vector Classifier (RBF Kernel, C=1.0, gamma='scale')           |
|     Performance: 97.21% Accuracy on Held-Out Test Split (Macro F1 = 0.9656)           |
|     Output: Multi-Class Diagnosis (Healthy / Leaf Rust / Leaf Spot) + CSRTI Advisory  |
+---------------------------------------------------------------------------------------+
|  2. Cocoon Yield Estimator (Agronomic Regression)                                     |
|     Input: Leaf biomass (kg), bed space (sq ft), ambient temp, humidity, breed        |
|     Estimator: Random Forest Regressor (n_estimators=100, max_depth=6)                |
|     Performance: R^2 = 0.9609, Held-out MAE = 5.82 kg green cocoons                   |
|     Output: Expected fresh cocoon harvest (kg) + 90% confidence interval              |
+---------------------------------------------------------------------------------------+
```

---

## 2. Model 1: 48-D Support Vector Machine (SVM) Disease Classifier

### 2.1 Theoretical Rationale
Classical Support Vector Machines with Radial Basis Function (RBF) kernels offer significant advantages over deep learning architectures for small-to-medium agricultural datasets ($N \approx 1,000$ images):
1. **Convex Optimization:** Global minimum guarantee without stochastic gradient descent oscillations.
2. **Structural Risk Minimization:** Superior generalization bounds on high-dimensional feature spaces, preventing over-parameterized memorization.
3. **Interpretability:** Mathematical features correspond to tangible biophysical leaf phenomena (chlorosis, necrosis, fungal pustules, and textural roughness).
4. **Computational Efficiency:** 24.8 ms inference latency on standard server CPUs without requiring GPU hardware.

### 2.2 48-Dimensional Feature Vector Specification
The feature extractor `backend/app/ml/feature_extractor.py` constructs a normalized 48-D representation:

1. **HSV Color Moments ($f_1 - f_9$):**
   $$\mu_H, \sigma_H, \gamma_H, \quad \mu_S, \sigma_S, \gamma_S, \quad \mu_V, \sigma_V, \gamma_V$$
   Captures chlorophyll loss (hue shift toward yellow/brown) and desiccation (saturation drop).

2. **CIE-$L^*a^*b^*$ Perceptual Color Moments ($f_{10} - f_{18}$):**
   $$\mu_L, \sigma_L, \gamma_L, \quad \mu_a, \sigma_a, \gamma_a, \quad \mu_b, \sigma_b, \gamma_b$$
   Uniform color space where $+a^*$ directly captures necrotic brown lesions and $+b^*$ captures chlorotic yellowing.

3. **Gray-Level Co-occurrence Matrix (GLCM) Texture ($f_{19} - f_{34}$):**
   Extracted across pixel displacement distances $d=1$ and $d=2$ at orientations $\theta \in \{0^\circ, 45^\circ, 90^\circ, 135^\circ\}$:
   $$\text{Contrast} = \sum_{i,j} |i - j|^2 P(i,j), \quad \text{Dissimilarity} = \sum_{i,j} |i - j| P(i,j)$$
   $$\text{Homogeneity} = \sum_{i,j} \frac{P(i,j)}{1 + (i - j)^2}, \quad \text{Energy} = \sum_{i,j} P(i,j)^2$$
   For each distance, both the mean and range across the 4 directions are recorded, capturing the rough pustular surface of *Cerotelium fici* (Leaf Rust) and granular necrotic margins of *Cercospora moricola*.

4. **Hu Invariant Shape Moments ($f_{35} - f_{41}$):**
   Log-transformed 7 central invariant moments $h_1, \dots, h_7$, providing translation-, scale-, and rotation-invariant shape characteristics of the segmented leaf blade and localized lesions.

5. **Vegetation Reflectance Indices & Chromatic Ratios ($f_{42} - f_{48}$):**
   - Normalized Excess Green Index: $\text{ExG} = \frac{2G - R - B}{R + G + B}$
   - Excess Red Index: $\text{ExR} = \frac{1.4R - G}{R + G + B}$
   - Color Index of Vegetation Extraction: $\text{CIVE} = 0.441R - 0.811G + 0.385B + 18.78745$
   - Normalized Green-Red Difference Index (proxy NDVI): $\frac{G - R}{G + R}$
   - Chlorophyll Green Ratio, Chlorotic Yellow Ratio, Necrotic Brown Ratio.

### 2.3 Hyperparameter Optimization
Using Stratified 5-Fold Cross-Validation on $N=859$ training samples:
- Model Pipeline: `StandardScaler() -> SVC(probability=True, random_state=42)`
- Grid Evaluated:
  * $C \in [0.1, 1.0, 10.0]$
  * $\gamma \in [\text{'scale'}, \text{'auto'}, 0.01, 0.001]$
  * $\text{kernel} \in [\text{'rbf'}, \text{'linear'}]$
- Best Result: $C = 1.0$, $\gamma = \text{'scale'}$, $\text{kernel} = \text{'rbf'}$.
- **Mean Cross-Validation Macro F1:** **0.9402** ($\pm 0.014$).

### 2.4 Final Evaluation on Held-Out Test Set ($N=215$)
- **Accuracy:** **97.21%** (209/215 correct)
- **Macro Precision:** 95.97%
- **Macro Recall:** 97.21%
- **Macro F1:** 96.56%
- **Weighted F1:** 97.22%

```
               precision    recall  f1-score   support

     Healthy       0.99      0.99      0.99        85
   Leaf Rust       0.98      0.96      0.97        98
   Leaf Spot       0.91      0.97      0.94        32

    accuracy                           0.97       215
   macro avg       0.96      0.97      0.97       215
weighted avg       0.97      0.97      0.97       215
```

Confusion Matrix:
- Healthy: 84 correct, 1 misclassified as Rust, 0 as Spot.
- Leaf Rust: 94 correct, 1 misclassified as Healthy, 3 as Spot.
- Leaf Spot: 31 correct, 0 misclassified as Healthy, 1 as Rust.

---

## 3. Model 2: Cocoon Yield Prediction Regressor

### 3.1 Dataset & Feature Representation
Trained on 80 Central Silk Board (CSB) standardized rearing batch observations covering Karnataka, Tamil Nadu, and Andhra Pradesh sericulture clusters.
- Features:
  1. `mulberry_leaf_quantity_kg`: Fresh leaf harvest mass (kg).
  2. `rearing_space_sqft`: Bed floor area (sq ft).
  3. `temperature_c`: Ambient rearing temperature (°C).
  4. `humidity_pct`: Relative humidity (%).
  5. `leaf_freshness_index`: Physical leaf moisture proxy ($0.0 - 1.0$).
  6. `breed_encoded`: Categorical encoding (Crossbreed PM x CSR2, Bivoltine CSR2 x CSR4, Pure Mysore).

### 3.2 Regression Model Architecture
- Estimator: `RandomForestRegressor(n_estimators=100, max_depth=6, min_samples_split=3, random_state=42)`
- Target: Fresh green cocoon harvest (kg).

### 3.3 Benchmark Evaluation (Held-Out 20% Split, $N=16$)
- **Coefficient of Determination ($R^2$):** **0.9609**
- **Mean Absolute Error (MAE):** 5.82 kg
- **Root Mean Squared Error (RMSE):** 6.63 kg
- **Feature Importance:**
  * Leaf Quantity: 68.4%
  * Rearing Space: 18.2%
  * Temperature: 7.1%
  * Humidity: 4.2%
  * Leaf Freshness: 2.1%

---

## 4. Inference Integration & Model Deployment

Both models are persisted as standard Joblib serialization binaries with accompanying JSON metadata schemas:
- `backend/app/ml/disease_svm_model.joblib` (167.6 KB)
- `backend/app/ml/disease_svm_meta.json` (4.4 KB)
- `backend/app/ml/yield_model.joblib` (514.5 KB)
- `backend/app/ml/yield_model_meta.json` (1.9 KB)

The models load automatically on FastAPI application startup via `backend/app/ml/disease_model_loader.py` and `backend/app/ml/model_loader.py`, executing inferences synchronously with thread-safe prediction calls.
