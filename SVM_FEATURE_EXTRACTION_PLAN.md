# SILKMITRA AI — SVM Feature Extraction & Classification Plan (Step 1)

**Document Version:** 1.0.0  
**Audit Date:** November 24, 2026  
**Auditor:** Senior AI/ML Engineer, Computer Vision Researcher & Pattern Recognition Specialist  
**Target Classifier:** Multi-Class Support Vector Machine (Scikit-Learn `SVC`)  
**Task:** Fine-Grained Clinical Pathogen Classification on YOLO-Cropped Lesion Regions

---

## 1. Executive Summary & Scientific Rationale

In the planned dual-stage architecture for SILKMITRA AI, **Stage 1 (YOLO)** localizes candidate lesion regions on the mulberry leaf, and **Stage 2 (SVM)** performs fine-grained feature extraction and multi-class classification.

### Why Combine YOLO with an SVM Classifier?
1. **Explainable Agronomic Feature Vectors:** Unlike black-box end-to-end deep networks, an SVM trained on explicit mathematical descriptors (color moments, texture matrices, and contour invariants) produces verifiable, scientifically explainable classifications directly correlated with Central Silk Board pathological literature.
2. **Lightweight & High-Speed Execution:** Feature extraction on small cropped lesion patches ($64 \times 64$ to $128 \times 128$ px) coupled with an SVM inference call executes in **$< 5$ milliseconds on standard CPU hardware**, eliminating the need for expensive GPU cloud instances in rural sericulture deployments.
3. **High Sample Efficiency:** SVMs with Radial Basis Function (RBF) kernels exhibit superior generalization in small-to-medium sample regimes ($\sim 2,000$ to $5,000$ samples) where very deep networks often overfit.

---

## 2. Feature Extraction Methodology

For each candidate lesion region cropped by YOLO proposal coordinates, a 48-dimensional feature vector $\mathbf{x} \in \mathbb{R}^{48}$ is computed across four complementary feature families:

```
[Cropped Lesion ROI]
         |
         +---> 1. Color Moments (RGB + HSV + Lab) -------------> 18 Features
         |
         +---> 2. GLCM Texture Descriptors ----------------------> 16 Features
         |
         +---> 3. Hu Invariant Shape Moments --------------------> 7 Features
         |
         +---> 4. Physical Reflectance & Chlorophyll (ExG/ExR) -> 7 Features
         |
         v
[Concatenated Feature Vector: x in R^48] ---> [StandardScaler] ---> [RBF SVM]
```

---

### Family 1: Multi-Space Color Moments (18 Features)
Color is the most prominent diagnostic differentiator among foliar sericulture diseases:
* *Powdery Mildew* exhibits high luminance ($L^*$) and near-zero saturation.
* *Leaf Rust* exhibits distinct reddish-brown hues ($H \approx 10^\circ - 25^\circ$) with high saturation.
* *Cercospora Leaf Spot* presents dark necrotic brown centers ($H \approx 20^\circ - 35^\circ$) surrounded by a chlorotic yellow halo ($H \approx 50^\circ - 60^\circ$).

For each of the 3 channels in **HSV** and **CIE-Lab** color spaces, compute the first 3 statistical moments:
1. **Mean ($\mu$):** Average color intensity:
   $$\mu_c = \frac{1}{N} \sum_{i=1}^N p_i^{(c)}$$
2. **Standard Deviation ($\sigma$):** Color variance and spread:
   $$\sigma_c = \sqrt{\frac{1}{N} \sum_{i=1}^N (p_i^{(c)} - \mu_c)^2}$$
3. **Skewness ($s$):** Asymmetry of color distribution (identifies high-contrast halos):
   $$s_c = \frac{1}{N \sigma_c^3} \sum_{i=1}^N (p_i^{(c)} - \mu_c)^3$$

$$\text{Subtotal:} \quad 2\ \text{color spaces} \times 3\ \text{channels} \times 3\ \text{moments} = \mathbf{18\ Features}$$

---

### Family 2: GLCM Texture Features (16 Features)
The **Gray-Level Co-occurrence Matrix (GLCM)** quantifies the spatial relationship and frequency of pixel gray-level combinations, capturing fungal morphology:
* *Powdery Mildew* possesses a soft, diffuse, high-homogeneity mycelial surface.
* *Cercospora* possesses rough, high-contrast borders between dead necrotic tissue and living leaf parenchyma.
* *Leaf Rust* exhibits granular, high-dissimilarity pustule spikes.

Convert the lesion ROI to 8-bit grayscale ($N_g = 64$ quantized levels) and compute normalized co-occurrence matrices $P(i, j | d, \theta)$ across distance $d = 1$ and 4 orientations $\theta \in \{0^\circ, 45^\circ, 90^\circ, 135^\circ\}$:
1. **Contrast:** Measures local variations:
   $$\text{Contrast} = \sum_{i,j} |i - j|^2 P(i,j)$$
2. **Dissimilarity:** Linear measure of local variations:
   $$\text{Dissimilarity} = \sum_{i,j} |i - j| P(i,j)$$
3. **Homogeneity (Inverse Difference Moment):** Measures closeness of element distribution to diagonal:
   $$\text{Homogeneity} = \sum_{i,j} \frac{P(i,j)}{1 + (i - j)^2}$$
4. **Energy (Angular Second Moment):** Measures textural uniformity:
   $$\text{Energy} = \sum_{i,j} P(i,j)^2$$

Compute the mean and range (directional variance) across the 4 angles for each descriptor.

$$\text{Subtotal:} \quad 4\ \text{metrics} \times 2\ \text{statistics (mean + range)} \times 2\ \text{distances} = \mathbf{16\ Features}$$

---

### Family 3: Hu Invariant Shape Moments (7 Features)
Hu's 7 invariant moments are invariant to translation, scale, and rotation. They quantify lesion geometry:
* *Cercospora Spots* are circular/elliptical ($Hu_1 \approx \text{constant}$).
* *Tukra Infestation* produces irregular, asymmetric leaf curling ($Hu_2 - Hu_7$ show pronounced divergence).
* *Powdery Mildew* forms diffuse, amorphous colonies with high boundary irregularity.

Lesions are thresholded using Otsu's method to produce a binary lesion mask, from which the 7 Hu moments are extracted:

$$\phi_1 = \eta_{20} + \eta_{02}$$
$$\phi_2 = (\eta_{20} - \eta_{02})^2 + 4\eta_{11}^2$$
$$\dots \quad \phi_7$$

Take the log-transform $h_i = -\text{sign}(\phi_i) \log_{10}|\phi_i|$ to stabilize numerical scaling.

$$\text{Subtotal:} \quad \mathbf{7\ Features}$$

---

### Family 4: Vegetation Reflectance & Chlorophyll Indices (7 Features)
Leveraging the existing SILKMITRA AI computer vision engine (`image_service.py`), compute foliar vegetative indices:
1. **Excess Green Index ($ExG$):** $ExG = 2G - R - B$
2. **Excess Red Index ($ExR$):** $ExR = 1.4R - G$
3. **Excess Green minus Excess Red ($ExGR$):** $ExGR = ExG - ExR$
4. **Normalized Difference Green-Red Index ($NDGRI$):** $\frac{G - R}{G + R + 10^{-5}}$
5. **Color Index of Vegetation Extraction ($CIVE$):** $0.441R - 0.811G + 0.385B + 18.78$
6. **Modified Excess Green Index ($MExG$):** $1.262G - 0.884R - 0.311B$
7. **Vegetation Index ($VEG$):** $\frac{G}{R^{0.667} B^{0.333} + 10^{-5}}$

$$\text{Subtotal:} \quad \mathbf{7\ Features}$$

---

$$\mathbf{Total\ Feature\ Vector\ Dimensionality:\ D = 18 + 16 + 7 + 7 = 48\ Features}$$

---

## 3. SVM Training & Optimization Strategy

1. **Feature Standardization:**
   * Fit a `StandardScaler` exclusively on the training feature matrix $\mathbf{X}_{\text{train}} \in \mathbb{R}^{N \times 48}$:
     $$z = \frac{x - \mu}{\sigma}$$
   * Store scaler parameters (`scaler.joblib`) to transform test/production vectors without data leakage.
2. **Kernel Selection:**
   * **Radial Basis Function (RBF) Kernel:** $K(\mathbf{x}_i, \mathbf{x}_j) = \exp(-\gamma \|\mathbf{x}_i - \mathbf{x}_j\|^2)$. Non-linear RBF kernel is optimal due to the complex multi-modal interactions between texture and color features.
3. **Hyperparameter Grid Search (5-Fold Stratified Cross-Validation):**
   * Regularization parameter $C \in \{0.1, 1.0, 10.0, 100.0, 1000.0\}$
   * Kernel coefficient $\gamma \in \{0.001, 0.01, 0.1, 1.0, \text{'scale'}, \text{'auto'}\}$
4. **Probability Calibration:**
   * Enable Platt scaling (`probability=True`) via logistic sigmoid fitting over SVM decision values. This allows SILKMITRA AI to return confidence probabilities (e.g. *94.2% Powdery Mildew, 4.1% Healthy, 1.7% Rust*) rather than hard binary outputs.
5. **Class Imbalance Handling:**
   * Set `class_weight='balanced'` in `SVC` to automatically penalize misclassifications proportionally to class frequencies:
     $$w_c = \frac{N}{N_c \cdot K}$$

---

## 4. Pipeline Integration: YOLO $\rightarrow$ Feature Extraction $\rightarrow$ SVM

```python
# Conceptual Inference Flow for Stage 2 (To be implemented in Step 2)
def classify_leaf_pathology(image_np, yolo_boxes):
    results = []
    for box in yolo_boxes:
        ymin, xmin, ymax, xmax = box.coordinates
        roi = image_np[ymin:ymax, xmin:xmax]
        
        # 1. Extract 48-dim feature vector
        features = extract_48_features(roi)
        
        # 2. Scale features using pre-fitted scaler
        scaled_features = scaler.transform([features])
        
        # 3. Predict class and calibrated probability
        predicted_class = svm_model.predict(scaled_features)[0]
        probabilities = svm_model.predict_proba(scaled_features)[0]
        
        results.append({
            "box": box,
            "disease": predicted_class,
            "confidence": float(np.max(probabilities)),
            "all_probabilities": probabilities.tolist()
        })
    return results
```

---

## 5. Strict Step 1 Boundaries

* **No feature extraction scripts have been executed.**
* **No SVM model has been trained or serialized in this step.**
* This document establishes the mathematical formulation and feature dictionary to be utilized once genuine leaf disease imagery is available.
