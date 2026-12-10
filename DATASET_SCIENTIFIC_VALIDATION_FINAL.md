# Phase 1: Dataset Scientific Validation Final Report

**Project:** SILKMITRA AI (`C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`)  
**Script:** `backend/app/ml/build_scientific_manifest.py`  
**Generated Artifacts:**  
- `data/metadata/mulberry_scientific_splits.csv` (1,091 annotated records)  
- `data/metadata/dataset_validation_summary.json`

---

## 1. Executive Summary

All project datasets were audited for provenance, license, corrupt files, exact SHA-256 duplicates, perceptual near-duplicates (`dhash` Hamming distance <= 6), and cross-split data leakage. Authentic, license-verified image data exists **only** for 3 mulberry leaf classes (`Disease Free leaves` -> `Healthy`, `Leaf Rust`, `Leaf spot` -> `Leaf Spot`) from the public CC0 Kaggle Mulberry Leaf Dataset (BSDB Rajshahi, Bangladesh). Authentic images for `Powdery Mildew` and `Tukra`, authentic mulberry lesion bounding boxes, and real-world farm cocoon yield logs remain absent in local datasets.

---

## 2. Dataset Provenance Separation

| Dataset / Source | Path | Records / Files | Authentic Mulberry / Real-Farm? | License & Origin | Provenance Classification |
|---|---|---:|---|---|---|
| Kaggle Mulberry Leaf Dataset | `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data` | 1,091 raw `.jpg/.JPG` (1,074 unique SHA-256) | **Yes** (Bangladesh Sericulture Development Board, Rajshahi: Mirganj, Bagha, Vodra) | `CC0-1.0` Public Domain | `authentic_kaggle_mulberry_bsdb` |
| YOLO Foliar Disease Dataset | `SILKMITRA_DATA/02_extracted_datasets/yolo_plant_disease/dataset` | 1,896 images (`1,328` train / `284` val / `284` test) | **No** (17 PlantDoc-derived general crop disease classes; 0 mulberry classes) | General plant disease archive | `general_plant_disease_benchmark` |
| Roboflow Mulberry Directory | `SILKMITRA_DATA/02_extracted_datasets/roboflow_mulberry` | 0 files | **No** | Empty | `empty` |
| Farmer Sample Collection | `backend/app/data/collected_samples` | 53 manifest JSON entries; 52 `.jpg` files (`100x100` px) | **No** (all 52 files are `100x100` synthetic test uploads from pytest/Playwright) | Internal automated test runs | `automated_test_fixture` |
| Yield Benchmark Dataset | `backend/app/data/sample_yield_data.csv` | 80 tabular rows (`44` Crossbreed, `36` Bivoltine) | **No** (0 verified real-farm harvest records) | Internal benchmark fixture | `synthetic_benchmark_only` |

---

## 3. Kaggle Mulberry Leaf Dataset Integrity & Deduplication

1. **Raw Class Totals:**
   - `Disease Free leaves` (`Healthy`): `440` raw files (`17` exact SHA-256 duplicates, e.g., `h (1).JPG` matching `Healthy_*.jpg` copies) -> `423` unique.
   - `Leaf Rust`: `489` raw files (`0` exact duplicates) -> `489` unique.
   - `Leaf spot` (`Leaf Spot`): `162` raw files (`0` exact duplicates) -> `162` unique.
   - **Total Raw:** `1,091` | **Excluded Exact Duplicates:** `17` | **Unique SHA-256 Images:** `1,074`.
   - **Corrupt / Unreadable Images:** `0` | **Offline Augmented Images:** `0`.
   - **Cross-Class Exact Duplicates:** `0`.
2. **Perceptual Near-Duplicate Clustering (`dhash` Hamming <= 6):**
   - Union-Find clustering on 64-bit `dhash` identified **6 near-duplicate pairs** (`near_duplicate_edges_found = 6`), all within-class (`cross_class_near_duplicate_edges = 0`).
   - Total independent groups: **1,068 clusters** (`1,062` singletons + `6` size-2 near-duplicate groups; `multi_class_clusters = 0`).
   - In the previous `train_test_split(..., random_state=42)`, near-duplicate burst pair `IMG_1793.JPG` / `IMG_1794.JPG` (`dhash` distance = `3`) leaked across train/test splits.

---

## 4. Verified Leak-Free 70 / 15 / 15 Grouped Stratified Split

Clusters from `build_scientific_manifest.py` were assigned atomically to `train` (70%), `val` (15%), or `test` (15%):

| Class | Train (70%) | Validation (15%) | Held-Out Test (15%) | Excluded Exact Dups | Total Unique |
|---|---:|---:|---:|---:|---:|
| **Healthy** | 295 | 64 | 64 | 17 | 423 |
| **Leaf Rust** | 341 | 74 | 74 | 0 | 489 |
| **Leaf Spot** | 112 | 25 | 25 | 0 | 162 |
| **Total** | **748** | **163** | **163** | **17** | **1,074** |

### Leakage Verification Checks
- `cross_split_exact_sha256_overlap`: **`0`**
- `cross_split_near_duplicate_dhash_le_6`: **`0`**
- `leak_free_verified`: **`true`**

---

## 5. Remaining Dataset Limitations

1. **Missing Mulberry Classes:** `Powdery Mildew` (`Phyllactinia corylea`) and `Tukra` (mealybug curl) have `0` authentic labeled images in the verified dataset. They cannot be added to supervised classification without authentic imagery.
2. **Geographic & Domain Bias:** All 1,074 authentic images originate from Rajshahi, Bangladesh (single-study capture pipeline, high-resolution DSLR/camera shots). Generalization to Indian mulberry varieties (e.g., V1, Kanva-2, S36) under variable farmer smartphone lighting requires field validation.
3. **Lack of Authentic Lesion Bounding Boxes & Real-Farm Yield Logs:** No mulberry bounding-box annotations or independent farm cocoon harvest logs currently exist in local storage.
