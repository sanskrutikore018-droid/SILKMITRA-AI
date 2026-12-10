# SILKMITRA AI — COMPLETE SCIENTIFIC VALIDATION AUDIT

**Audit Date:** 2026-12-10  
**Project Root:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Audit Policy:** Strictly evidence-based verification of models, datasets, split leakage, and Central Silk Board (CSB) / CSRTI literature references without altering or retraining any model.

---

## 1. Executive Summary & Evidence-Based Scientific Validation Score

| Dimension | Score | Max | Primary Evidence & Limitation |
| :--- | :---: | :---: | :--- |
| **1. Dataset Authenticity & Field Coverage** | `5.0` | `20` | Authentic Kaggle BSDB Rajshahi dataset (`1,091` images, `CC0-1.0`) for 3 leaf classes only; Roboflow folder empty (`0` files); YOLO dataset (`1,896` images) has **`0` mulberry images**; yield CSV (`80` rows) is **100% synthetic**. |
| **2. Leakage Control & Split Integrity** | `10.7` | `20` | Zero exact SHA-256 train/test leakage in SVM (`0/215`) and YOLO (`0/284`), `StandardScaler` isolated inside `Pipeline`, but `1/215` perceptual burst near-duplicate (`dhash` distance <= 5) in SVM test set and synthetic yield split has `0` biological independence. |
| **3. Model Evaluation & Independent Testing** | `4.3` | `20` | SVM achieved internal held-out `97.21%` accuracy / `0.9954` macro ROC-AUC (`N=215`), **but `0` independent external field test set exists**. YOLOv8n achieved `mAP50=0.1123` on general crops (`0` mulberry validation). Yield RF (`MAE 5.82 kg`) underperformed linear baseline (`2.62 kg`) on synthetic data. |
| **4. Authoritative CSB / CSRTI Rule Alignment** | `11.0` | `20` | Climate rules (`23–28°C`, `70–85% RH`), chawki/late-age instar norms, disinfection (`Vijetha`/`Ankush`, lime), and harvest timelines align with CSB/CSRTI bulletins. However, active rearing capacity uses a custom unvalidated formula (`1,100 kg / 400 sq ft / 50,000 worms`) ignoring breed differences, and fungicide waiting-period strings contain an internal inconsistency (`5–7 days` vs `10–14 days`). |
| **5. Real-World Farmer & Expert Field Validation** | `1.0` | `20` | Data-collection pipeline (`EXIF` stripping, schema, expert token auth) is built cleanly, but `52/53` stored manifest photos are `(100×100)` automated test fixtures (`0` genuine independent farm trials verified). |
| **TOTAL SCIENTIFIC VALIDATION SCORE** | **`32.0%`** | **`100%`** | **Benchmark-Grounded Research Prototype — NOT Scientifically Field-Validated.** *(Note: Do not confuse ~92% software/application completion with 32% scientific validation.)* |

---

## 2. System-to-Backend Model Audit Matrix

| Component | Artifact / Module | Task & Method | Training / Rule Basis | Active Backend Role | Scientific Readiness |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mulberry Disease Classifier** | [`disease_svm_model.joblib`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/disease_svm_model.joblib), [`disease_model_loader.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/disease_model_loader.py) | 3-class classification (`Healthy`, `Leaf Rust`, `Leaf Spot`) via 48-D RBF SVM (`Pipeline[StandardScaler, SVC]`) | Kaggle `nahiduzzaman13/mulberry-leaf-dataset` (`1,074` unique images, BSDB Rajshahi) | Active Stage 2 diagnosis in `/api/v1/leaf-analysis` & `/api/v1/disease-detection` (`<0.60` uncertainty gate) | **Partially Validated** (Internal Kaggle split only; missing Powdery Mildew, Tukra, Indian field test set) |
| **Foliar Lesion Detector** | [`yolo_foliar_disease.pt`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yolo_foliar_disease.pt), [`yolo_detector.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yolo_detector.py) | Spatial bounding-box localization (YOLOv8n, `320×320`, 3 CPU epochs) | `plant-disease-clean-v1` (`1,896` images, 17 non-mulberry crops) | Experimental Stage 1 candidate ROI proposer feeding Stage 2 SVM crops | **Experimental / Not Mulberry-Validated** (`0` mulberry training/test labels; `mAP50=0.1123`) |
| **Cocoon Yield Regressor** | [`yield_model.joblib`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/yield_model.joblib), [`model_loader.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/ml/model_loader.py) | Random Forest (`n_estimators=100, max_depth=6`) predicting cocoon yield (`kg`) | `sample_yield_data.csv` (`80` rows synthetic CSB calibration table) | **Archived / Inactive** in active predictions (`/health`: Legacy Archive Model) | **Not Validated** (`100%` synthetic data; zero real farm yield rows) |
| **Rearing Capacity Engine** | [`rearing_capacity.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/rearing_capacity.py), [`recommendation.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/recommendation.py) | Recommends individual silkworms per cycle | User-defined formula `floor(min((Leaf/1100)*50000, (Area/400)*50000))` | Active capacity engine for `/rearing-capacity`, `/yield-prediction`, `/recommendations` | **Not Scientifically Validated** (`is_scientifically_validated: false`, diverges +25% from CSB crossbreed space density) |
| **Climate & Knowledge Rules** | [`climate_service.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/climate_service.py), [`assistant_service.py`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/services/assistant_service.py) | Open-Meteo + CSB district normals; deterministic CSB knowledge Q&A | Published CSB/CSRTI standards & technical bulletins | Live weather evaluation, multi-module decision plan, multilingual Q&A | **Literature-Grounded** (Requires real rearing-house vs ambient microclimate calibration & waiting-period harmonization) |

---

## 3. Critical Scientific Integrity Findings

1. **Software Honesty Protections Working Well:** Active backend APIs do **not** claim the rearing-capacity rule is ML-trained (`is_ml_trained: false`) or field-validated (`is_scientifically_validated: false`), archived synthetic yield RF predictions are disconnected from live farmer outputs, and SVM enforces a strict `0.60` confidence uncertainty gate.
2. **Primary Scientific Gaps Identified:**
   - **Zero Independent Multi-Geography Validation:** SVM metrics (`97.21%`) reflect an 80/20 random split from one Bangladesh photography campaign (all `Healthy` images `3155×2605` to `6000×4000` DSLR shoots), untested on Indian field mobile captures.
   - **Zero Mulberry Domain Training in YOLOv8n:** `0` mulberry boxes exist in `plant-disease-clean-v1`.
   - **Zero Real Harvest / Rearing Ground Truth:** `sample_yield_data.csv` (`80` rows) is synthetic, and `collected_samples/` holds test fixtures rather than verified rural field imagery.
   - **Internal Pathology Waiting-Period Mismatch:** `disease_svm_meta.json` lists `10–14 days` (Rust) and `10 days` (Spot), whereas `disease_model_loader.py` and `sericulture_knowledge_sources.json` state `5–7 days` and `5 days` even when mentioning both Carbendazim (`0.2%`) and Mancozeb (`0.2%`).
