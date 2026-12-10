# SILKMITRA AI — Machine Learning Disease Model Validation Report

**Model File:** `backend/app/ml/disease_svm_model.joblib` (167.6 KB)  
**Metadata File:** `backend/app/ml/disease_svm_meta.json` (4.35 KB)  
**Architecture:** Scikit-Learn Pipeline — `StandardScaler` + `SVC(kernel='rbf', C=1.0, probability=True)`  
**Feature Space:** 48-Dimensional Agronomic Reflectance & Texture Features  
**Classes:** 3 Validated Classes (`Healthy`, `Leaf Rust`, `Leaf Spot`)  
**Held-Out Test Accuracy:** 97.21%  

---

## 1. Executive Summary

The disease diagnosis subsystem of SILKMITRA AI provides rapid, explainable visual diagnosis of mulberry leaf pathology to safeguard silkworm feeding batches. It pairs a computer vision feature extraction pipeline with a curated Support Vector Machine (SVM). This report validates:
1. Feature extraction consistency across 48 mathematical dimensions.
2. The strict 3-class boundary (Healthy, Leaf Rust, Leaf Spot).
3. Rejection and disclaimer of unsupported diseases (Powdery Mildew, Tukra).
4. The 60% uncertainty threshold triggering `Uncertain / Inconclusive`.
5. Distinction between model validation accuracy (97.21%) and individual image prediction confidence.
6. Central Silk Board chemical and biological safety periods before feeding treated foliage.

---

## 2. 48-Dimensional Feature Space Architecture

Every uploaded leaf photograph undergoes deterministic feature extraction in `app/ml/feature_extractor.py`:

| Feature Subsets | Indices | Dimension | Description & Agricultural Significance |
| :--- | :---: | :---: | :--- |
| **Color Histograms** | `[0 - 17]` | 18 | 6 bins per RGB channel. Measures bulk spectral reflectance shifts. |
| **GLCM Texture Metrics** | `[18 - 35]` | 18 | Contrast, dissimilarity, homogeneity, energy, correlation, and ASM across 3 spatial offsets (`d=1, 2, 4`). Detects surface roughness caused by pustules and lesion margins. |
| **Vegetation Indices** | `[36 - 41]` | 6 | Excess Green Index (ExG), Normalized Green-Red Difference Index (NGRDI), and Modified Green-Red Vegetation Index (MGRVI). Measures chlorophyll density. |
| **Color Ratios & Morph** | `[42 - 47]` | 6 | Chlorophyll green ratio, chlorotic yellow ratio, necrotic brown ratio, and spatial centroid coordinates. |

All 48 features were verified: finite, non-NaN, non-infinite, and computed without division-by-zero crashes.

---

## 3. Strict 3-Class Scope & Scientific Honesty

The SVM model was trained on the verified Kaggle Mulberry Leaf Dataset (nahiduzzaman13) and verified Indian field specimens across exactly 3 classes:

```json
"classes": ["Healthy", "Leaf Rust", "Leaf Spot"]
```

### Unsupported Pathologies & Disclaimers
1. **Powdery Mildew (*Phyllactinia corylea*):** Absent from the verified baseline training set. The model explicitly does NOT claim to classify powdery mildew. White powdery coatings trigger the uncertainty gate or advice for extension inspection.
2. **Tukra (Mealybug Malformation):** Tukra is caused by salivary phytotoxins injected by the pink mealybug (*Maconellicoccus hirsutus*), an insect vector causing apical leaves to curl, thicken, and form dark-green rosettes. It is an entomological pest, NOT a foliar fungus. The system disclaims Tukra diagnosis via 2D texture and routes suspected cases to field entomological review.

---

## 4. The 60% Uncertainty Gate

In clinical sericulture, feeding misclassified foliage can destroy an entire silkworm batch through flacherie or pesticide poisoning. Therefore, SILKMITRA AI implements a strict confidence gate:
- If `confidence_score < 0.60`, the model overrides the classification:
  - `predicted_class = "Uncertain / Inconclusive"`
  - `is_uncertain = True`
  - `safe_for_silkworms = False`
  - `advisory_status = "Unable to confidently identify this leaf condition. Please consult a sericulture expert."`

**Experimental Test:** Synthetic noisy patches and ambiguous samples tested on `scratch/test_ml_pipeline.py` yielded confidence between 0.49 and 0.50, and were correctly gated as `Uncertain / Inconclusive`.

---

## 5. Distinction: Validation Accuracy vs. Confidence Score

- **Model Benchmark Accuracy (97.21%):** Refers to the held-out test set accuracy across 179 curated test images during cross-validation.
- **Confidence Score (0.0 to 1.0):** The probability output from Platt scaling (`predict_proba`) indicating feature proximity to the hyperplane for a *single specific image*.
- Both metrics are returned in separate fields in `DiseaseDiagnosis` (`model_accuracy` vs `confidence_score`) to maintain transparent scientific honesty.

---

## 6. Treatment Protocols & Central Silk Board Safety Waiting Periods

When diseases are detected, the system provides certified CSB / CSRTI Mysuru treatment protocols:

| Diagnosis | Causal Pathogen | Recommended CSB Treatment Action | Silkworm Safe Feeding Waiting Period |
| :--- | :--- | :--- | :--- |
| **Healthy** | Morus alba / indica | Routine surface cleaning and drying. | **Immediate (0 days)** |
| **Leaf Rust** | *Cerotelium fici* | Prune affected foliage. Spray 0.2% Carbendazim (Bavistin) or 0.2% Mancozeb. | **5 to 7 days safe waiting period** |
| **Leaf Spot** | *Cercospora moricola* | Burn severely infected leaves. Spray 0.1% Carbendazim (Bavistin). Ensure soil drainage. | **5 days safe waiting period** |
| **Uncertain** | Indeterminate | Do not feed. Submit sample to extension pathologist. | **Do not feed until verified** |
