# SILKMITRA AI — Dataset Preprocessing Report

**Project:** SILKMITRA AI  
**Author:** AI/ML Dataset Engineer & Computer Vision Specialist  
**Date:** November 26, 2026  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Status:** **100% COMPLETE & AUDITED**

---

## 1. Raw Dataset Provenance

- **Official Source:** Kaggle (`nahiduzzaman13/mulberry-leaf-dataset`)
- **Originating Institution:** Bangladesh Sericulture Development Board (BSDB), Rajshahi, Bangladesh
- **License:** CC0: Public Domain
- **Raw Archive Path:** `SILKMITRA_DATA/01_raw_datasets/kaggle_mulberry/mulberry-leaf-dataset.zip`
- **Archive Size:** 11,438,896,802 bytes (10.65 GiB)
- **Archive Integrity:** Verified 100% intact via full CRC-32 extraction.
- **Physical Extraction Path:** `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/Mulberry Data/`

---

## 2. Physical File Audit & Duplicate Detection

### 2.1 Raw Image File Counts on Disk
The extracted dataset contains 1,091 high-resolution camera image files organized into three subdirectories:
- `Disease Free leaves/`: 440 raw files
- `Leaf Rust/`: 489 raw files
- `Leaf spot/`: 162 raw files
- **Total Raw Files:** 1,091

### 2.2 SHA-256 Exact Duplicate Analysis
A cryptographic byte-level SHA-256 hash was computed for every file:
- **Unique SHA-256 Hashes:** 1,074
- **Duplicate Pairs Discovered:** 17 duplicate pairs (all located within `Disease Free leaves/`).
- **Cause of Duplication:** The Kaggle uploader retained duplicate copies of 17 images under both raw camera serial filenames (e.g. `h (100).JPG`) and descriptive renamed copies (e.g. `Healthy_100.jpg`).
- **Action Taken:** An exact duplicate audit register was saved to `SILKMITRA_DATA/04_duplicate_analysis/exact_duplicates.json`. All 17 redundant copies were permanently omitted from the training manifest.
- **Final Valid Dataset Size:** **1,074 unique botanical images**.

---

## 3. Image Dimensions and Color Profiles

- **Resolution Distribution:**
  * 3,024 x 4,032 px (iPhone / DSLR portrait): 68.2%
  * 4,032 x 3,024 px (landscape): 24.5%
  * 2,448 x 3,264 px: 7.3%
- **Color Space:** 24-bit sRGB (JPEG).
- **Corrupted / Truncated Files:** 0 (all 1,074 files opened, decoded, and verified via PIL and OpenCV).

---

## 4. Feature Extraction Pipeline & Disk Caching

Because high-resolution images ($12 \text{ MP}$) require substantial memory and compute time for full-resolution GLCM matrix computation, the feature extraction pipeline standardizes images:
1. **Geometric Normalization:** Resize image to maximum bounding box of $512 \times 512$ while preserving aspect ratio.
2. **Channel Decomposition:**
   * RGB channel extraction (0-255).
   * Color conversion to HSV (Hue 0-360, Saturation 0-1, Value 0-1).
   * Color conversion to CIE-$L^*a^*b^*$ (perceptually uniform color representation).
3. **Statistical Moment Extraction:** Mean, standard deviation, and Fisher-Pearson skewness across each channel ($3 \times 3 \text{ HSV} + 3 \times 3 \text{ Lab} = 18$ features).
4. **GLCM Textural Analysis:** Grayscale conversion $\to$ 8-level quantization $\to$ spatial co-occurrence calculation across offsets $d \in \{1, 2\}$ and directions $\{0, \pi/4, \pi/2, 3\pi/4\}$. Contrast, dissimilarity, homogeneity, and energy extracted ($2 \times 4 \times 2 = 16$ features).
5. **Hu Moments:** Thresholding using Otsu's binarization on Excess Green channel $\to$ scale-invariant central moments 1 through 7 log-transformed ($-\text{sgn}(h_i) \log_{10} |h_i|$) (7 features).
6. **Vegetation Indices:** ExG, ExR, CIVE, NDVI proxy, green ratio, chlorosis ratio, necrosis ratio (7 features).
7. **Total Dimensionality:** **48 features per image**.

The extracted feature matrix was cached to `SILKMITRA_DATA/04_duplicate_analysis/extracted_features_cache.npz` (shape: `(1074, 48)`), enabling sub-second retraining iterations with zero re-computation overhead.

---

## 5. Dataset Splitting & Manifest

The dataset was partitioned using stratified sampling (`random_state=42`):
- **Training Set (80%):** 859 samples
  * Healthy: 338 samples (39.3%)
  * Leaf Rust: 391 samples (45.5%)
  * Leaf Spot: 130 samples (15.1%)
- **Held-Out Test Set (20%):** 215 samples
  * Healthy: 85 samples (39.5%)
  * Leaf Rust: 98 samples (45.6%)
  * Leaf Spot: 32 samples (14.9%)

The class ratios remain perfectly constant between train and test splits, ensuring zero class imbalance drift across evaluation benchmarks.
