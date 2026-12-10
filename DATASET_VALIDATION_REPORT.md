# SILKMITRA AI — DATASET VALIDATION REPORT

**Audit Date:** 2026-12-10  
**Scope:** Physical, programmatic, cryptographic (`SHA-256`), perceptual (`dhash`), and annotation integrity audit across all project datasets.

---

## 1. Dataset Inventory & Authenticity Verification

| Dataset | Location on Disk | Provenance & License | Authenticity Status | Files Verified |
| :--- | :--- | :--- | :---: | :---: |
| **Kaggle Mulberry Leaf Dataset** | `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data` & [`mulberry_master_manifest.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/metadata/mulberry_master_manifest.csv) | `nahiduzzaman13/mulberry-leaf-dataset` (BSDB Rajshahi, Bangladesh; `CC0-1.0` Public Domain; DOI `10.3389/fpls.2023.1175515` / `10.1109/ACCESS.2024.3407153`) | **Authentic Primary Mulberry Images** (Single-region origin) | **`1,091` raw / `1,074` unique** |
| **YOLOv8 Plant Disease Dataset** | `SILKMITRA_DATA/02_extracted_datasets/yolo_plant_disease/dataset` | `rick003/plant-disease-clean-v1` (Hugging Face; `CC BY 4.0`) | **Authentic General Crop Images (`0` Mulberry)** | **`1,896` images + `4,242` boxes** |
| **Roboflow Mulberry Placeholder** | `SILKMITRA_DATA/02_extracted_datasets/roboflow_mulberry` | N/A | **Empty Directory** | **`0` files** |
| **Yield Benchmark Table** | [`backend/app/data/sample_yield_data.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/data/sample_yield_data.csv) | Synthetic CSB benchmark calibration sheet | **100% Synthetic Calibration Data** | **`80` rows** |
| **Farmer Collected Samples** | [`backend/app/data/collected_samples/manifest.json`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/backend/app/data/collected_samples/manifest.json) | Generated mostly via automated `pytest` (`100×100` test RGB images) & Playwright upload checks | **Test Fixtures (Not Field Dataset)** | **`53` manifest rows (`52` files `100×100`)** |

---

## 2. Kaggle Mulberry Dataset Physical Audit (`Mulberry Data`)

Programmatically verified via `scientific_audit_run.py`:
- **Class Distribution (Raw vs. Deduplicated):**
  - `Disease Free leaves` (`Healthy`): `440` raw -> **`423` unique** (`17` exact `SHA-256` duplicates removed; `39.4%` of deduplicated `1,074` corpus).
  - `Leaf Rust`: `489` raw -> **`489` unique** (`0` duplicates; `45.5%`).
  - `Leaf spot`: `162` raw -> **`162` unique** (`0` duplicates; `15.1%`, minority class imbalance!).
- **Integrity & Corruption:** **`0` corrupted/unreadable files** out of `1,091`; `is_augmented = True: 0`, `is_corrupt = True: 0` in `mulberry_master_manifest.csv`.
- **Cryptographic & Perceptual Duplicate Analysis:**
  - Unique `SHA-256` hashes = **`1,074`** (`17` duplicate groups, all intra-class inside `Disease Free leaves`, **`0` cross-class hash overlaps**).
  - Remaining exact `SHA-256` duplicates in `train_svm_disease_model.py` after `exact_duplicates.json` exclusion = **`0`**.
  - Unique `dhash` = `1,074`; unique `ahash` = `1,072`.
- **Train/Test Split & Data Leakage (`859` Train / `215` Test, `test_size=0.20, random_state=42, stratify=y`):**
  - Exact `SHA-256` train/test leakage = **`0 / 215`**.
  - Perceptual near-duplicate leakage (`dhash` Hamming distance <= 5) = **`1 / 215`** (`IMG_1793.JPG` vs `IMG_1794.JPG`, consecutive burst shots at `distance=3` in `master_dataset_audit.json`).
  - **Missing Disease Categories:** **Powdery Mildew (`Phyllactinia corylea`)**, **Tukra (`Maconellicoccus hirsutus`)**, Bacterial Blight, and nutrient-deficiency chlorosis are **absent**.

---

## 3. YOLOv8 Plant Disease Dataset Audit (`yolo_plant_disease/dataset`)

Programmatically verified via `scientific_audit_run.py`:
- **Split Counts:** `train: 1,328`, `valid: 284`, `test: 284` (**Total `1,896` images**).
- **Annotation Integrity (`4,242` bounding boxes total):**
  - Corrupted images = **`0`**.
  - Missing `.txt` label files = **`0`**.
  - Malformed or out-of-range `[0, 1]` bounding boxes = **`0`**.
- **Train/Val/Test SHA-256 Leakage:** `train ∩ test = 0`, `train ∩ valid = 0`.
- **Critical Domain Gap:** `17` non-mulberry horticultural crop classes (`Apple`, `Bell_pepper`, `Corn`, `Potato`, `Squash`, `Tomato`, `Grape`); **mulberry classes present = `0`**.

---

## 4. Tabular Yield & Field Sample Readiness

- **`sample_yield_data.csv` (`80` rows):** Synthetic tabular benchmark for `cocoon_yield_kg` (`64` train / `16` test). Contains **zero** independent multi-farm harvest observations and **zero** real recommended silkworm-count ground truth.
- **CSV Collection Templates Ready (`0` Farmer Rows Populated):**
  - [`data/farmer_cocoon_harvest_collection_template.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_cocoon_harvest_collection_template.csv) (`18` columns)
  - [`data/farmer_rearing_capacity_collection_template.csv`](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/data/farmer_rearing_capacity_collection_template.csv) (`18` columns)
