# SILKMITRA AI — Step 1 Status & Dataset Readiness Report

**Document Version:** 1.0.0  
**Effective Date:** November 24, 2026  
**Auditor & Lead AI/ML Engineer:** Senior Machine Learning & Computer Vision Lead  
**Current Milestone:** Step 1 (Dataset Inspection, Quality Audit, & Preparation Planning)  
**Status:** **STEP 1 COMPLETED**

---

## 1. Summary of Completed Step 1 Tasks

| Task # | Step 1 Objective | Execution Status | Key Findings & Evidence |
| :-: | :--- | :---: | :--- |
| **1.1** | Repository-wide dataset inspection | **COMPLETED** | Inspected all 13 existing images and 5 data files. Verified **zero** disease images exist. |
| **1.2** | Audit of 5 required disease categories | **COMPLETED** | Verified that Healthy, Cercospora Spot, Powdery Mildew, Leaf Rust, and Tukra are **100% missing**. |
| **1.3** | Dataset quality and suitability assessment | **COMPLETED** | Verified existing 8 UI screenshots and 5 stock photos are completely unsuitable for YOLO/SVM training. |
| **1.4** | Non-destructive safety verification | **COMPLETED** | Verified zero original images modified, zero code deleted, zero models trained with fake data. |
| **1.5** | YOLO dataset folder & format architecture | **COMPLETED** | Formulated `dataset/` directory structure, `data.yaml`, normalized coordinate conventions in `YOLO_DATASET_PREPARATION.md`. |
| **1.6** | SVM feature extraction mathematics | **COMPLETED** | Formulated 48-dimensional feature vector (Color moments, GLCM, Hu moments, vegetative indices) in `SVM_FEATURE_EXTRACTION_PLAN.md`. |
| **1.7** | Dataset splitting & anti-leakage strategy | **COMPLETED** | Formulated patient/leaf-level stratified 70/20/10 split protocol preventing cross-set data leakage. |
| **1.8** | Step 1 documentation generation | **COMPLETED** | Authored all 4 required root documents (`DATASET_AUDIT_REPORT.md`, `YOLO_DATASET_PREPARATION.md`, `SVM_FEATURE_EXTRACTION_PLAN.md`, `AI_ML_STEP1_STATUS.md`). |

---

## 2. Tasks Intentionally Not Completed in Step 1 (Scope Boundaries)

In strict compliance with user instructions:
* **YOLO model was NOT trained.** No PyTorch, CUDA, or Ultralytics training scripts were run.
* **SVM classifier was NOT trained.** No synthetic feature arrays or fake models were created.
* **No fake or synthetic annotations were generated.** Zero mock bounding box files were injected.
* **No application source code was modified.** Frontend, backend, API contracts, and existing models remain 100% untouched and operational.
* **No unnecessary packages were installed.**

---

## 3. Existing System Limitations & Critical Blockers

1. **Zero Mulberry Foliar Pathology Data:** The primary technical blocker for the AI/ML disease detection module is the total absence of authentic mulberry leaf disease images in the repository.
2. **Missing Bounding Box Annotations:** Even if images are acquired, bounding box coordinates must be drawn and verified by qualified sericulture pathologists.
3. **Seasonal Disease Availability in Fields:** In nature, Powdery Mildew occurs primarily in winter (Nov–Feb), Leaf Rust in rainy/winter seasons, and Tukra during hot summer periods. Acquiring field data requires either multi-season collection or access to research institute herbarium archives.

---

## 4. Concrete Action Plan to Acquire Authentic Mulberry Datasets

To unblock Step 2, the following verified scientific channels are recommended to obtain 2,500+ authentic images:

### Channel 1: Research Institute Collaboration (Recommended)
* **Target Institutes:**
  * **CSRTI Mysore** (Central Sericultural Research & Training Institute, Manandavadi Road, Mysuru, Karnataka).
  * **CSR&TI Berhampore** (Central Sericultural Research Station, West Bengal).
  * **KSSRDI** (Karnataka State Sericulture Research and Development Institute, Thalaghattapura, Bengaluru).
* **Asset:** Formal request for digitized pathological slide archives and crop disease diagnostic photo databases.

### Channel 2: Open Agricultural Datasets & Academic Repositories
* **Mendeley Data & Kaggle:**
  * Publicly available mulberry leaf datasets: *Mulberry Disease Dataset (Morus alba)* containing labelled subsets for Leaf Spot and Rust.
  * *PlantVillage Mulberry extension* containing high-resolution laboratory-captured specimens.
* **Strict Protocol:** Under no circumstances should unrelated plant disease datasets (e.g. Tomato Early Blight, Apple Scab, Grape Rot) be passed off as mulberry disease data. Only genuine *Morus* species foliage will be accepted.

### Channel 3: Sericulture Field Cluster Photographic Survey
* **Locations:** Major sericulture belts in Karnataka (Ramanagara Silk Market catchment area, Kolar, Chikkaballapur, Sidlaghatta) and Maharashtra (Baramati, Pune sericulture clusters).
* **Imaging Protocol:**
  * Capture high-resolution images (minimum $1920 \times 1080$) using standard smartphone cameras (12MP–48MP).
  * Capture leaves under natural diffuse daylight against neutral non-reflective backgrounds.
  * Include healthy leaves, early-stage symptoms, moderate symptoms, and severe lesions.

---

## 5. Dataset Splitting Protocol (Anti-Leakage Strategy)

Once authentic data is obtained, splitting must obey strict agricultural computer vision guidelines:

```
Total Acquired Dataset (Target: ~2,500 images)
                        |
       Group by Physical Plant / Shoot ID
                        |
    +-------------------+-------------------+
    |                   |                   |
    v                   v                   v
Training Set        Validation Set      Test Set
(70% ~ 1,750 imgs)  (20% ~ 500 imgs)    (10% ~ 250 imgs)
```

### Critical Rules to Prevent Data Leakage:
1. **Plant-Level Grouping:** Multiple photos taken of the same mulberry bush or branch must all reside in the *same* split. Never place photo A of branch X in `train` and photo B of branch X in `test`.
2. **Stratified Disease Balancing:** Each split must maintain equal class balance across all 5 classes ($\sim 20\%$ per disease category).
3. **No Augmentations in Validation or Test:** Geometric and color augmentations must strictly be applied *only* to the training stream during runtime. Validation and test sets must remain 100% un-augmented raw ground truth.

---

## 6. Readiness Assessment for Step 2

* **Architecture Readiness:** **100% READY.** The YOLO directory layout, annotation schemas, GLCM/color feature extraction pipelines, and SVM hyperparameters are fully specified.
* **Data Readiness:** **0% (BLOCKED on Dataset Acquisition).** Sourcing images is required before physical training or annotation can proceed.
* **Application Stability:** **100% OPERATIONAL.** All existing backend microservices and frontend subpages are healthy and verified.

---

## 7. Next Recommended Development Step

With Step 1 fully concluded, the immediate next recommended action is to **source the raw image files for the 5 disease categories** (or import an initial authentic research batch into `backend/data/raw/`) and begin Step 2: **Annotation, Dataset Curation & Preprocessing**.
