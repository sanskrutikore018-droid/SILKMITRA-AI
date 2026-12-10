# SILKMITRA AI — SCIENTIFIC VALIDATION GAP ANALYSIS & ROADMAP

**Roadmap Date:** 2026-12-10  
**Current Scientific Validation Score:** **`32.0%`** (Evidence-based 5-pillar × 20-pt rubric)  
**Target Standard:** Peer-reviewable sericulture ML + agronomic research benchmark

---

## 1. Validation Status Classification

| Category | Modules / Claims |
| :--- | :--- |
| **Literature-Grounded / Software Verified** | CSB/CSRTI microclimate thresholds (`23–28°C`, `70–85% RH`), instar guides, bed hygiene protocols (`Vijetha`/`Ankush`), Chandrike mounting & harvest windows, 48-D feature extraction + confidence gating (`<0.60`), API rate-limiting, EXIF stripping. |
| **Partially Validated (Internal Benchmark Only)** | 48-D RBF SVM leaf classifier (`97.21%` accuracy / `0.9954` macro ROC-AUC on internal Kaggle BSDB Rajshahi split `N=215`; **0 independent external field samples**; missing Powdery Mildew & Tukra). |
| **Not Scientifically Validated** | Active user-defined silkworm capacity formula (`1100 kg / 400 sq ft / 50,000` ignoring breed differences); YOLOv8n foliar detector (`mAP50=0.1123` on general non-mulberry crops); Archived Random Forest cocoon yield regressor (`sample_yield_data.csv`, 100% synthetic). |

---

## 2. Required Experiments & Real-World Field Protocol (Unfinished Research Roadmap)

### Stage A — Independent Mulberry Pathology Dataset & External Validation
1. **Collect Real Regional Mulberry Imagery:** Capture `>=300–500` smartphone leaf images per class across **Karnataka (Ramanagara, Mysuru)** and **Maharashtra (Baramati)** covering **Healthy**, **Leaf Rust (`Cerotelium fici`)**, **Cercospora Leaf Spot (`Cercospora moricola`)**, **Powdery Mildew (`Phyllactinia corylea`)**, and **Tukra (`Maconellicoccus hirsutus`)** + nutrient chlorosis.
2. **Replace Test Fixtures:** Clean `52` synthetic `(100×100)` pytest test JPEGs out of production manifests and record real expert-certified diagnoses (`/api/v1/farmer/collect-sample` + SEO sign-off).
3. **Zero-Leakage Burst Grouping:** Enforce burst/plant-ID grouped splitting (`GroupKFold` / `StratifiedGroupKFold`) so consecutive camera shots (`IMG_1793`/`1794`) never straddle train and test splits.
4. **Independent Cross-Geography Test:** Evaluate existing `disease_svm_model.joblib` directly against real Indian field photos without retraining first to establish true out-of-distribution generalization accuracy.

### Stage B — Mulberry-Specific YOLOv8 Localization Retraining
1. Annotate bounding boxes around actual mulberry lesions across the multi-class Indian dataset (`Roboflow` / `CVAT`, currently `0` files in `roboflow_mulberry/`).
2. Train YOLOv8s / YOLOv8n at `640×640` on GPU (`>=50–100` epochs) with lesion class recall & `mAP50` targets benchmarked against naive whole-leaf cropping.

### Stage C — Multi-Farm Yield & Rearing Capacity Ground Truth Trial
1. Populate [`farmer_cocoon_harvest_collection_template.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv) and [`farmer_rearing_capacity_collection_template.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_rearing_capacity_collection_template.csv) across **at least 60–100 independent rearing batches** spanning seasons (`Kharif`, `Rabi`, `Summer`) and breeds (`PM x CSR2`, `CSR2 x CSR4`, `FC1 x FC2`), measuring **actual good 5th-instar/mounted larvae** and **fresh green cocoon harvest weight (kg)**.
2. Benchmark the user-defined formula (`22 g/worm`, `125 worms/sq ft`) vs. CSB/CSRTI breed norms (`25.56–30.0 g/worm`, `90–100 worms/sq ft`) against observed mortality, flacherie incidence, and shell ratio (`%`).
3. Only after real farm trials exist, train grouped-CV regression baselines and compare MAE/RMSE against mechanistic CSB equations.

### Stage D — Safe Waiting-Period Reconciliation & Sensor Calibration
1. Reconcile `disease_model_loader.py` (`5–7 days` for Bavistin **or Mancozeb**) against `disease_svm_meta.json` (`10–14 days`) and CSRTI Mysuru printed circulars (`5–7 days` Carbendazim vs `10 days` Mancozeb) with certified Sericulture Extension Officers.
2. Pair Open-Meteo outdoor readings with low-cost indoor hygrometer/thermometer logs in sample rearing sheds to quantify indoor-outdoor temperature/RH offsets.
