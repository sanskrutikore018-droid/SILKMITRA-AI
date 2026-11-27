# SILKMITRA AI — DATASET AUDIT & FORENSIC PROVENANCE REPORT

**Project:** SILKMITRA AI — Your Intelligent Companion for Sericulture  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Document Type:** Formal Scientific Dataset Audit & Data Provenance Register  
**Auditor Roles:** Principal AI/ML Research Engineer, Dataset Forensic Auditor  
**Audit Date:** November 27, 2026  
**Active Branch:** `yolo-development`  

---

## 1. Executive Summary

This audit establishes the empirical provenance, taxonomic fidelity, license permissions, and cryptographic integrity of every training, validation, and evaluation dataset utilized in the SILKMITRA AI platform.

### Core Discoveries & Forensic Findings:
1. **Primary Foliar Disease Dataset:** Sourced from Md. Nahiduzzaman (`nahiduzzaman13/mulberry-leaf-dataset`) on Kaggle, captured in collaboration with the Bangladesh Sericulture Development Board (BSDB), Rajshahi. The archive contains **1,091 physical JPEG files** across 3 classes.
2. **Cryptographic Duplicate Analysis:** SHA-256 cryptographic hashing uncovered **17 exact duplicate file pairs (34 files)** located entirely within `Disease Free leaves`. Deduplication reduces the true unique sample count to **1,074 images**.
3. **Class Imbalance:** Highly skewed distribution across the 3 classes:
   - `Leaf Rust`: 489 unique images (45.53%)
   - `Disease Free leaves` (Healthy): 423 unique images (39.39%)
   - `Leaf spot`: 162 unique images (15.08%)
4. **YOLO Detection Dataset:** Sourced from `rick003/plant-disease-clean-v1` on Hugging Face (1,896 images across 17 general crop disease classes). It contains **zero mulberry images**.
5. **Yield Dataset:** `sample_yield_data.csv` is an 80-row synthetic benchmark dataset calibrated on Central Silk Board theoretical conversion ratios.
6. **Pathological Absence:** Powdery Mildew (*Phyllactinia corylea*) and Tukra (*Maconellicoccus hirsutus*) are **100% absent** from all local datasets.

---

## 2. Primary Foliar Pathology Dataset Audit (Kaggle BSDB Rajshahi)

### 2.1 Provenance & Taxonomic Reference
- **Dataset Title:** Mulberry Leaf Dataset
- **Host / Source:** Kaggle (`nahiduzzaman13/mulberry-leaf-dataset`)
- **Origin / Partner Authority:** Mulberry germplasm gardens in Mirganj, Bagha, and Vodra, Rajshahi, Bangladesh; Bangladesh Sericulture Development Board (BSDB).
- **Associated Literature:**
  - Nahiduzzaman et al. (2023), *Frontiers in Plant Science* 14:1175515 (DOI: `10.3389/fpls.2023.1175515`)
  - Abdus Salam et al. (2024), *IEEE Access* (DOI: `10.1109/ACCESS.2024.3407153`)
- **Official License:** **CC0: Public Domain** (Confirmed via Kaggle schema.org JSON-LD metadata).
- **Physical Extracted Location:** `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/`

### 2.2 Forensic File Count & Cryptographic Deduplication

```mermaid
pie title Unique vs Duplicate Files in Mulberry Dataset
    "Unique Leaf Rust (489)" : 489
    "Unique Healthy (423)" : 423
    "Unique Leaf Spot (162)" : 162
    "Duplicate Healthy (17)" : 17
```

| Class Directory Name | Raw Files on Disk | SHA-256 Unique Images | Duplicate Files Excluded | Corrupted Files |
| :--- | :---: | :---: | :---: | :---: |
| `Disease Free leaves` | 440 | 423 | 17 | 0 |
| `Leaf Rust` | 489 | 489 | 0 | 0 |
| `Leaf spot` | 162 | 162 | 0 | 0 |
| **TOTALS** | **1,091** | **1,074** | **17** | **0** |

### 2.3 Duplicate Discovery Root Cause
The original dataset authors retained both original camera export filenames (`h.JPG`, `h (1).JPG`, `h (2).JPG`) and standardized renamed files (`Healthy_1.jpg`, `Healthy_4.jpg`, `Healthy_15.jpg`) in the same folder.
Example SHA-256 hash match:
- `h.JPG` $\equiv$ `Healthy_1.jpg` (`31c52c82435606d19e0feec6f1081395ee54ea9c072bfa0466432ec4283fcbc9`)
- `h (1).JPG` $\equiv$ `Healthy_4.jpg` (`6b6e00964413e115b880dd85499f57ebbf71bc39167104b281cfc6b7ee8cfa5e`)

**Anti-Leakage Mitigation:** During SVM model training (`train_svm_disease_model.py`), the 17 duplicate files were filtered using `exact_duplicates.json` before train/test splitting, guaranteeing zero train/test contamination.

### 2.4 Pixel Geometry & Sensor Distribution
All 1,091 images are 24-bit RGB JPEGs captured using Nikon/Canon DSLR cameras:
- **Standard DSLR 24MP ($6,000 \times 4,000$ px):** 733 images (67.19%)
- **Ultra-High Resolution 64MP ($9,280 \times 6,944$ px):** 98 images (8.98%)
- **High Resolution 21MP ($5,328 \times 4,000$ px):** 62 images (5.68%)
- **Other High-Res / Macro Crops:** 198 images (18.15%)
- **Readability:** 100% of images opened cleanly via Pillow with zero header truncation.

### 2.5 Pathological Quality of the Images
Visual inspection of contact sheets (`SILKMITRA_DATA/03_dataset_inspection/`) reveals:
- **Healthy Leaves:** Intact green lamina, clear venation, natural gloss. Photographed against diverse backgrounds (soil, vegetation, neutral background cards).
- **Leaf Rust (*Cerotelium fici*):** Characteristic yellow-brown uredinial pustules visible across abaxial (underside) surfaces, accompanied by chlorotic discoloration on adaxial surfaces.
- **Leaf Spot (*Cercospora moricola*):** Distinct circular to irregular brown necrotic spots with dark borders and pale centers.

---

## 3. YOLOv8 Foliar Object Detection Dataset Audit

### 3.1 Dataset Specification
- **Dataset Source:** `rick003/plant-disease-clean-v1` (Hugging Face)
- **License:** **CC BY 4.0** (Creative Commons Attribution 4.0)
- **Local Location:** `SILKMITRA_DATA/02_extracted_datasets/yolo_plant_disease/dataset/`
- **Total Images:** 1,896 normalized $640 \times 640$ images
- **Total Bounding Box Label Files:** 1,896 YOLO `.txt` files
- **Split Distribution:**
  - Train: 1,328 images (70.0%)
  - Validation: 284 images (15.0%)
  - Held-out Test: 284 images (15.0%)

### 3.2 Class Breakdown (17 Agricultural Classes)
The dataset includes bounding boxes for 17 general crop pathologies:
- **Apple:** Scab Leaf, Rust Leaf
- **Bell Pepper:** Leaf Spot
- **Corn:** Gray Leaf Spot, Leaf Blight, Rust Leaf
- **Potato:** Early Blight, Late Blight
- **Squash:** Powdery Mildew Leaf
- **Tomato:** Early Blight, Septoria Leaf Spot, Bacterial Spot, Late Blight, Mosaic Virus, Yellow Virus, Mold Leaf
- **Grape:** Black Rot

### 3.3 Critical Scientific Finding
> [!CRITICAL]
> **No Mulberry Ground-Truth:** The YOLO dataset does not contain mulberry leaves. In SILKMITRA AI, the YOLO model acts strictly as a generic foliar feature/spot region detector. Bounding boxes represent visual candidate regions, but cannot identify mulberry pathogens without the Stage 2 SVM classifier.

---

## 4. Yield Prediction Dataset Audit

### 4.1 Specification
- **File:** `backend/app/data/sample_yield_data.csv`
- **Total Records:** 80 rows $\times$ 7 columns
- **Provenance:** Central Silk Board sericulture benchmarks synthetic calibration dataset
- **Data Status:** **Synthetic Benchmark Data**

### 4.2 Attribute Definitions & Statistical Summary

| Attribute | Data Type | Physical Meaning | Min | Mean | Max |
|---|:---:|---|:---:|:---:|:---:|
| `mulberry_leaf_quantity_kg` | Float | Total available leaf biomass | 450.0 | 1,180.6 | 2,000.0 |
| `rearing_space_sqft` | Float | 5th instar tray bed floor area | 180.0 | 499.4 | 880.0 |
| `leaf_freshness_index` | Float | Moisture & freshness index | 0.70 | 0.85 | 0.96 |
| `temperature_c` | Float | Rearing room temperature | 23.5 | 26.0 | 30.2 |
| `humidity_pct` | Float | Relative humidity | 59.0 | 74.8 | 87.0 |
| `breed_bivoltine` | Integer | Breed flag (0=Crossbreed, 1=Bivoltine) | 0 | 0.45 | 1 |
| `cocoon_yield_kg` | Float | Fresh green cocoon harvest | 26.5 | 82.2 | 159.0 |

### 4.3 Scientific Assessment of Yield Data
The dataset represents theoretical biological yields based on standard conversion factors (approx. 6.8–7.5 kg cocoons per 100 kg leaf for Crossbreed, and 7.8–8.8 kg per 100 kg leaf for Bivoltine). While statistically consistent, it does not represent empirical field trials across heterogeneous farm soils, microclimates, and management practices.

---

## 5. Investigation of Missing Diseases (Powdery Mildew & Tukra)

### 5.1 Taxonomic Description & Sericultural Importance
1. **Powdery Mildew (*Phyllactinia corylea* [Pers.] Karst):**
   - Symptoms: White, powdery fungal patches on the lower leaf surface, turning leaves yellow, coarse, and unpalatable.
   - Severity: Major winter and autumn disease in Karnataka, Andhra Pradesh, and Tamil Nadu. Feeding mildewed leaves severely reduces silkworm cocoon weight and silk content.
2. **Tukra (Mealybug Infestation — *Maconellicoccus hirsutus* [Green]):**
   - Symptoms: Apical leaves become severely curled, crinkled, and dark green with flattened stems.
   - Severity: Widespread pest-induced pathology across South Indian sericulture tracts.

### 5.2 Local Availability Status
- **Audit Verification:** We searched the entire workspace for files matching `*mildew*`, `*tukra*`, or `*powdery*`.
- **Finding:** **ZERO images exist locally.**
- **Consequence:** The current vision model has never observed Powdery Mildew or Tukra. If a farmer uploads a leaf infected with Tukra or Powdery Mildew, the SVM model will force-classify it into one of the 3 available classes (`Healthy`, `Leaf Rust`, or `Leaf Spot`).

---

## 6. Summary of Dataset Limitations & Recommendations

1. **Mulberry YOLO Dataset Need:** Annotate at least 500 genuine mulberry leaf images with bounding boxes for *Cerotelium fici* and *Cercospora moricola* lesions to replace the generic crop YOLO model.
2. **Dataset Expansion for Tukra and Mildew:** Collect and certify at least 200 field images each of Powdery Mildew and Tukra from CSRTI Mysore or local Karnataka sericulture farms.
3. **Empirical Yield Trials:** Replace the 80-row synthetic yield dataset with multi-season harvest logs collected from commercial cocoon producers in Mandya, Ramanagara, and Baramati.
