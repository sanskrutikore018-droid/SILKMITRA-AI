# SILKMITRA AI — Step 2C: Final Dataset Acquisition Recommendation & Engineering Protocol

**Document Version:** 3.0.0 (Audited & Corrected Evidence Version)  
**Audit Date:** November 25, 2026  
**Auditor:** Senior AI/ML Engineer, Computer Vision Researcher & Field Acquisition Lead  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Milestone:** **STEP 2C AUDIT COMPLETED — RECOMMENDATION & DECISION**

---

## 1. Executive Summary & Four-Group Dataset Architecture

Following the forensic verification of public repositories, JSON-LD schemas, Mendeley Data APIs, Roboflow project registries, and peer-reviewed journal tables (MDPI *Forests* and *PLOS ONE*), SILKMITRA AI establishes a **Four-Group Dataset Architecture (Groups A, B, C, and D)**.

This architecture ensures that the planned **YOLOv8 + SVM** pipeline is trained on authentic, legally compliant, and biologically accurate sericultural imagery without data leakage, false class equivalence, or scientific compromise.

```
+---------------------------------------------------------------------------------------------------------+
| GROUP A: OPEN BENCHMARK & MORPHOLOGY REFERENCE DATA (SAFE FOR REFERENCE EXPERIMENTS)                   |
| 1. Kaggle nahiduzzaman13: 1,091 metadata-reported images (440 Healthy, 489 Rust, 162 Spot; CC0)         |
| 2. Mendeley Data ds45yy9jrc.3: 5,262 metadata-reported images (10 cultivars, 224x224 px, CC BY 4.0)     |
| Role: Primary baseline for Healthy/Rust/Spot classification; non-diseased cultivar morphology controls. |
| Note: Counts reflect published metadata; archives have not yet been extracted or verified on disk.     |
+---------------------------------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------------------------------+
| GROUP B: COMMUNITY BOUNDING-BOX DATASET (USEFUL AFTER PATHOLOGIST VERIFICATION)                        |
| Source: Roboflow Universe (projects-wvaxa/mulberry-leaf-4soxt)                                          |
| Verified Count: Exactly 1,043 images (Disease_Free_leaves, Leaf_Rust, Leaf_spot; CC BY 4.0)              |
| Role: YOLOv8 bounding-box annotation format verification; pipeline testing; requires pathologist audit. |
+---------------------------------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------------------------------+
| GROUP C: RESEARCH METHODOLOGICAL BENCHMARKS (REFERENCE-ONLY)                                            |
| Sources: MDPI Forests 15(7):1188 (Zhang et al., 2024) & PLOS ONE 19(2):e0298700 (Wen et al., 2024)       |
| Role: Loss formulations, CBAM/SENet attention heads, hyperparameter benchmarks; raw data is private.  |
| Note: PLOS ONE Table 1 lists 2,660 split entries (including augmented images); original count unknown. |
+---------------------------------------------------------------------------------------------------------+

+---------------------------------------------------------------------------------------------------------+
| GROUP D: REGIONAL INDIAN SERICULTURE FIELD PHOTOGRAPHIC COLLECTION (PRODUCTION CORE)                   |
| Target Belts: Ramanagara, Kolar, Chikkaballapur, Mandya & CSRTI Mysore (Central Silk Board, India)       |
| Target Count: Empirical sample across 5 classes (Crucial for Powdery Mildew & whole-shoot Tukra).      |
| Role: Production model training for Indian sericulture conditions (V1, S36 cultivars; local pathogens). |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. Detailed Breakdown of Acquisition Groups

### Group A: Open Benchmark & Morphology Reference Data
* **Candidate Datasets:**
  1. **Kaggle `nahiduzzaman13/mulberry-leaf-dataset`**:
     * **Owner / Host:** Md. Nahiduzzaman on Kaggle (in collaboration with Bangladesh Sericulture Development Board, Rajshahi).
     * **License:** **CC0: Public Domain**.
     * **Metadata-Reported Content:** **1,091 images** ($4,000 \times 6,000$ px DSLR; ~11.44 GB).
     * **Metadata-Reported Classes:** 440 Healthy leaves, 489 Leaf Rust (*Cerotelium fici*), 162 Leaf Spot (*Cercospora/Pseudocercospora*).
     * **Strict Boundary:** This is the *platform metadata-reported count*, strictly separated from independent local disk verification (the 11.44 GB archive is not yet downloaded or verified on disk).
     * **Usage:** Provides immediate, high-resolution foliar disease imagery for South Asian sericulture.
  2. **Mendeley Data `10.17632/ds45yy9jrc.3` (Chompookham & Surinta)**:
     * **License:** **CC BY 4.0**.
     * **Metadata-Reported Content:** **5,262 images** across 10 botanical cultivars ($224 \times 224$ px JPEG).
     * **Usage:** Baseline green vegetative index calibration ($ExG = 2G - R - B$, $ExR$, $CIVE$), negative vegetative proposals, and testing model robustness across diverse cultivar shapes.
* **Selection & Screening Protocol:**
  * Ingestion into `backend/data/raw/kaggle_bsdb/` and `backend/data/raw/mendeley_cultivars/`.
  * From Mendeley, select a screened subset of 300 undamaged leaves (30 per cultivar) strictly as non-diseased vegetative background references.
  * **Strict Restriction:** Mendeley images must **NEVER** be categorized as clinical pathology controls without individual visual verification, as they were collected for cultivar classification.

---

### Group B: Community Bounding-Box Dataset (Verification Required)
* **Candidate Dataset:** Roboflow Universe `projects-wvaxa/mulberry-leaf-4soxt`.
* **Verified Image Count:** **Exactly 1,043 images** (Verified on official Roboflow Universe project overview; prior informal estimates of 120–250 are formally superseded).
* **Format:** YOLOv8 PyTorch format (`data.yaml`, images, normalized `.txt` bounding box coordinates).
* **Classes:** `Disease_Free_leaves`, `Leaf_Rust`, `Leaf_spot`.
* **License:** **CC BY 4.0**.
* **Usage & Evaluation:**
  * Essential for testing the YOLOv8 data-loader pipeline, anchor box scaling, and bounding-box evaluation metrics (mAP50, mAP50-95).
  * Likely represents a community-annotated bounding-box derivative of the Rajshahi dataset.
* **Strict Restriction:**
  * Community annotations lack peer-reviewed pathological certification.
  * Must **NOT** be used to deploy production models until an agricultural pathologist reviews and signs off on sample bounding boxes.

---

### Group C: Research-Reference-Only (Methodological Benchmarks)
* **Sources:**
  1. **MDPI *Forests* 2024, 15(7), 1188 (Zhang et al.)**:
     * Improved YOLOv8 (RFMD) for mulberry leaf diseases.
     * Sourced 871 raw DSLR images from Rajshahi, Bangladesh (Nahiduzzaman collection); augmented to 3,000 images; annotated via LabelImg.
     * Data availability: *"Data are contained within the article."* No public download URL exists.
  2. **PLOS ONE 2024, 19(2), e0298700 (Wen et al.)**:
     * Multi-scale residual network fusion SENet.
     * Section 3.1 states data sources: primarily the public Kaggle dataset (`nahiduzzaman13`) + an unspecified number ("a few images") captured by authors at Guangxi Sericulture Technology Promotion Station.
     * Section 3.2 states data preprocessing: dataset was expanded for certain categories via **brightness enhancement, contrast enhancement, level flipping, and Gaussian noise** to balance categories.
     * Table 1 lists post-expansion **8:1:1 split partition counts (2,660 entries)**: 727 Healthy, 684 Red Rust, 675 Leaf Spot, 574 Powdery Mildew (2,130 train / 265 val / 265 test).
     * **Strict Rule:** Table 1 counts must be recorded as **experimental split partition counts**, not original photographs. The exact count of original photographs is unreported in the paper and must not be invented.
     * Task: Whole-image classification; zero bounding boxes. Guangxi images and augmented sets are not publicly hosted.
* **Usage:**
  * Adopt their loss function configurations, attention mechanisms (CBAM, SENet), and augmentation parameters (rotation, brightness/contrast jitter).
  * Do not depend on downloading their private image subsets.

---

### Group D: Indian Sericulture Field Image Collection (Production Core)
Because public repositories contain **zero open-access images for Tukra Disease** (*Maconellicoccus hirsutus*) and **zero verified open downloads for Powdery Mildew** (*Phyllactinia corylea*), field acquisition is mandatory for production deployment.

#### 1. Target Geographic Clusters:
* **Ramanagara District, Karnataka:** Largest silk cocoon market in Asia; extensive irrigated plantations of commercial varieties **V1** and **S36**.
* **Kolar & Chikkaballapur Districts, Karnataka:** Premier bivoltine sericulture belt with high seasonal occurrences of foliar rust and powdery mildew.
* **CSRTI Mysore Research Plots:** Central Sericultural Research & Training Institute (Central Silk Board, Govt. of India).

#### 2. Multi-Farm & Hardware Sampling Protocol:
* Sample from a minimum of **8 independent farms** across different taluks to eliminate microclimate and soil bias.
* Capture using at least **3 different smartphone camera sensors** (e.g. 12 MP Sony, 48 MP Samsung, 64 MP OmniVision) to build robustness against farmer device variations.
* Vary lighting conditions:
  * Morning diffuse daylight (08:30 – 10:30 AM)
  * Afternoon natural daylight (03:30 – 05:30 PM)
  * Artificial shed lighting (CFL / LED lamps)

#### 3. Seasonal Collection Schedule & Biological Protocols:

| Category | Causal Organism | Optimal Season | Imaging Perspective & Biological Protocol |
| :--- | :--- | :---: | :--- |
| **0. Certified Farm Healthy** | Control (Healthy Foliage) | Year-round | Perpendicular ($90^\circ$) shot of fully expanded, undamaged leaf lamina on matched trees (V1 / S36). |
| **1. Cercospora Leaf Spot** | *Cercospora moricola* | Rainy / Post-Monsoon (Jul–Oct) | Top-down view capturing chlorotic halos, dark necrotic centers, and shot-hole perforations. |
| **2. Powdery Mildew** | *Phyllactinia corylea* | Winter / Cool Season (Nov–Feb) | **Dual-surface captures:** Upper (adaxial) and lower (abaxial) surfaces, as white powdery mycelia form predominantly on the lower surface. |
| **3. Leaf Rust** | *Cerotelium fici* | Post-Monsoon / Winter (Oct–Dec) | **Abaxial macro captures:** Close-up of lower leaf surface capturing discrete brownish pinhead pustules (uredinia). |
| **4. Tukra Disease** | *Maconellicoccus hirsutus* (Mealybug) | Summer / Dry Season (Mar–Jun) | **Whole-shoot / Plant-level captures:** Photograph the entire terminal apical shoot showing internode stunting, petiole flattening, and crinkled curling. |

---

## 3. Dataset Quality, Research Validity & Anti-Leakage Protocol

### 3.1 Model Readiness Evaluation
1. **YOLO Disease-Region Detection:**
   * **Open Public Readiness: Moderate (60%)**. The 1,043-image Roboflow dataset (`projects-wvaxa`) provides immediate YOLOv8 annotations for Leaf Rust, Leaf Spot, and Healthy leaves, but lacks Powdery Mildew and Tukra, and requires expert validation.
   * **Remedy:** Group B provides pipeline testing; Group D field collection annotated in CVAT provides production ground truth.
2. **SVM Lesion Classification:**
   * **Open Public Readiness: Moderate (60%)**. Cropped lesion bounding boxes from the Kaggle dataset (1,091 metadata-reported images) and 1,043 Roboflow images can feed the 48-dimensional feature extractor (HSV color moments, GLCM texture, Hu moments, and vegetation indices).
   * **Remedy:** Extract lesion ROIs from verified bounding boxes across all 5 classes once field data is integrated.
3. **Combined YOLO + SVM Pipeline:**
   * The hybrid architecture is viable: YOLO localizes candidate lesion regions on leaves/shoots, and SVM verifies the pathological class using handcrafted texture and color feature vectors, minimizing false positives from dust, bird droppings, or mechanical tears.

### 3.2 Strict Anti-Leakage Protocol
To guarantee that reported model metrics reflect real-world generalization on Indian farms:
1. **Plant & Farm-Level Stratified Grouping:** Multiple photographs of the same plant, branch, or leaf must reside strictly within the *same* split (train, validation, or test). Never split photos of the same plant between train and test.
2. **Farm-Holdout Testing:** The final evaluation test set must include images collected from **at least 2 completely held-out farms** never seen during training or hyperparameter tuning.
3. **Augmentation Isolation:** Augmentations (rotations $\pm 15^\circ$, HSV jitter, mosaic) must strictly be applied *dynamically during training only*. Validation and test sets must remain 100% un-augmented raw ground truth.

---

## 4. Download Policy & Step 3 Candidate Action Items

1. **Compliance with Step 2C Boundaries:** Zero bulk image archives (11.44 GB) have been downloaded into the project during Step 2C.
2. **Step 3 Action Item 1 (Group A Ingestion):**
   * Download the Kaggle dataset (`nahiduzzaman13/mulberry-leaf-dataset`, 1,091 metadata-reported images) using authenticated Kaggle CLI or browser download into `backend/data/raw/kaggle_bsdb/`. Verify raster count and hashes on local disk.
   * Download the 5,262-image Mendeley cultivar archive into `backend/data/raw/mendeley_cultivars/`.
3. **Step 3 Action Item 2 (Group B Ingestion & Audit):**
   * Download the 1,043-image Roboflow dataset (`projects-wvaxa/mulberry-leaf-4soxt`) in YOLOv8 PyTorch format into `backend/data/raw/roboflow_yolo/`.
   * Perform systematic bounding-box inspection against sericultural pathology standards.
4. **Step 3 Action Item 3 (Institutional Outreach & Field Acquisition Setup):**
   * Submit an academic research collaboration request to the **Central Sericultural Research & Training Institute (CSRTI), Mysore**.
   * Finalize field imaging kits (color calibration charts, diffuse light rings, standardized recording forms) for farm visits in Ramanagara and Kolar.

---

## 5. Final Acquisition Decision & Recommendation

### Available Decision Options:
* **Option A: READY FOR STEP 3** — Unconditional green light; sufficient open data exists for all 5 classes with verified bounding boxes.
* **Option B: CONDITIONALLY READY FOR STEP 3** — Ground truth established and major classes available, but missing classes (Powdery Mildew & Tukra), bounding-box verification, and disk extraction require defined protocols before model training.
* **Option C: NOT READY FOR STEP 3** — Severe data blockage; no credible data found.

### **OFFICIAL DECISION: B. CONDITIONALLY READY FOR STEP 3**

#### Defense and Justification:
1. **Ground Truth Verified for 3 of 5 Classes in Metadata/Community Annotations:** Kaggle (`nahiduzzaman13`, 1,091 metadata-reported images, CC0) and Roboflow (`projects-wvaxa`, 1,043 images, CC BY 4.0) provide high-resolution, biologically authentic data for **Healthy leaves**, **Leaf Rust**, and **Leaf Spot**.
2. **Two Critical Gaps Identified & Bound:** **Powdery Mildew** (0 images in public Kaggle; 574 reported in PLOS ONE Table 1 post-expansion split, but private) and **Tukra Disease** (0 images in all public datasets) cannot be trained from current public open downloads alone.
3. **Safe Transition Conditions Established:**
   * **Condition 1 (User Ingestion & Disk Verification):** Kaggle API credentials or browser download required to place `nahiduzzaman13/mulberry-leaf-dataset` (11.44 GB) into `backend/data/raw/` and perform independent raster verification.
   * **Condition 2 (Missing Class Sourcing):** Institutional request to CSRTI Mysore or targeted winter field collection in Ramanagara/Kolar initiated for Powdery Mildew and Tukra.
   * **Condition 3 (Pathologist Bounding-Box Audit):** Pathologist inspection protocol enacted for the 1,043 Roboflow bounding boxes prior to initiating YOLO training.

*Execution of Step 3 will proceed only upon explicit user review and approval of this decision.*
