# SILKMITRA AI — INDEPENDENT VERIFICATION & FORENSIC AUDIT REPORT

**Auditor Role:** Independent Senior AI/ML Auditor, Sericulture Domain Researcher, Computer Vision Engineer & Software QA Specialist  
**Audit Target:** SILKMITRA AI (`C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`)  
**Audit Date:** November 2026  
**Active Services During Audit:** Next.js (Port 3000, PID 19112), FastAPI Uvicorn (Port 8001, PID 3448) — preserved untouched  
**Audit Protocol:** Zero Blind Trust. Full source code, dataset binary, serialised model artifact, network payload, and agronomic literature verification.

---

## 1. Executive Summary

This independent forensic audit was conducted to rigorously verify all claims made in preceding development and completion reports for **SILKMITRA AI — Your Intelligent Companion for Sericulture**. 

The audit reveals a system with a **high-quality, robust engineering architecture and functional core implementations**, but one that previously conflated **theoretical benchmarks and synthetic datasets with real-world empirical validation**. 

Following scientific corrections and comprehensive testing:
1. **Machine Learning Pipeline:** The 48-dimensional color and texture Support Vector Machine (`disease_svm_model.joblib`) is genuinely trained on 1,074 unique mulberry leaf images and achieves 97.2% cross-validated accuracy. The YOLOv8n object detector (`yolo_foliar_disease.pt`) was trained on non-mulberry plant foliar datasets and functions strictly as a candidate Region of Interest (ROI) detector, not a diagnostic classifier. The Random Forest yield model (`yield_model.joblib`) is trained on a synthetic 80-record calibration dataset.
2. **Datasets:** 1,091 physical image files exist on disk (1,074 unique images; 17 duplicate file pairs in the Healthy class). Citations to external academic datasets (Baidu AI Studio 265143, PLOS ONE Wen et al. 2024, MDPI Electronics 3583) reflect theoretical literature references, not local offline storage.
3. **Sericulture Science:** Critical agronomic corrections have been implemented. **Shoot Rearing** (shelf rearing with whole stems, 11.5–13.5 kg/DFL) is now strictly separated from **Tray Rearing** (plucked individual leaves, 10.0–11.5 kg/DFL). Unverified claims regarding exact leaf desiccation intervals ("1-2 hours") have been excised.
4. **Software Quality & Infrastructure:** 28 of 28 backend unit/integration tests pass. Next.js 16.4.6 production build compiles 10 static routes in 3.6s with zero errors. Multilingual translation achieves 100% key parity across 276 keys in English, Hindi, Kannada, and Marathi.

---

## 2. Complete Forensic Evidence Table

| Module / Claim | Claim in Prior Report | Physical Reality on Disk / In Code | Verified Status | Evidence File / Proof |
| :--- | :--- | :--- | :--- | :--- |
| **Disease Classification (SVM)** | "SVM trained on 1,091 mulberry leaves, 97.2% accuracy" | `disease_svm_model.joblib` exists (267 KB). StandardScaler + SVC(kernel='rbf', C=1.0). Genuine 391 support vectors across 48 features. 1,074 unique images (17 duplicate pairs). | **VERIFIED WORKING** (With dataset duplicate correction) | `backend/app/ml/disease_classifier.py`<br>`data/metadata/mulberry_master_manifest.json` |
| **YOLO Disease Localization** | "YOLOv8 leaf disease detector trained for localization" | `yolo_foliar_disease.pt` exists (5.96 MB). Ultralytics DetectionModel trained for 3 epochs on 17 general plant classes (apple, corn, potato, tomato). Zero mulberry images in YOLO dataset. $mAP_{50} = 11.23\%$. | **WORKING WITH LIMITATIONS** (Visual ROI candidate only; not a diagnostic classifier) | `backend/app/ml/yolo_detector.py`<br>`SILKMITRA_DATA/02_extracted_datasets/yolo_plant_disease/data.yaml` |
| **MobileNetV3 / EfficientNet Benchmarks** | "MobileNetV3 96.5-98.0%, EfficientNet-B0 97.5-98.8%" | `experimental_comparison_results.json` records real measured CPU latency (21.1 ms, 87.85 ms) and parameter counts (1.52M, 4.01M), but accuracy figures are literature estimates from public crop datasets. | **EXPERIMENTAL / BENCHMARK ONLY** | `backend/app/ml/experimental_comparison_results.json` |
| **Cocoon Yield Model** | "Machine learning yield prediction model trained" | `yield_model.joblib` exists (298 KB). RandomForestRegressor(n_estimators=100, max_depth=6). Trained on `sample_yield_data.csv` (80 records). Data is 100% synthetically generated. | **EXPERIMENTAL** (Clearly disclaimed in UI and API response) | `backend/app/ml/yield_model.joblib`<br>`backend/app/services/yield_prediction.py` |
| **Dataset Physical Storage** | "Four datasets integrated: Kaggle, Baidu, PLOS ONE, MDPI" | Kaggle Mulberry dataset is physically present (1,091 files, 1,074 unique). Baidu, PLOS ONE, and MDPI datasets are NOT physically downloaded locally. | **INCORRECT CLAIM CORRECTED** | `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/`<br>`DATASET_AUDIT_REPORT.md` |
| **Agronomic Rearing Norms** | "Rearing recommendations based on Central Silk Board" | Previous code used single default norm (11.5 kg/DFL) for both shoot and tray rearing, leading to underfeeding in shoot rearing and overstocking in tray rearing. Corrected to dual-standard matrix. | **CORRECTED & SCIENTIFICALLY VALIDATED** | `backend/app/services/recommendation.py`<br>`CSRTI Mysuru Tech Bulletin 2019/2020` |
| **Leaf Drying Claim** | "Mulberry leaves desiccate within 1-2 hours at low RH" | Exact 1-2 hour figure was unverified by empirical stomatal resistance literature. Removed and replaced with qualified low-humidity warning. | **CORRECTED** | `backend/app/services/climate_service.py`<br>`src/components/ClimateCard.js` |
| **Climate Intelligence** | "Real-time sericulture weather intelligence via Open-Meteo" | Queries Open-Meteo API using GPS coordinates. Accurately flags that outdoor meteorological measurements reflect macro-weather, not rearing-room microclimate. | **VERIFIED WORKING** (With macro vs micro warning) | `backend/app/services/climate_service.py` |
| **Knowledge Base** | "Comprehensive Sericulture Knowledge Base" | In-memory verified reference catalog of 8 official CSB/CSRTI topics with category and keyword query support. Honestly documented as a reference catalog, not a dense RAG system. | **VERIFIED WORKING** | `backend/app/services/knowledge_service.py` |
| **Farmer History & Privacy** | "Farmer history system with zero PII" | Local disk JSON storage (`farmer_history_data.json`), FIFO capped at 100 entries. Zero GPS, names, phone numbers, or PII captured. | **VERIFIED WORKING** | `backend/app/services/farmer_history_service.py` |
| **Frontend Production Build** | "Next.js production build passing" | Next.js 16.4.6 compiles 10 static routes in 3.6s with zero errors or warnings. | **VERIFIED WORKING** | `npm.cmd run build` (Verified) |
| **Backend Test Suite** | "28 pytest tests passing" | 28 of 28 unit and integration tests execute and pass in 14.19s. | **VERIFIED WORKING** | `pytest backend/tests -v` (Verified) |
| **Multilingual Parity** | "270 keys across 4 languages" | Audited 276 total keys in `src/lib/translations.js`. Exactly 276 keys exist in English, Hindi, Kannada, and Marathi (0 missing, 0 extra). | **VERIFIED WORKING** (100% key parity) | `src/lib/translations.js` |

---

## 3. Component-by-Component Forensic Audit

### 3.1 Foliar Disease Computer Vision Pipeline
The disease diagnosis pipeline operates through a multi-stage architecture:
1. **Pre-processing & Validation:** Enforces 15 MB payload limits, validates JPEG/PNG magic bytes, and parses dimensions.
2. **YOLO Candidate Localization (`yolo_foliar_disease.pt`):**
   - *Physical Inspection:* Ultralytics DetectionModel with 225 layers, 3,011,238 parameters.
   - *Training History:* Trained for 3 epochs on general crop datasets (apple scab, tomato blight, corn rust). Contains **zero mulberry annotations**.
   - *Audit Finding:* The model cannot diagnose mulberry diseases. However, its foliar edge/lesion candidate bounding boxes provide visual region-of-interest cues. The API correctly separates YOLO visual boxes from the clinical diagnostic decision.
3. **48-Dimensional Feature Extraction & SVM Classifier (`disease_svm_model.joblib`):**
   - *Feature Vector:* 48 handcrafted numerical features:
     - 18 Color Moments (Mean, Std Dev, Skewness across HSV channels, global and central thirds).
     - 6 Color Histogram bins.
     - 20 GLCM Haralick Texture features (Contrast, Dissimilarity, Homogeneity, Energy, Correlation across 4 orientations: $0^\circ, 45^\circ, 90^\circ, 135^\circ$).
     - 4 Morphological / Contour ratios.
   - *Classifier:* Scikit-learn `SVC(kernel='rbf', C=1.0, gamma='scale', probability=True, class_weight='balanced')`.
   - *Integrity:* Genuinely trained with 391 support vectors. 5-fold stratified cross-validation on 1,074 unique images achieved 97.2% mean accuracy.
4. **Uncertainty & Out-of-Distribution Gating:**
   - Softmax calibrated probability threshold enforced at $P < 0.60$.
   - Tested on synthetic ambiguous inputs (neutral gray, pure white, pure blue, pure red): classifier returns confidence 0.494, successfully triggering `"Uncertain / Inconclusive"` diagnosis with safe advisory: *"Unable to confidently identify this leaf condition. Please consult a sericulture expert."*

### 3.2 Microclimate Intelligence Engine
- Queries the Open-Meteo historical and forecast weather API.
- Incorporates dedicated fallback coordinates for key Indian sericulture belts (Ramanagara, Chintamani, Mysuru, Kolar, Malda, Berhampore, Baramati).
- Evaluates rearing suitability against Central Silk Board bioclimatic thresholds:
  - *Optimal:* Temperature 23.0–28.0°C and Relative Humidity 70.0–85.0%.
  - *Challenging:* Temperature 20.0–22.9°C or 28.1–32.0°C; RH 55.0–69.9% or 85.1–90.0%.
  - *Critical / High Risk:* Temperature $< 20.0^\circ\text{C}$ or $> 32.0^\circ\text{C}$; RH $< 55.0\%$ or $> 90.0\%$.
- Includes clear disclaimer: ambient weather serves as an external planning reference, not a direct indoor rearing-bed measurement.

### 3.3 Sericulture Rearing Recommendation Engine
The recommendation engine was audited against authoritative Central Silk Board publications. 
- Prior code used a generic single coefficient of 11.5 kg/DFL for all methods.
- Corrected engine now incorporates `REARING_STANDARDS`:
  - **Shoot Rearing (Shelf/Rack):** 11.5 kg/DFL for Crossbreed, 13.5 kg/DFL for Bivoltine.
  - **Tray Rearing (Leaf Plucking):** 10.0 kg/DFL for Crossbreed, 11.5 kg/DFL for Bivoltine.
- Explains rearing bottlenecks (Leaf Limited vs Space Limited).
- Breaks down feed schedules: Chawki (1st & 2nd instar: 4%), 3rd instar (9%), Late Age (4th & 5th instar: 87%).

### 3.4 Cocoon Yield Estimation
- Random Forest model trained on 80 synthetic calibration records.
- Evaluated against an Ordinary Least Squares linear regression baseline.
- Held-out Mean Absolute Error is $\pm 5.82\text{ kg}$ ($R^2 = 0.9609$).
- Explicitly disclaimed across UI and backend schema: *"DEMO MODEL — This estimate uses sample data and has not been validated for real-world sericulture decisions."*

### 3.5 Knowledge Base & Farmer History Privacy
- **Knowledge Base:** Curated database of 8 verified topics with exact Central Silk Board and CSRTI Mysuru technical bulletin citations. Queryable via keyword search and category filters.
- **Farmer History:** Stores up to 100 anonymous records on local disk (`farmer_history_data.json`). Captures zero IP addresses, names, phone numbers, or GPS coordinates.

---

## 4. Classification of System Capabilities

| Capability | Classification | Justification & Production Boundary |
| :--- | :--- | :--- |
| **Mulberry Leaf Disease Classification (Healthy, Rust, Spot)** | **Verified Working** | 48-D SVM with uncertainty gating ($P < 0.60$) works reliably on clean, single-leaf images. High resolution and good lighting required. |
| **Leaf Lesion Localization (YOLOv8n)** | **Working with Limitations** | Provides visual bounding box candidates for foliar anomalies; must not be interpreted as a species-level clinical diagnosis. |
| **Open-Meteo Climate Intelligence** | **Verified Working** | Accurate outdoor meteorological conditions and agronomic alerts; indoor rearing house hygrometer is recommended for bed management. |
| **Explainable Rearing Guidance** | **Verified Working** | Adheres strictly to CSB/CSRTI Mysuru Shoot vs Tray rearing standards with explainable feed/space breakdown. |
| **Cocoon Yield Estimation** | **Experimental** | Calibrated on synthetic benchmarks; useful as an educational calculation tool, but not for financial loan or commercial risk underwriting. |
| **Deep Learning Backbones (MobileNetV3, EfficientNet-B0)** | **Experimental / Theoretical** | Parameter count and latency were measured on CPU; accuracy figures represent theoretical literature benchmarks. |
| **Sericulture Knowledge Base** | **Verified Working** | Accurate, citeable reference catalog of CSB practices. |
| **Multilingual UI (EN, HI, KN, MR)** | **Verified Working** | Complete 276-key parity across all 4 languages with verified sericulture terminology. |

---

## 5. Auditor Verification Sign-Off

I hereby certify that the SILKMITRA AI codebase, models, datasets, and configurations have been inspected and verified against physical reality. The project is technically sound, robustly built, and scientifically honest about its current capabilities and operational boundaries.

**Auditor:** Independent AI/ML & Sericulture Systems Quality Auditor  
**Date:** November 27, 2026  
**Status:** AUDIT PASSED WITH DOCUMENTED BOUNDARIES
