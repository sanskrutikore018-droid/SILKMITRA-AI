# SILKMITRA AI — Dataset Audit Report (Step 1)

**Document Version:** 1.0.0  
**Audit Date:** November 24, 2026  
**Auditor:** Senior AI/ML Engineer, Computer Vision Researcher & Dataset Specialist  
**Project Path:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Scope:** Exhaustive physical scan and forensic inspection of all repository files, images, datasets, and annotations.

---

## 1. Executive Summary

An exhaustive filesystem scan was performed across the entire SILKMITRA AI repository to evaluate dataset readiness for the planned **YOLOv8 + SVM Mulberry Leaf Disease Detection & Classification System**.

### Primary Audit Verdict:
1. **Mulberry Leaf Disease Dataset:** **DOES NOT EXIST in the repository (0 images found).**
2. **Disease Categories Covered:** **Zero (0 of 5 required disease categories are present).**
3. **Bounding Box Annotations:** **None (0 annotations found; zero `.txt`, `.json`, or `.xml` annotation files).**
4. **Existing Images in Project:** A total of **13 image files** exist across the workspace:
   * **8 Frontend Verification Screenshots** in `public/` (UI regression artifacts from frontend testing).
   * **5 Illustrative Life-Cycle Photographs** in `public/images/` (Hero background, landscape dawn plantation, silkworms in feeding tray, cocoon chandrike frame, and silk reeling).
5. **Existing Tabular Dataset:** 1 CSV file exists: `backend/app/data/sample_yield_data.csv` (80 records). This dataset is exclusively used for training the **Cocoon Yield Prediction Random Forest Regressor** and contains zero image or leaf pathology data.

---

## 2. Complete Inventory of All Existing Images in Repository

| # | Relative File Path | Format | Resolution (WxH) | Channels | File Size | Image Classification & Semantic Content | Suitable for Disease ML? |
| :-: | :--- | :---: | :---: | :---: | :-: | :--- | :---: |
| 1 | `public/images/mulberry-garden-hero.jpg` | JPEG | $1024 \times 576$ | RGB | 128,151 B | Hero banner background; silkworms feeding on leaves in garden setting. Wide angle, text overlay friendly. | **No** (No isolated leaves, no pathology, environmental clutter) |
| 2 | `public/images/mulberry-plantation-dawn.jpg` | JPEG | $1376 \times 768$ | RGB | 979,238 B | Landscape dawn plantation view. Distant field photography. | **No** (Distant landscape; zero individual leaf resolution) |
| 3 | `public/images/silk-cocoons-chandrike.jpg` | JPEG | $1376 \times 768$ | RGB | 849,181 B | Sericulture chandrike bamboo spinning frame with mature silkworms and white cocoons. | **No** (Subject is cocoons and silkworms; zero mulberry foliage) |
| 4 | `public/images/silk-threads-reeling.jpg` | JPEG | $1376 \times 768$ | RGB | 752,792 B | Industrial/traditional silk thread reeling basins and spools. | **No** (Post-harvest mechanical reeling; zero foliage) |
| 5 | `public/images/silkworms-feeding-tray.jpg` | JPEG | $1376 \times 768$ | RGB | 752,271 B | Silkworm larvae actively feeding on freshly harvested green mulberry leaves in a rearing tray. | **No** (Silkworms visually dominant; healthy harvested leaves, no disease) |
| 6 | `public/final_desktop_1440.png` | PNG | $1440 \times 900$ | RGB | 1,071,470 B | Desktop browser UI verification screenshot of SILKMITRA AI landing page. | **No** (Software UI screenshot) |
| 7 | `public/final_mobile_375.png` | PNG | $375 \times 667$ | RGB | 237,828 B | Mobile browser UI verification screenshot (iPhone SE viewport). | **No** (Software UI screenshot) |
| 8 | `public/final_verified_desktop.png` | PNG | $1440 \times 900$ | RGB | 1,121,831 B | Desktop browser UI verification screenshot (verified production build). | **No** (Software UI screenshot) |
| 9 | `public/final_verified_mobile.png` | PNG | $375 \times 667$ | RGB | 173,993 B | Mobile browser UI verification screenshot (verified production build). | **No** (Software UI screenshot) |
| 10 | `public/rendered_redesign.png` | PNG | $1440 \times 900$ | RGB | 1,064,028 B | Rendered visual layout screenshot of homepage hero redesign. | **No** (Software UI screenshot) |
| 11 | `public/verified_production_desktop_1440.png` | PNG | $1440 \times 900$ | RGB | 1,128,374 B | High-resolution desktop browser verification screenshot. | **No** (Software UI screenshot) |
| 12 | `public/verified_production_mobile_375.png` | PNG | $375 \times 667$ | RGB | 137,515 B | Mobile browser verification screenshot. | **No** (Software UI screenshot) |
| 13 | `public/verify_mobile_375.png` | PNG | $375 \times 667$ | RGB | 236,256 B | Mobile browser verification screenshot. | **No** (Software UI screenshot) |

---

## 3. Required Disease Categories vs. Available Data Matrix

As mandated by agronomic guidelines from the **Central Sericultural Research & Training Institute (CSRTI)** and the **Central Silk Board (CSB)**, the planned dual-stage disease detection engine must identify the 5 primary foliar health states of Mulberry (*Morus alba*).

| Disease Category | Pathogen / Causal Agent | Available Images | Formats | Resolution Range | Label Availability | Bounding Box Annotations | Dataset Quality Observations | Missing Data Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **1. Healthy Mulberry Leaf** | None (Control) | **0** | N/A | N/A | None | None | General green leaves visible in stock photos, but no isolated single-leaf samples. | **100% Missing** (Require 500+ single-leaf images) |
| **2. Cercospora Leaf Spot** | *Cercospora moricola* | **0** | N/A | N/A | None | None | No circular brown spots or necrotic leaf samples exist in repository. | **100% Missing** (Require 500+ infected leaf images) |
| **3. Powdery Mildew** | *Phyllactinia corylea* | **0** | N/A | N/A | None | None | No white powdery or grayish fungal patches exist in repository. | **100% Missing** (Require 500+ infected leaf images) |
| **4. Leaf Rust** | *Cerotelium fici* | **0** | N/A | N/A | None | None | No reddish-brown pinhead pustules exist in repository. | **100% Missing** (Require 500+ infected leaf images) |
| **5. Tukra Disease** | *Maconellicoccus hirsutus* (Mealybug) | **0** | N/A | N/A | None | None | No apical curling, crinkling, or thickened leaf samples exist in repository. | **100% Missing** (Require 500+ infected leaf images) |

$$\mathbf{Total\ Disease\ Images\ Found:\ 0\ /\ 2500\ Target}$$
$$\mathbf{Total\ Bounding\ Box\ Annotations\ Found:\ 0}$$

---

## 4. Dataset Quality & Forensic Evaluation of Existing Assets

1. **Format Integrity:** All 13 existing files are valid JPEG and PNG files with intact headers and uncorrupted byte structures.
2. **Context Incompatibility:**
   * 8 files are UI testing screenshots of the web application. Feeding screenshots into an agronomic computer vision model would induce severe feature noise.
   * 5 files are illustrative lifestyle images of sericulture operations. In `silkworms-feeding-tray.jpg`, silkworms dominate 70% of the pixel area. In `mulberry-garden-hero.jpg`, depth of field blurs background foliage. None of these images represent standardized agricultural diagnostic samples.
3. **Absence of Standard Diagnostic Protocols:**
   * Standard plant pathology imaging requires a single leaf placed flat against a neutral background (white, gray, or natural soil), uniform diffuse illumination, and perpendicular camera angle ($90^\circ$ top-down).
   * Zero images in the repository meet these diagnostic imaging criteria.
4. **Data Protection Compliance:**
   * All original 13 images remain untouched in `public/` and `public/images/`. No images were deleted, modified, or overwritten during this inspection.

---

## 5. Non-Image Data Files Audit

1. `backend/app/data/sample_yield_data.csv`:
   * **Size:** 2,602 bytes | 81 rows (1 header + 80 data points).
   * **Schema:** `mulberry_leaf_quantity_kg`, `rearing_space_sqft`, `leaf_freshness_index`, `temperature_c`, `humidity_pct`, `breed_bivoltine`, `cocoon_yield_kg`.
   * **Role:** Valid benchmark data used exclusively by `backend/app/ml/train_yield_model.py`.
2. `backend/app/ml/yield_model.joblib`:
   * **Size:** 514,561 bytes.
   * **Role:** Trained Scikit-Learn `RandomForestRegressor` for cocoon harvest forecasting ($R^2 = 0.9609$).
3. `backend/app/ml/yield_model_meta.json`:
   * **Size:** 1,867 bytes.
   * **Role:** Model metadata, hyperparameters, and feature importance dictionary.

---

## 6. Audit Conclusion & Recommendations

The SILKMITRA AI repository currently contains **zero training data, zero validation data, zero testing data, and zero annotations** for mulberry leaf disease detection.

Proceeding to train YOLO or SVM at this juncture is **technically impossible without first sourcing and preparing an authentic mulberry foliar disease dataset**. Sourcing must occur from authenticated agricultural repositories (CSRTI Mysore / ICAR / Kaggle PlantVillage Mulberry subset) before entering Step 2.
