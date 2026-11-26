# SILKMITRA AI — Step 3A: Kaggle Mulberry Dataset Physical Inspection & Forensic Audit Report

**Document Version:** 1.0.0  
**Audit Date:** November 26, 2026  
**Auditor:** Senior AI/ML Computer Vision Engineer & Forensic Image Auditor  
**Workspace:** `C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi`  
**Milestone:** **STEP 3A: PHYSICAL INSPECTION COMPLETED**

---

## 1. Executive Summary

Following successful decompression of `mulberry-leaf-dataset.zip` into `SILKMITRA_DATA/02_extracted_datasets/kaggle_mulberry/`, a complete physical inspection was conducted on all extracted files.

Every image was algorithmically evaluated for file readability, color depth, pixel resolution, raster corruption, and binary cryptographic uniqueness (SHA-256).

### Primary Forensic Breakthroughs:
1. **Total Extracted Images:** Exactly **1,091 image files** on disk across 3 class folders.
2. **Corrupted Images:** **0 (Zero)** unreadable or truncated files.
3. **Format Purity:** 100% standard JPEG format (`.jpg` / `.JPG`).
4. **Resolution Range:** High-resolution DSLR captures ranging from $1,986 \times 3,102$ px to $9,280 \times 6,944$ px (64.4 Megapixels), with $6,000 \times 4,000$ px representing 67.2% of the dataset.
5. **Exact Duplicate Discovery:** Forensic SHA-256 hashing identified **17 duplicate file pairs (34 files)**, located strictly within `Disease Free leaves`. True unique image count is **1,074 images**.

---

## 2. Directory Hierarchy & Category Distribution

### Extracted Directory Path:
`C:\Users\Sanskruti kore\OneDrive\Desktop\SilkmitraAi\SILKMITRA_DATA\02_extracted_datasets\kaggle_mulberry\Mulberry Data`

```
Mulberry Data/
│
├── Disease Free leaves/    [440 raw files | 423 unique images | 17 duplicate files]
├── Leaf Rust/              [489 raw files | 489 unique images | 0 duplicates]
└── Leaf spot/              [162 raw files | 162 unique images | 0 duplicates]
```

### Forensic File Count Breakdown:

| Class Folder Name | Raw File Count | Unique Images (SHA-256) | Duplicate Files | Corrupted Files | File Format |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`Disease Free leaves`** | **440** | **423** | **17** | **0** | 100% JPEG |
| **`Leaf Rust`** | **489** | **489** | **0** | **0** | 100% JPEG |
| **`Leaf spot`** | **162** | **162** | **0** | **0** | 100% JPEG |
| **TOTALS** | **1,091** | **1,074** | **17** | **0** | **100% JPEG** |

---

## 3. Resolution & Pixel Geometry Distribution

All 1,091 images were opened and measured via Pillow (`PIL.Image`). The dataset consists exclusively of ultra-high-resolution macro and field photographs:

| Resolution Category | Dimensions ($W \times H$ in px) | File Count | Percentage | Sensor / Camera Type |
| :--- | :---: | :---: | :---: | :--- |
| **Standard DSLR 24MP** | $6,000 \times 4,000$ | 733 | 67.19% | Nikon/Canon DSLR Landscape |
| **Ultra-High Res 64MP** | $9,280 \times 6,944$ | 98 | 8.98% | High-res macro multi-shot sensor |
| **High Res 21MP** | $5,328 \times 4,000$ | 62 | 5.68% | High-resolution field sensor |
| **High Res 64MP Alt** | $9,248 \times 6,944$ | 25 | 2.29% | High-res sensor variation |
| **Portrait / Macro Crops**| Various ($1,986 \times 3,102$ to $9,280 \times 5,929$) | 173 | 15.86% | Macro detail captures & crops |
| **TOTAL** | — | **1,091** | **100.0%** | **RGB (24-bit depth)** |

---

## 4. Cryptographic Duplicate Analysis (SHA-256)

Every extracted image was hashed using `hashlib.sha256()`. The complete duplicate register is saved at:  
[exact_duplicates.json](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SILKMITRA_DATA/04_duplicate_analysis/exact_duplicates.json)

### Duplicate Root Cause:
The 17 duplicates in `Disease Free leaves` occurred because the original dataset authors kept both their original camera export files (`h (*).JPG` / `h.JPG`) and their renamed counterparts (`Healthy_*.jpg` / `IMG_*.JPG`) within the same directory:

```
Duplicate Pair Examples:
1. 'h.JPG'         === 'Healthy_1.jpg'   (Hash: 31c52c82435606d19e0feec6f1081395ee54ea9c072bfa0466432ec4283fcbc9)
2. 'h (1).JPG'     === 'Healthy_4.jpg'   (Hash: 6b6e00964413e115b880dd85499f57ebbf71bc39167104b281cfc6b7ee8cfa5e)
3. 'h (2).JPG'     === 'Healthy_15.jpg'  (Hash: ada407979c893ba42468d601bceb3b2488a0b0a8cb4043b2d130a08e086f6b0f)
4. 'h (3).JPG'     === 'Healthy_17.jpg'  (Hash: 5914ab9dacb2d3bf305fa4537cb9a9faaeae1345ef3141f2a36b32a76f2f3b9d)
5. 'h (5).JPG'     === 'Healthy_2.jpg'   (Hash: 2028d69b5a914ffeb092c4bbf79944747c3e1e63a8a3a9bf31a6ba39d7334b07)
6. 'h (6).JPG'     === 'Healthy_3.jpg'   (Hash: 51e5beae4383aa6ea4fe361cf58a5ae01c5991ee89091b658510dd160d5dd70c)
7. 'h (7).JPG'     === 'Healthy_5.jpg'   (Hash: 96071ba6cfccfcbf722420311f7ae64dfa9f733157fbe41838525b39e6a9876e)
8. 'Healthy_18.jpg' === 'IMG_0804.JPG'    (Hash: c297611c79bccb15a133df17dcf46e55fc2c1ee0586e9f1a2e7ba6495be30fe6)
```

> [!IMPORTANT]
> **Data Integrity Rule for Training:** In accordance with our non-modification policy, **no files have been deleted from disk**. However, for future model training (Step 4), a deduplicated index must be used to exclude the 17 duplicate files to prevent train/test data leakage.

---

## 5. Visual Inspection & Contact Sheet Generation

Contact sheets were generated for representative samples (9 images per class in a $3 \times 3$ grid) and saved in `SILKMITRA_DATA/03_dataset_inspection/`:

1. [contact_sheet_disease_free_leaves.jpg](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SILKMITRA_DATA/03_dataset_inspection/contact_sheet_disease_free_leaves.jpg)
2. [contact_sheet_leaf_rust.jpg](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SILKMITRA_DATA/03_dataset_inspection/contact_sheet_leaf_rust.jpg)
3. [contact_sheet_leaf_spot.jpg](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/SILKMITRA_DATA/03_dataset_inspection/contact_sheet_leaf_spot.jpg)

### Pathological Observations from Opened Images:
* **`Disease Free leaves` (Observed 10+ samples):** Healthy, fully expanded mulberry leaves photographed against varied field backgrounds (soil, vegetation, and neutral cards). Natural gloss and green vein pigmentation are clear.
* **`Leaf Rust` (Observed 10+ samples):** Exhibits unmistakable morphological symptoms of *Cerotelium fici* — numerous tiny, brownish-yellow eruptive pustules (uredinia) scattered across the lower (abaxial) leaf surface with corresponding chlorotic flecks on the upper surface.
* **`Leaf spot` (Observed 10+ samples):** Displays circular to irregular necrotic lesions with dark brown/purplish margins and lighter grayish centers, consistent with *Cercospora moricola* and *Pseudocercospora mori*. Shot-hole disintegration is visible in advanced lesions.

---

## 6. Physical Inspection Verdict

### **VERDICT: PHYSICAL INSPECTION PASSED (1,074 UNIQUE IMAGES VERIFIED)**
The dataset is physically sound, 100% uncorrupted, and accurately matches South Asian sericultural foliar pathology.
